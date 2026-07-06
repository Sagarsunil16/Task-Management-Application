import React from "react";
import type { FilterBarProps } from "./FilterBarProps";
import { FilterContainer } from "./FilterBar.styled";
import { MenuItem, Select, FormControl, InputLabel } from "@mui/material";
import { TaskStatus } from "@/domain/task/enums/TaskStatus";
import { TaskPriority } from "@/domain/task/enums/TaskPriority";

export const FilterBar: React.FC<FilterBarProps> = ({ statusFilter, priorityFilter, onStatusChange, onPriorityChange }) => {
  return (
    <FilterContainer>
      <FormControl size="small" sx={{ minWidth: 150 }}>
        <InputLabel id="status-filter-label">Status</InputLabel>
        <Select
          labelId="status-filter-label"
          id="status-filter"
          value={statusFilter}
          label="Status"
          onChange={(e) => onStatusChange(e.target.value as TaskStatus | "All")}
        >
          <MenuItem value="All">All Statuses</MenuItem>
          {Object.values(TaskStatus).map((status) => (
            <MenuItem key={status} value={status}>
              {status}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <FormControl size="small" sx={{ minWidth: 150 }}>
        <InputLabel id="priority-filter-label">Priority</InputLabel>
        <Select
          labelId="priority-filter-label"
          id="priority-filter"
          value={priorityFilter}
          label="Priority"
          onChange={(e) => onPriorityChange(e.target.value as TaskPriority | "All")}
        >
          <MenuItem value="All">All Priorities</MenuItem>
          {Object.values(TaskPriority).map((priority) => (
            <MenuItem key={priority} value={priority}>
              {priority}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </FilterContainer>
  );
};
