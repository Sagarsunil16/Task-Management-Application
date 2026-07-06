import React, { useState, useEffect } from "react";
import type { KanbanBoardProps } from "./KanbanBoardProps";
import { BoardContainer, ColumnContainer, ColumnHeader, ColumnTitle, TaskCountBadge, ColumnBody, DraggableTaskWrapper } from "./KanbanBoard.styled";
import { TaskCard } from "../../molecule/TaskCard/TaskCard";
import { TaskStatus } from "@/domain/task/enums/TaskStatus";
import { DragDropContext, Droppable, Draggable, DropResult } from "@hello-pangea/dnd";


export const KanbanBoard: React.FC<KanbanBoardProps> = ({ tasks, onTaskStatusChange, onEditTask, onDeleteTask }) => {
  // We need to manage a local state for optimistic UI updates during drag & drop,
  // to avoid jitter before the server responds.
  const [columns, setColumns] = useState({
    [TaskStatus.TODO]: tasks.filter((t) => t.status === TaskStatus.TODO),
    [TaskStatus.IN_PROGRESS]: tasks.filter((t) => t.status === TaskStatus.IN_PROGRESS),
    [TaskStatus.DONE]: tasks.filter((t) => t.status === TaskStatus.DONE),
  });

  // Keep local state in sync if parent tasks change (e.g. from socket or edit)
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

    if (source.droppableId === destination.droppableId && source.index === destination.index) {
      return;
    }

    const sourceStatus = source.droppableId as TaskStatus;
    const destStatus = destination.droppableId as TaskStatus;

    // Optimistic UI update
    const sourceList = Array.from(columns[sourceStatus]);
    const destList = sourceStatus === destStatus ? sourceList : Array.from(columns[destStatus]);
    
    // We must clone the task before mutating because Redux state is immutable (read-only)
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

    // Fire API call if column changed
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
              <ColumnTitle>{status}</ColumnTitle>
              <TaskCountBadge>{columns[status].length}</TaskCountBadge>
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
          </ColumnContainer>
        ))}
      </BoardContainer>
    </DragDropContext>
  );
};
