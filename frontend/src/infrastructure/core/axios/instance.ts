import axios from "axios";
import type {
  AxiosError,
  AxiosInstance,
  AxiosRequestConfig,
  InternalAxiosRequestConfig,
} from "axios";
import toast from "react-hot-toast";
import UnauthorizedError from "@/infrastructure/core/errors/unAuthorizedError";
import axiosRetry from "axios-retry";
import { v4 as uuidv4 } from "uuid";

// We fallback to localhost if env var is missing during dev
const baseUrl = import.meta.env.VITE_API_BASE_URL || "http://localhost:4000/api";

let rateLimitToastShown = false;
let isRefreshing = false;
let failedQueue: Array<{
  resolve: (token: string) => void;
  reject: (error: unknown) => void;
}> = [];

const processQueue = (error: Error | null, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token!);
    }
  });
  failedQueue = [];
};

const createAxiosClient = (baseURL: string): AxiosInstance => {
  const client = axios.create({
    baseURL,
    headers: {
      "Content-Type": "application/json",
    },
    withCredentials: true, // Needed to send the refreshToken cookie
    timeout: import.meta.env.VITE_API_TIMEOUT ? Number(import.meta.env.VITE_API_TIMEOUT) : 10000,
  });

  axiosRetry(client, {
    retries: 3,
    retryDelay: (retryCount) => {
      return retryCount * 1000;
    },
    shouldResetTimeout: true,
    retryCondition: (error: AxiosError) => {
      const method = error.config?.method?.toLowerCase();
      // ✅ Retry only for GET requests
      if (method && method !== "get") {
        return false;
      }
      if (axiosRetry.isNetworkError(error)) return true;
      if (error.code === "ECONNABORTED" || error.code === "ETIMEDOUT")
        return true;
      if (error.response && error.response.status >= 500) {
        return true;
      }
      return false;
    },
  });

  return client;
};

const attachToken = async (
  req: AxiosRequestConfig
): Promise<AxiosRequestConfig> => {
  const token = localStorage.getItem("token");
  req.headers = req.headers || {};

  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
};

const axiosInstance = createAxiosClient(baseUrl);

axiosInstance.interceptors.request.use(
  async (
    req: InternalAxiosRequestConfig<unknown>
  ): Promise<InternalAxiosRequestConfig<unknown>> => {
    const modifiedReq = await attachToken(req);
    if (!modifiedReq.headers) modifiedReq.headers = {} as import("axios").AxiosRequestHeaders;

    // ✅ Preserve same transaction ID across retries
    if (!modifiedReq.headers["x-transaction-id"]) {
      modifiedReq.headers["x-transaction-id"] = uuidv4();
    }

    return modifiedReq as InternalAxiosRequestConfig;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle nonce-related errors
    if (
      error.response?.status === 400 &&
      error.response?.data?.errorMessage?.includes("nonce")
    ) {
      console.warn("Nonce validation error:", error.response.data.errorMessage);
      return Promise.reject(error);
    }

    // Handle rate limit errors (429 Too Many Requests)
    if (error.response?.status === 429) {
      if (!rateLimitToastShown) {
        rateLimitToastShown = true;
        toast.error("Too many requests. Please try again later.", {
          id: "rate-limit-error",
          duration: 5000,
          position: "top-center",
        });
        setTimeout(() => {
          rateLimitToastShown = false;
        }, 5000);
      }
      return Promise.reject(error);
    }

    // Handle unauthorized errors (Token Expiration)
    const requestUrl = error.config?.url ?? "";
    const isAuthRequest = ["/auth/login", "/auth/register", "/auth/refresh"].some(
      (path) => requestUrl.includes(path)
    );

    if (
      error.response?.status === 401 &&
      !isAuthRequest &&
      !error.config._retry
    ) {
      const originalRequest = error.config;

      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            originalRequest.headers.Authorization = `Bearer ${token}`;
            return axiosInstance(originalRequest);
          })
          .catch((err) => {
            return Promise.reject(err);
          });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      return new Promise((resolve, reject) => {
        // Attempt to refresh the token using the HTTP-Only cookie
        axios
          .post(`${baseUrl}/auth/refresh`, {}, { withCredentials: true })
          .then(({ data }) => {
            const newAccessToken = data.data.accessToken;
            localStorage.setItem("token", newAccessToken);
            
            // Also update the user object if needed
            if (data.data.user) {
              localStorage.setItem("user", JSON.stringify(data.data.user));
            }

            axiosInstance.defaults.headers.common["Authorization"] = `Bearer ${newAccessToken}`;
            originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
            
            processQueue(null, newAccessToken);
            resolve(axiosInstance(originalRequest));
          })
          .catch((err) => {
            processQueue(err, null);
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            
            // Dispatch a logout event for React to catch (or force reload)
            window.location.href = "/login";
            
            reject(new UnauthorizedError());
          })
          .finally(() => {
            isRefreshing = false;
          });
      });
    }

    return Promise.reject(error);
  }
);

export { axiosInstance };
