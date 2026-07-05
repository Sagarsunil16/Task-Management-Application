import React from "react";
import { CircularProgress } from "@mui/material";
import type { LoaderProps } from "./LoaderProps";
import { FullScreenContainer, InlineContainer } from "./Loader.styled";

export const Loader: React.FC<LoaderProps> = ({ fullScreen = false }) => {
  if (fullScreen) {
    return (
      <FullScreenContainer>
        <CircularProgress color="primary" />
      </FullScreenContainer>
    );
  }

  return (
    <InlineContainer>
      <CircularProgress color="primary" />
    </InlineContainer>
  );
};
