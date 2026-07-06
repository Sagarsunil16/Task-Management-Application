import React from "react";
import type { StatusChipProps } from "./StatusChipProps";
import { ChipContainer, Dot } from "./StatusChip.styled";
import { getStatusColor } from "@/utils/taskHelpers";

export const StatusChip: React.FC<StatusChipProps> = ({ status }) => {
  const color = getStatusColor(status);

  return (
    <ChipContainer chipcolor={color}>
      <Dot dotcolor={color} />
      {status}
    </ChipContainer>
  );
};
