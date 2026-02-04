/* ===========================
   MUI COMPONENT SX STYLES
   Modern Light Theme
   =========================== */

export const myInputSx = {
	width: "100%",
	border: "none",
	outline: "none",
	fontSize: "14px",
};

const buttonMinWidth = "none";
const buttonMaxWidth = "none";
const buttonWidth = "200px";

// Base button styles (default/secondary)
export const buttonSx = {
	backgroundColor: "var(--surface-color)",
	color: "var(--primary-color)",
	border: "2px solid var(--primary-color)",
	borderRadius: "var(--radius-md)",
	fontWeight: 600,
	textTransform: "none",
	transition: "all 0.25s ease",
	minWidth: buttonMinWidth,
	maxWidth: buttonMaxWidth,
	width: buttonWidth,
	"&:hover": {
		backgroundColor: "var(--primary-color)",
		color: "var(--surface-color)",
		borderColor: "var(--primary-color)",
	},
	"&:active": {
		outline: "none",
		boxShadow: "none",
	},
	"&:focus": {
		outline: "none",
	},
	"&:focus-visible": {
		outline: "none",
	},
};

// Primary button styles
export const primaryButtonSx = {
	backgroundColor: "var(--primary-color)",
	color: "var(--surface-color)",
	border: "2px solid var(--primary-color)",
	borderRadius: "var(--radius-md)",
	fontWeight: 600,
	textTransform: "none",
	transition: "all 0.25s ease",
	minWidth: buttonMinWidth,
	maxWidth: buttonMaxWidth,
	width: buttonWidth,
	"&:hover": {
		backgroundColor: "var(--secondary-color)",
		color: "var(--surface-color)",
		borderColor: "var(--secondary-color)",
	},
	"&:active": {
		outline: "none",
		boxShadow: "none",
	},
	"&:focus": {
		outline: "none",
	},
	"&:focus-visible": {
		outline: "none",
	},
};

// Secondary button styles
export const secondaryButtonSx = {
	backgroundColor: "var(--surface-color)",
	color: "var(--secondary-color)",
	border: "2px solid var(--secondary-color)",
	borderRadius: "var(--radius-md)",
	fontWeight: 600,
	textTransform: "none",
	transition: "all 0.25s ease",
	minWidth: buttonMinWidth,
	maxWidth: buttonMaxWidth,
	width: buttonWidth,
	"&:hover": {
		backgroundColor: "var(--secondary-color)",
		color: "var(--surface-color)",
		borderColor: "var(--secondary-color)",
	},
	"&:active": {
		outline: "none",
		boxShadow: "none",
	},
	"&:focus": {
		outline: "none",
	},
	"&:focus-visible": {
		outline: "none",
	},
};

export const textFieldSx = {
	backgroundColor: "var(--surface-color)",
	borderRadius: "var(--radius-md)",
	"& .MuiInputBase-input": {
		color: "var(--text-primary)",
	},
	"& .MuiInputLabel-root": {
		color: "var(--text-secondary)",
	},
	"& .MuiOutlinedInput-root .MuiOutlinedInput-notchedOutline": {
		borderColor: "var(--border-color)",
		transition: "border-color 0.15s ease",
	},
	"& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline": {
		borderColor: "var(--primary-color)",
	},
	"& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline": {
		borderColor: "var(--primary-color)",
		borderWidth: "2px",
	},
	"& .MuiInputLabel-root.Mui-focused": {
		color: "var(--primary-color)",
	},
};

export const inputLabelSx = {
	color: "var(--text-secondary)",
	"&.Mui-focused": {
		color: "var(--primary-color)",
	},
};

export const formControlSx = {
	width: "100%",
	marginBottom: "var(--spacing-md)",
	"& .MuiOutlinedInput-root": {
		backgroundColor: "var(--surface-color)",
		borderRadius: "var(--radius-md)",
	},
};

export const selectSx = {
	color: "var(--text-primary)",
	backgroundColor: "var(--surface-color)",
	borderRadius: "var(--radius-md)",
	"& .MuiOutlinedInput-notchedOutline": {
		borderColor: "var(--border-color)",
		transition: "border-color 0.15s ease",
	},
	"&:hover .MuiOutlinedInput-notchedOutline": {
		borderColor: "var(--primary-color)",
	},
	"&.Mui-focused .MuiOutlinedInput-notchedOutline": {
		borderColor: "var(--primary-color)",
		borderWidth: "2px",
	},
	"& .MuiSelect-select": {
		color: "var(--text-primary)",
	},
	"& .MuiSelect-icon": {
		color: "var(--primary-color)",
	},
};

export const selectMenuPropsSx = {
	PaperProps: {
		style: {
			backgroundColor: "var(--surface-color)",
			borderRadius: "var(--radius-md)",
			border: "1px solid var(--border-color)",
			marginTop: "0.5rem",
			boxShadow: "var(--shadow-lg)",
		},
		sx: {
			"& .MuiMenuItem-root": {
				color: "var(--text-primary)",
				transition: "all 0.15s ease",
				"&:hover": {
					backgroundColor: "var(--hover-bg)",
				},
				"&.Mui-selected": {
					backgroundColor: "var(--primary-color)",
					color: "var(--surface-color)",
					fontWeight: 600,
					"&:hover": {
						backgroundColor: "var(--secondary-color)",
						color: "var(--surface-color)",
					},
				},
			},
		},
	},
};

/* Alert/Toast Styles */
export const alertSx = {
	borderRadius: "var(--radius-md)",
	boxShadow: "var(--shadow-lg)",
	"&.MuiAlert-standardError": {
		backgroundColor: "#FEE2E2",
		color: "#991B1B",
		border: "1px solid #FCA5A5",
	},
	"&.MuiAlert-standardSuccess": {
		backgroundColor: "#D1FAE5",
		color: "#065F46",
		border: "1px solid var(--accent-color)",
	},
	"&.MuiAlert-standardInfo": {
		backgroundColor: "#DBEAFE",
		color: "#1E40AF",
		border: "1px solid var(--primary-color)",
	},
	"&.MuiAlert-standardWarning": {
		backgroundColor: "#FEF3C7",
		color: "#92400E",
		border: "1px solid #FCD34D",
	},
};

export const snackbarSx = {};

export const linearProgressSx = {
	backgroundColor: "rgba(0, 0, 0, 0.1)",
	borderRadius: "var(--radius-sm)",
	"& .MuiLinearProgress-bar": {
		backgroundColor: "var(--primary-color)",
	},
};

export const iconButtonSx = {
	color: "var(--text-secondary)",
	transition: "all 0.15s ease",
	"&:hover": {
		backgroundColor: "var(--hover-bg)",
		color: "var(--text-primary)",
	},
};

export const paperSx = {
	backgroundColor: "var(--surface-color)",
	border: "1px solid var(--border-color)",
	boxShadow: "var(--shadow-lg)",
	borderRadius: "var(--radius-md)",
};

export const checkboxSx = {
	color: "var(--border-color)",
	"&.Mui-checked": {
		color: "var(--accent-color)",
	},
	"&:hover": {
		backgroundColor: "var(--hover-bg)",
	},
};
