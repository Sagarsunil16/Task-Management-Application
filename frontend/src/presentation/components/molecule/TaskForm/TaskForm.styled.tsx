import { Dialog, Box, styled } from "@mui/material";

export const StyledDialog = styled(Dialog)({
  "& .MuiBackdrop-root": {
    backgroundColor: "rgba(5, 26, 62, 0.3)", // bg-on-background/30
    backdropFilter: "blur(4px)", // backdrop-blur-sm
  },
  "& .MuiDialog-paper": {
    maxWidth: "42rem", // max-w-2xl
    backgroundColor: "var(--bg-paper)",
    borderRadius: "12px", // rounded-xl
    boxShadow: "0 2px 4px rgba(0,0,0,0.05), 0 12px 24px rgba(0,82,204,0.08), 0 24px 48px rgba(0,0,0,0.05)", // custom-shadow
    margin: "12px",
    width: "calc(100% - 24px)",
    color: "var(--text-primary)",
    "@media (min-width: 600px)": {
      margin: "16px",
      width: "100%",
    }
  }
});

export const ModalHeader = styled(Box)({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "16px 20px",
  borderBottom: "1px solid var(--border-variant)", // border-outline-variant
  backgroundColor: "var(--bg-paper)", // surface-container-lowest
  "@media (min-width: 600px)": {
    padding: "24px 32px",
  }
});

export const HeaderIconContainer = styled(Box)({
  width: "40px",
  height: "40px",
  borderRadius: "8px",
  backgroundColor: "#0052cc", // primary-container
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "#ffffff",
});

export const ModalBody = styled(Box)({
  padding: "20px",
  overflowY: "auto",
  maxHeight: "calc(100vh - 200px)", // Prevents modal from overflowing viewport on small screens
  display: "flex",
  flexDirection: "column",
  gap: "24px",
  "@media (min-width: 600px)": {
    padding: "32px",
    gap: "32px",
    maxHeight: "716px",
  }
});

export const FieldContainer = styled(Box)({
  display: "flex",
  flexDirection: "column",
  gap: "8px", // space-y-2
});

export const FieldLabel = styled("label")({
  display: "block",
  fontSize: "12px", 
  fontWeight: 600,
  color: "var(--text-secondary)", // text-on-surface-variant
  textTransform: "uppercase",
  letterSpacing: "0.05em",
});

export const StyledInput = styled("input")<{ hasError?: boolean }>(({ hasError }) => ({
  width: "100%",
  boxSizing: "border-box",
  minWidth: 0,
  padding: "12px 16px", // px-4 py-3
  borderRadius: "8px", // rounded-lg
  border: `1px solid ${hasError ? "#ba1a1a" : "var(--border-variant)"}`,
  outline: "none",
  transition: "all 0.2s ease",
  fontSize: "16px", // text-body-md
  color: "var(--text-primary)", // text-on-surface
  backgroundColor: "var(--bg-default)",
  fontFamily: "'Inter', sans-serif",
  "&::placeholder": {
    color: "var(--text-outline)", // text-outline
  },
  "&:focus": {
    borderColor: hasError ? "#ba1a1a" : "#0052cc", // focus:border-primary-container
    boxShadow: `0 0 0 2px ${hasError ? "rgba(186, 26, 26, 0.2)" : "rgba(0, 82, 204, 0.2)"}`,
  },
  "&[type='date']": {
    appearance: "none",
    WebkitAppearance: "none",
    minHeight: "48px",
    lineHeight: 1.5,
    paddingRight: "16px",
  },
  "&[type='date']::-webkit-calendar-picker-indicator": {
    marginLeft: "8px",
    opacity: 0.85,
  },
  "@media (max-width: 480px)": {
    "&[type='date']": {
      fontSize: "15px",
      padding: "12px",
    },
  },
}));

export const ErrorText = styled("span")({
  color: "#ba1a1a",
  fontSize: "12px",
  marginTop: "4px",
});

export const RichTextContainer = styled(Box)<{ hasError?: boolean }>(({ hasError }) => ({
  "& .quill": {
    borderRadius: "8px",
    border: `1px solid ${hasError ? "#ba1a1a" : "var(--border-variant)"}`,
    overflow: "hidden",
    transition: "all 0.2s ease",
    backgroundColor: "var(--bg-default)",
  },
  "& .ql-toolbar": {
    border: "none",
    borderBottom: "1px solid var(--border-variant)",
    backgroundColor: "var(--bg-surface-low)",
  },
  "& .ql-container": {
    border: "none",
    fontFamily: "'Inter', sans-serif",
    fontSize: "16px",
    minHeight: "120px",
    color: "var(--text-primary)",
  },
  "& .quill:focus-within": {
    borderColor: hasError ? "#ba1a1a" : "#0052cc",
    boxShadow: `0 0 0 2px ${hasError ? "rgba(186, 26, 26, 0.2)" : "rgba(0, 82, 204, 0.2)"}`,
  }
}));

export const TwoColumnGrid = styled(Box)({
  display: "grid",
  gridTemplateColumns: "1fr",
  gap: "24px", // gap-6
  "@media (min-width: 768px)": {
    gridTemplateColumns: "repeat(2, 1fr)",
  }
});

export const PriorityContainer = styled(Box)({
  display: "flex",
  padding: "4px", // p-1
  backgroundColor: "var(--bg-surface-low)", // bg-surface-container-low
  borderRadius: "8px",
  border: "1px solid var(--border-variant)",
});

export const PriorityButton = styled("button")<{ selected?: boolean }>(({ selected }) => ({
  flex: 1,
  padding: "8px 0",
  textAlign: "center",
  borderRadius: "6px", // rounded-md
  fontSize: "12px", 
  transition: "all 0.2s ease",
  border: "none",
  cursor: "pointer",
  fontWeight: selected ? 700 : 600,
  backgroundColor: selected ? "var(--bg-paper)" : "transparent",
  color: selected ? "#003d9b" : "var(--text-secondary)", // text-primary vs text-on-surface-variant
  boxShadow: selected ? "0 1px 2px rgba(0,0,0,0.05)" : "none",
  fontFamily: "'Inter', sans-serif",
  "&:hover": {
    backgroundColor: selected ? "var(--bg-paper)" : "var(--hover-bg)",
  },
}));

export const StyledSelectWrapper = styled(Box)({
  position: "relative",
});

export const StyledSelect = styled("select")({
  width: "100%",
  appearance: "none",
  padding: "12px 16px",
  borderRadius: "8px",
  border: "1px solid var(--border-variant)",
  outline: "none",
  transition: "all 0.2s ease",
  fontSize: "16px",
  backgroundColor: "var(--bg-default)",
  color: "var(--text-primary)",
  fontFamily: "'Inter', sans-serif",
  "&:focus": {
    borderColor: "#0052cc",
    boxShadow: "0 0 0 2px rgba(0, 82, 204, 0.2)",
  },
});

export const SelectIconWrapper = styled(Box)({
  position: "absolute",
  right: "12px",
  top: "50%",
  transform: "translateY(-50%)",
  pointerEvents: "none",
  color: "var(--text-outline)", // text-outline
  display: "flex",
  alignItems: "center",
});

export const ModalFooter = styled(Box)({
  padding: "16px 20px",
  borderTop: "1px solid var(--border-variant)",
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-end",
  gap: "12px",
  backgroundColor: "var(--bg-paper)",
  "@media (min-width: 600px)": {
    padding: "24px 32px",
    gap: "16px",
  }
});

export const CancelButton = styled("button")({
  padding: "10px 24px",
  borderRadius: "8px",
  fontSize: "12px",
  fontWeight: 600,
  color: "var(--text-secondary)",
  backgroundColor: "transparent",
  border: "none",
  cursor: "pointer",
  transition: "all 0.2s ease",
  fontFamily: "'Inter', sans-serif",
  "&:hover": {
    backgroundColor: "var(--hover-bg)", // hover:bg-surface-container-high
  },
});

export const CreateButton = styled("button")({
  padding: "10px 32px",
  borderRadius: "8px",
  fontSize: "12px",
  fontWeight: 700,
  color: "#ffffff",
  backgroundColor: "#0052cc", // primary-container
  border: "none",
  cursor: "pointer",
  transition: "all 0.2s ease",
  boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
  fontFamily: "'Inter', sans-serif",
  "&:hover": {
    filter: "brightness(1.1)",
  },
  "&:active": {
    transform: "scale(0.95)",
  },
  "&:disabled": {
    opacity: 0.6,
    cursor: "not-allowed",
  }
});
