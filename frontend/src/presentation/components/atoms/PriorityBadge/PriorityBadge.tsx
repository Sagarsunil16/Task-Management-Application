import React from "react";
import type { PriorityBadgeProps } from "./PriorityBadgeProps";
import { BadgeContainer } from "./PriorityBadge.styled";
import { getPriorityColor } from "@/utils/taskHelpers";
import FlagIcon from "@mui/icons-material/Flag";

export const PriorityBadge: React.FC<PriorityBadgeProps> = ({ priority }) => {
  const color = getPriorityColor(priority);

  return (
    <BadgeContainer badgecolor={color}>
      <FlagIcon sx={{ fontSize: "14px", mr: 0.5 }} />
      {priority}
    </BadgeContainer>
  );
};
