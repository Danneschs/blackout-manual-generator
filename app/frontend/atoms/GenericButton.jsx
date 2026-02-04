import { useEffect } from "react";
import { Button } from "@mui/material";
import { buttonSx, primaryButtonSx, secondaryButtonSx } from "@atoms/AtomsSx";

/**
 * Wrapper for MUI Button component
 * Button with custom styles
 * @param {function} onClick -- function to be executed on click
 * @param {string} name -- name of the button
 * @param {string} color -- color of the button (optional)
 * @param {boolean} triggerOnEnter -- if true, the button will be triggered on Enter key press; additionally, makes the button sx primary (optional)
 * @param {boolean} disabled -- if true, the button will be disabled (optional)
 * @param {boolean} primary -- if true, the button will be styled as primary (optional)
 * @param {boolean} secondary -- if true, the button will be styled as secondary (optional)
 * @param {string} size -- "small", "medium", or "large" (default: "medium")
 * @returns
 */
function GenericButton({
	onClick,
	name,
	color,
	triggerOnEnter,
	disabled,
	primary,
	secondary,
	size = "medium",
	className,
}) {
	// Size variations
	const sizeStyles = {
		small: {
			padding: "0.5rem 1rem",
			fontSize: "0.875rem",
		},
		medium: {
			padding: "0.75rem 1.5rem",
			fontSize: "1rem",
		},
		large: {
			padding: "1rem 2rem",
			fontSize: "1.125rem",
		},
	};

	// Select base style based on variant
	let baseStyle = buttonSx;
	if (primary || triggerOnEnter) {
		baseStyle = primaryButtonSx;
	} else if (secondary) {
		baseStyle = secondaryButtonSx;
	}

	const updatedButtonSx = {
		...baseStyle,
		...sizeStyles[size],
		...(color
			? {
					color: color,
					borderColor: color,
					"&:hover": {
						backgroundColor: color,
						color: "var(--surface-color)",
					},
			  }
			: {}),
	};

	useEffect(() => {
		if (!triggerOnEnter || disabled) return;

		const handleKeyDown = (e) => {
			if (e.key !== "Enter") return;

			const activeElement = document.activeElement;

			// Allow Enter from password fields and single-line inputs (login forms)
			if (activeElement && activeElement.tagName === "INPUT") {
				const inputType = activeElement.type?.toLowerCase();
				// Trigger for login-related fields and single-line inputs
				if (
					inputType === "password" ||
					inputType === "email" ||
					inputType === "text" ||
					inputType === "username"
				) {
					e.preventDefault();
					e.stopPropagation();
					onClick?.();
					return;
				}
			}

			// Skip multi-line text areas (user might want to add new lines)
			if (activeElement && activeElement.tagName === "TEXTAREA") {
				return;
			}

			// Skip contentEditable elements
			if (activeElement && activeElement.isContentEditable) {
				return;
			}

			// Trigger for any other case (clicking elsewhere, button focused, etc.)
			e.preventDefault();
			e.stopPropagation();
			onClick?.();
		};

		document.addEventListener("keydown", handleKeyDown);
		return () => {
			document.removeEventListener("keydown", handleKeyDown);
		};
	}, [triggerOnEnter, onClick, disabled]);

	return (
		<Button
			onClick={onClick}
			sx={updatedButtonSx}
			disabled={disabled}
			className={className}
			disableRipple
			disableFocusRipple
		>
			{name}
		</Button>
	);
}

export default GenericButton;
