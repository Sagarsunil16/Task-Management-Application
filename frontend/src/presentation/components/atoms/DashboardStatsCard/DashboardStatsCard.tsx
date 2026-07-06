import React from "react";
import type { DashboardStatsCardProps } from "./DashboardStatsCardProps";
import { CardContainer, IconContainer, TitleText, CountText } from "./DashboardStatsCard.styled";

export const DashboardStatsCard: React.FC<DashboardStatsCardProps> = ({ title, count, icon, color }) => {
  return (
    <CardContainer>
      <IconContainer iconcolor={color}>
        {icon}
      </IconContainer>
      <TitleText>{title}</TitleText>
      <CountText>{count}</CountText>
    </CardContainer>
  );
};
