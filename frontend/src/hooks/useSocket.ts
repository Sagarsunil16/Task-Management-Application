import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { socketClient } from "@/infrastructure/sockets/socketClient";
import { socketTaskCreated, socketTaskUpdated, socketTaskDeleted, fetchDashboardStats } from "@/application/tasks/taskSlice";
import { RootState } from "@/application/store";
import type { ITask } from "@/domain/task/entities/ITask";

export const useSocket = () => {
  const dispatch = useDispatch<any>();
  const { user } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    // Only connect if user is logged in
    if (user && user._id) {
      socketClient.connect();
      socketClient.emit("joinRoom", user._id);

      // Listeners
      const handleTaskCreated = (task: ITask) => {
        dispatch(socketTaskCreated(task));
        dispatch(fetchDashboardStats());
      };

      const handleTaskUpdated = (task: ITask) => {
        dispatch(socketTaskUpdated(task));
        dispatch(fetchDashboardStats());
      };

      const handleTaskDeleted = (taskId: string) => {
        dispatch(socketTaskDeleted(taskId));
        dispatch(fetchDashboardStats());
      };

      socketClient.on("TASK_CREATED", handleTaskCreated);
      socketClient.on("TASK_UPDATED", handleTaskUpdated);
      socketClient.on("TASK_DELETED", handleTaskDeleted);

      return () => {
        socketClient.off("TASK_CREATED", handleTaskCreated);
        socketClient.off("TASK_UPDATED", handleTaskUpdated);
        socketClient.off("TASK_DELETED", handleTaskDeleted);
        socketClient.disconnect();
      };
    }
  }, [user, dispatch]);
};
