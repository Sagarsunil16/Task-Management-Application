import React from "react";
import ReactDOM from "react-dom/client";
import { App } from "@/presentation/core/App";
import { Provider } from "react-redux";
import { store } from "@/application/store";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
);
