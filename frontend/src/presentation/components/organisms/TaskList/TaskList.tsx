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
  currentPage = 1,
  pageSize,
  totalTasks,
  onPageChange,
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
        <Typography sx={{ color: "var(--text-outline)", fontSize: "14px" }}>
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

  const effectiveTotalTasks = totalTasks ?? tasks.length;
  const effectivePageSize = pageSize ?? tasks.length ?? 1;
  const startIndex = effectiveTotalTasks === 0 ? 0 : (currentPage - 1) * effectivePageSize + 1;
  const endIndex = Math.min((currentPage - 1) * effectivePageSize + tasks.length, effectiveTotalTasks);
  const totalPages = Math.max(1, Math.ceil(effectiveTotalTasks / effectivePageSize));
  const hasPaginationControls = typeof onPageChange === "function" && effectiveTotalTasks > effectivePageSize;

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
                    color: isDone ? "var(--text-outline)" : "var(--text-secondary)",
                    textDecoration: isDone ? "line-through" : "none",
                  }}>{task.dueDate ? new Date(task.dueDate).toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" }) : "No due date"}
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
        <Typography sx={{ fontSize: "14px", color: "var(--text-secondary)" }}>
          Showing <Box component="span" sx={{ fontWeight: 700, color: "var(--text-primary)" }}>{startIndex}</Box> to <Box component="span" sx={{ fontWeight: 700, color: "var(--text-primary)" }}>{endIndex}</Box> of <Box component="span" sx={{ fontWeight: 700, color: "var(--text-primary)" }}>{effectiveTotalTasks}</Box> tasks
        </Typography>
        {hasPaginationControls && (
          <Box sx={{ display: "flex", gap: "6px", alignItems: "center" }}>
            <button
              aria-label="Previous page"
              disabled={currentPage <= 1}
              onClick={() => onPageChange(currentPage - 1)}
              style={{ width: "40px", height: "40px", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "8px", border: "1px solid var(--border-variant)", color: "var(--text-outline)", backgroundColor: "transparent", opacity: currentPage <= 1 ? 0.3 : 1, cursor: currentPage <= 1 ? "not-allowed" : "pointer" }}
            >
              <ChevronLeftIcon />
            </button>
            <button
              aria-label={`Page ${currentPage} of ${totalPages}`}
              style={{ width: "40px", height: "40px", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "8px", backgroundColor: "#003d9b", color: "#ffffff", fontWeight: 700, fontSize: "14px", border: "none", boxShadow: "0 4px 6px -1px rgba(0, 61, 155, 0.2)" }}
            >
              {currentPage}
            </button>
            <button
              aria-label="Next page"
              disabled={currentPage >= totalPages}
              onClick={() => onPageChange(currentPage + 1)}
              style={{ width: "40px", height: "40px", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "8px", border: "1px solid var(--border-variant)", color: "var(--text-outline)", backgroundColor: "transparent", opacity: currentPage >= totalPages ? 0.3 : 1, cursor: currentPage >= totalPages ? "not-allowed" : "pointer" }}
            >
              <ChevronRightIcon />
            </button>
          </Box>
        )}
      </FooterSection>
    </TableContainer>
  );
};
