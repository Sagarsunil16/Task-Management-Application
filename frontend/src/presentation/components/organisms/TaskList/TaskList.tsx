import React from "react";
import type { TaskListProps } from "./TaskListProps";
import { ListGrid } from "./TaskList.styled";
import { TaskCard } from "../../molecule/TaskCard/TaskCard";
import { NoData } from "../../atoms/NoData/NoData";
import { Skeleton } from "@mui/material";

export const TaskList: React.FC<TaskListProps> = ({ tasks, isLoading, onEditTask, onDeleteTask }) => {
  if (isLoading) {
    return (
      <ListGrid>
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <Skeleton key={i} variant="rectangular" height={160} sx={{ borderRadius: "12px" }} />
        ))}
      </ListGrid>
    );
  }

  if (tasks.length === 0) {
    return <NoData message="No tasks found matching your filters." />;
  }

  return (
    <ListGrid>
      {tasks.map((task) => (
        <TaskCard
          key={task._id}
          task={task}
          onEdit={() => onEditTask(task)}
          onDelete={() => onDeleteTask(task)}
        />
      ))}
    </ListGrid>
  );
};
