import React from "react";
import type { TaskCardProps } from "./TaskCardProps";
import { CardWrapper, HeaderBox, Title, DescriptionText, FooterBox, DateText, ActionsBox } from "./TaskCard.styled";
import { PriorityBadge } from "../../atoms/PriorityBadge/PriorityBadge";
import { StatusChip } from "../../atoms/StatusChip/StatusChip";
import { IconButton } from "@mui/material";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import { formatDate, isOverdue } from "@/utils/dateFormatter";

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

  return (
    <CardWrapper onClick={onClick}>
      <HeaderBox>
        <Title>{task.title}</Title>
        <PriorityBadge priority={task.priority} />
      </HeaderBox>
      
      {task.description && <DescriptionText>{task.description}</DescriptionText>}
      
      <FooterBox>
        <StatusChip status={task.status} />
        
        {task.dueDate && (
          <DateText isoverdue={overdue}>
            <CalendarTodayOutlinedIcon sx={{ fontSize: "14px" }} />
            {formatDate(task.dueDate)}
          </DateText>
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
            opacity: 0,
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
