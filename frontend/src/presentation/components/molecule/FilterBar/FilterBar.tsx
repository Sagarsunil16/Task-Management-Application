import React from "react";
import type { FilterBarProps } from "./FilterBarProps";
import { 
  FilterContainer, 
  FilterGroup, 
  FilterLabel, 
  NativeSelect
} from "./FilterBar.styled";
import { TaskStatus } from "@/domain/task/enums/TaskStatus";
import { TaskPriority } from "@/domain/task/enums/TaskPriority";

export const FilterBar: React.FC<FilterBarProps> = ({ statusFilter, priorityFilter, sortBy, onStatusChange, onPriorityChange, onSortChange }) => {
  return (
    <FilterContainer>
      <FilterGroup>
        <FilterLabel>Status</FilterLabel>
        <NativeSelect
          value={statusFilter}
          onChange={(e) => onStatusChange(e.target.value as TaskStatus | "All")}
        >
          <option value="All">All Statuses</option>
          {Object.values(TaskStatus).map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </NativeSelect>
      </FilterGroup>

      <FilterGroup>
        <FilterLabel>Priority</FilterLabel>
        <NativeSelect
          value={priorityFilter}
          onChange={(e) => onPriorityChange(e.target.value as TaskPriority | "All")}
        >
          <option value="All">All Priorities</option>
          {Object.values(TaskPriority).map((priority) => (
            <option key={priority} value={priority}>
              {priority}
            </option>
          ))}
        </NativeSelect>
      </FilterGroup>

      <FilterGroup sx={{ ml: { xs: 0, sm: "auto" } }}>
        <FilterLabel>Sort by</FilterLabel>
        <NativeSelect 
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
        >
          <option value="dueDate">Due Date</option>
          <option value="createdAt">Created Date</option>
          <option value="priority">Priority</option>
        </NativeSelect>
      </FilterGroup>
    </FilterContainer>
  );
};
