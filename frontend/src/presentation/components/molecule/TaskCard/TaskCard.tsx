import React from "react";
import type { TaskCardProps } from "./TaskCardProps";
import { CardWrapper, HeaderBox, Title, DescriptionText, FooterBox, DateText, ActionsBox, CardBadge, DragIconWrapper } from "./TaskCard.styled";
import { IconButton, Box } from "@mui/material";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import CheckCircleOutlinedIcon from "@mui/icons-material/CheckCircleOutlined";
import DragIndicatorIcon from "@mui/icons-material/DragIndicator";
import { formatDate, isOverdue } from "@/utils/dateFormatter";
import { TaskStatus } from "@/domain/task/enums/TaskStatus";
import { TaskPriority } from "@/domain/task/enums/TaskPriority";
import { htmlToPlainText } from "@/utils/htmlText";

export const TaskCard: React.FC<TaskCardProps> = ({ task, onClick, onEdit, onDelete }) => {
  const overdue = isOverdue(task.dueDate);

  const handleEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    onEdit?.(e);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDelete?.(e);
  };

  const isDone = task.status === TaskStatus.DONE;

  const getPriorityBadgeType = () => {
    if (isDone) return 'done';
    if (task.priority === TaskPriority.HIGH) return 'high';
    if (task.priority === TaskPriority.LOW) return 'low';
    return 'medium';
  };

  const getPriorityLabel = () => {
    if (isDone) return 'Completed';
    return `${task.priority} Priority`;
  };

  return (
    <CardWrapper onClick={onClick} priority={task.priority} status={task.status}>
      <HeaderBox>
        <CardBadge type={getPriorityBadgeType()}>{getPriorityLabel()}</CardBadge>
        <DragIconWrapper className="task-card-drag">
          <DragIndicatorIcon fontSize="small" />
        </DragIconWrapper>
      </HeaderBox>
      
      <Title isDone={isDone}>{task.title}</Title>
      
      {task.description && <DescriptionText isDone={isDone}>{htmlToPlainText(task.description)}</DescriptionText>}
      
      <FooterBox>
        {task.dueDate ? (
          <DateText isoverdue={overdue} isDone={isDone}>
            {isDone ? (
              <CheckCircleOutlinedIcon sx={{ fontSize: "16px" }} />
            ) : (
              <CalendarTodayOutlinedIcon sx={{ fontSize: "16px" }} />
            )}
            {isDone ? `Finished ${formatDate(task.dueDate)}` : formatDate(task.dueDate)}
          </DateText>
        ) : (
          <Box /> // placeholder for flex space-between
        )}
        
        {/* Placeholder avatar initials */}
        {!isDone && (
          <Box sx={{
            width: 24,
            height: 24,
            borderRadius: "50%",
            backgroundColor: "#b2c5ff", // primary-fixed-dim
            color: "#001848", // on-primary-fixed
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "10px",
            fontWeight: 700
          }}>
            UN
          </Box>
        )}
      </FooterBox>

      {/* Hover Actions overlay */}
      {(onEdit || onDelete) && (
        <ActionsBox
          className="task-card-actions"
          sx={{
            position: "absolute",
            top: 8,
            right: 8,
            opacity: 1, // Always show
            transition: "opacity 0.2s ease",
            backgroundColor: "background.paper",
            borderRadius: "8px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          }}
        >
          {onEdit && (
            <IconButton aria-label="Edit task" size="small" onClick={handleEdit} sx={{ color: "text.secondary" }}>
              <EditOutlinedIcon fontSize="small" />
            </IconButton>
          )}
          {onDelete && (
            <IconButton aria-label="Delete task" size="small" onClick={handleDelete} sx={{ color: "error.main" }}>
              <DeleteOutlineOutlinedIcon fontSize="small" />
            </IconButton>
          )}
        </ActionsBox>
      )}
    </CardWrapper>
  );
};
