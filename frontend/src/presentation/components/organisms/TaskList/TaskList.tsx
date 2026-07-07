import React from "react";
import type { TaskListProps } from "./TaskListProps";
import { 
  TableContainer, 
  CustomTable,
  CustomTableHead,
  CustomTableCellHeader,
  CustomTableRow,
  CustomTableCell,
  PriorityPill,
  FooterSection,
  TaskTitleText,
  TaskDescText,
  StatusIndicator,
  StatusDot,
  ActionIcons,
  ActionButton
} from "./TaskList.styled";
import { TableBody, TableRow, Typography, Box, Skeleton } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { TaskStatus } from "@/domain/task/enums/TaskStatus";
import { TaskPriority } from "@/domain/task/enums/TaskPriority";
import { htmlToPlainText } from "@/utils/htmlText";

export const TaskList: React.FC<TaskListProps> = ({
  tasks,
  isLoading,
  onEditTask,
  onDeleteTask,
}) => {
  if (isLoading) {
    return (
      <Box sx={{ p: 4, display: "flex", flexDirection: "column", gap: 2 }}>
        {[1, 2, 3].map((item) => (
          <Skeleton key={item} variant="rounded" height={80} sx={{ borderRadius: "12px" }} />
        ))}
      </Box>
    );
  }

  if (!tasks.length) {
    return (
      <Box sx={{ p: 8, textAlign: "center" }}>
        <Typography sx={{ color: "#737685", fontSize: "14px" }}>
          No tasks found. Create one to get started!
        </Typography>
      </Box>
    );
  }

  // Helper to map status to pill type
  const getStatusType = (status: string): "todo" | "in-progress" | "done" => {
    switch (status) {
      case TaskStatus.TODO: return "todo";
      case TaskStatus.IN_PROGRESS: return "in-progress";
      case TaskStatus.DONE: return "done";
      default: return "todo";
    }
  };

  // Helper to map priority to pill type
  const getPriorityType = (priority: string): "low" | "medium" | "high" => {
    switch (priority) {
      case TaskPriority.LOW: return "low";
      case TaskPriority.MEDIUM: return "medium";
      case TaskPriority.HIGH: return "high";
      default: return "medium";
    }
  };

  const getStatusLabel = (status: string) => {
    return status.replace("_", " ");
  };

  return (
    <TableContainer>
      <Box sx={{ width: "100%", overflowX: "auto" }}>
        <CustomTable>
          <CustomTableHead>
          <TableRow>
            <CustomTableCellHeader>Task Title</CustomTableCellHeader>
            <CustomTableCellHeader align="center">Priority</CustomTableCellHeader>
            <CustomTableCellHeader>Status</CustomTableCellHeader>
            <CustomTableCellHeader>Due Date</CustomTableCellHeader>
            <CustomTableCellHeader align="right">Actions</CustomTableCellHeader>
          </TableRow>
        </CustomTableHead>
        <TableBody>
          {tasks.map((task) => {
            const isDone = task.status === TaskStatus.DONE;
            const priorityType = getPriorityType(task.priority);
            const statusType = getStatusType(task.status);
            
            return (
              <CustomTableRow key={task._id} onClick={() => onEditTask(task)}>
                <CustomTableCell>
                  <Box sx={{ display: "flex", flexDirection: "column" }}>
                    <TaskTitleText sx={{ 
                      opacity: isDone ? 0.6 : 1, 
                      textDecoration: isDone ? "line-through" : "none" 
                    }}>
                      {task.title}
                    </TaskTitleText>
                    <TaskDescText sx={{ opacity: isDone ? 0.6 : 1, '& p': { margin: 0, padding: 0 } }}>
                      {task.description ? (
                        htmlToPlainText(task.description)
                      ) : (
                        "No description provided."
                      )}
                    </TaskDescText>
                  </Box>
                </CustomTableCell>
                
                <CustomTableCell align="center">
                  <PriorityPill type={priorityType}>
                    {task.priority}
                  </PriorityPill>
                </CustomTableCell>
                
                <CustomTableCell>
                  <StatusIndicator type={statusType} isDone={isDone}>
                    {isDone ? (
                      <CheckCircleIcon sx={{ fontSize: 20 }} />
                    ) : (
                      <StatusDot type={statusType as 'todo' | 'in-progress'} />
                    )}
                    <Typography sx={{ fontSize: "14px", fontWeight: 600 }}>
                      {getStatusLabel(task.status)}
                    </Typography>
                  </StatusIndicator>
                </CustomTableCell>
                
                <CustomTableCell>
                  <Typography sx={{ 
                    fontSize: "14px", 
                    fontWeight: 500, 
                    color: isDone ? "rgba(67, 70, 84, 0.6)" : "#434654" 
                  }}>
                    {task.dueDate ? new Date(task.dueDate).toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" }) : "No due date"}
                  </Typography>
                </CustomTableCell>
                
                <CustomTableCell align="right">
                  <ActionIcons className="action-icons">
                    <ActionButton 
                      aria-label={`Edit ${task.title}`}
                      btnType="edit"
                      onClick={(e: React.MouseEvent) => {
                        e.stopPropagation();
                        onEditTask(task);
                      }}
                    >
                      <EditIcon sx={{ fontSize: 18 }} />
                    </ActionButton>
                    <ActionButton 
                      aria-label={`Delete ${task.title}`}
                      btnType="delete"
                      onClick={(e: React.MouseEvent) => {
                        e.stopPropagation();
                        onDeleteTask(task);
                      }}
                    >
                      <DeleteIcon sx={{ fontSize: 18 }} />
                    </ActionButton>
                  </ActionIcons>
                </CustomTableCell>
              </CustomTableRow>
            );
          })}
        </TableBody>
        </CustomTable>
      </Box>

      <FooterSection>
        <Typography sx={{ fontSize: "14px", color: "#434654" }}>
          Showing <Box component="span" sx={{ fontWeight: 700, color: "#051a3e" }}>1</Box> to <Box component="span" sx={{ fontWeight: 700, color: "#051a3e" }}>{tasks.length}</Box> of <Box component="span" sx={{ fontWeight: 700, color: "#051a3e" }}>{tasks.length}</Box> tasks
        </Typography>
        <Box sx={{ display: "flex", gap: "6px", alignItems: "center" }}>
          <button aria-label="Previous page" disabled style={{ width: "40px", height: "40px", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "8px", border: "1px solid #c3c6d6", color: "#737685", backgroundColor: "transparent", opacity: 0.3 }}>
            <ChevronLeftIcon />
          </button>
          <button aria-label="Page 1" style={{ width: "40px", height: "40px", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "8px", backgroundColor: "#003d9b", color: "#ffffff", fontWeight: 700, fontSize: "14px", border: "none", boxShadow: "0 4px 6px -1px rgba(0, 61, 155, 0.2)" }}>
            1
          </button>
          <button aria-label="Next page" disabled style={{ width: "40px", height: "40px", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "8px", border: "1px solid #c3c6d6", color: "#737685", backgroundColor: "transparent", opacity: 0.3 }}>
            <ChevronRightIcon />
          </button>
        </Box>
      </FooterSection>
    </TableContainer>
  );
};
