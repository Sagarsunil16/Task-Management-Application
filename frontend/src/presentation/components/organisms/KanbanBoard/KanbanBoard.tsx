import React, { useState, useEffect } from "react";
import type { KanbanBoardProps } from "./KanbanBoardProps";
import {
  BoardContainer,
  ColumnContainer,
  ColumnHeader,
  ColumnTitle,
  TaskCountBadge,
  ColumnBody,
  DraggableTaskWrapper,
  AddTaskButton,
} from "./KanbanBoard.styled";
import { TaskCard } from "../../molecule/TaskCard/TaskCard";
import { TaskStatus } from "@/domain/task/enums/TaskStatus";
import { DragDropContext, Droppable, Draggable, DropResult } from "@hello-pangea/dnd";
import AddIcon from "@mui/icons-material/Add";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import { IconButton } from "@mui/material";

export const KanbanBoard: React.FC<KanbanBoardProps> = ({
  tasks,
  onTaskStatusChange,
  onEditTask,
  onDeleteTask,
  onCreateTaskInColumn,
}) => {
  const [columns, setColumns] = useState({
    [TaskStatus.TODO]: tasks.filter((t) => t.status === TaskStatus.TODO),
    [TaskStatus.IN_PROGRESS]: tasks.filter((t) => t.status === TaskStatus.IN_PROGRESS),
    [TaskStatus.DONE]: tasks.filter((t) => t.status === TaskStatus.DONE),
  });

  useEffect(() => {
    setColumns({
      [TaskStatus.TODO]: tasks.filter((t) => t.status === TaskStatus.TODO),
      [TaskStatus.IN_PROGRESS]: tasks.filter((t) => t.status === TaskStatus.IN_PROGRESS),
      [TaskStatus.DONE]: tasks.filter((t) => t.status === TaskStatus.DONE),
    });
  }, [tasks]);

  const onDragEnd = (result: DropResult) => {
    const { source, destination, draggableId } = result;
    if (!destination) return;
    if (source.droppableId === destination.droppableId && source.index === destination.index) return;

    const sourceStatus = source.droppableId as TaskStatus;
    const destStatus = destination.droppableId as TaskStatus;

    const sourceList = Array.from(columns[sourceStatus]);
    const destList = sourceStatus === destStatus ? sourceList : Array.from(columns[destStatus]);

    const [movedTaskRef] = sourceList.splice(source.index, 1);
    const movedTask = { ...movedTaskRef };
    if (sourceStatus !== destStatus) {
      movedTask.status = destStatus;
    }
    destList.splice(destination.index, 0, movedTask);

    setColumns({
      ...columns,
      [sourceStatus]: sourceList,
      [destStatus]: destList,
    });

    if (sourceStatus !== destStatus) {
      onTaskStatusChange(draggableId, destStatus);
    }
  };

  const allStatuses = [TaskStatus.TODO, TaskStatus.IN_PROGRESS, TaskStatus.DONE];

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <BoardContainer>
        {allStatuses.map((status) => (
          <ColumnContainer key={status}>
            <ColumnHeader>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <ColumnTitle>{status}</ColumnTitle>
                <TaskCountBadge
                  type={
                    status === TaskStatus.TODO
                      ? "todo"
                      : status === TaskStatus.IN_PROGRESS
                      ? "in-progress"
                      : "done"
                  }
                >
                  {columns[status].length}
                </TaskCountBadge>
              </div>
              <IconButton
                size="small"
                sx={{ color: "text.disabled", "&:hover": { bgcolor: "action.hover" } }}
              >
                <MoreHorizIcon fontSize="small" />
              </IconButton>
            </ColumnHeader>

            <Droppable droppableId={status}>
              {(provided, snapshot) => (
                <ColumnBody
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  isdraggingover={snapshot.isDraggingOver}
                >
                  {columns[status].map((task, index) => (
                    <Draggable key={task._id} draggableId={task._id} index={index}>
                      {(provided, snapshot) => (
                        <DraggableTaskWrapper
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          isdragging={snapshot.isDragging}
                        >
                          <TaskCard
                            task={task}
                            onEdit={() => onEditTask(task)}
                            onDelete={() => onDeleteTask(task)}
                          />
                        </DraggableTaskWrapper>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </ColumnBody>
              )}
            </Droppable>

            {onCreateTaskInColumn && (
              <AddTaskButton onClick={() => onCreateTaskInColumn(status)}>
                <AddIcon fontSize="small" />
                Add Task
              </AddTaskButton>
            )}
          </ColumnContainer>
        ))}
      </BoardContainer>
    </DragDropContext>
  );
};
