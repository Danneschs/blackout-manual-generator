import React, { useState, useEffect } from "react";
import { Snackbar, Alert, LinearProgress, IconButton, Box, Button, Stack, Typography, Paper } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import "@css/index.css";

/**
 * ToastBar component to show messages at the bottom of the screen
 * @param {*} message -- message to be displayed
 * @param {*} type -- "error" | "success" | "info"
 * @param {*} duration -- duration in milliseconds; default is 3000ms
 * @param {*} onClose -- function to be executed on close
 * @param {*} position -- position of the toast bar -- "top" | "bottom" (default: "bottom")
 * @returns
 */

const ToastBar = ({ message, type = "error", duration = 3000, onClose, position = "bottom" }) => {
	const [progress, setProgress] = useState(100);
	const [open, setOpen] = useState(true);

	useEffect(() => {
		if (duration && duration > 0) {
			const startTime = Date.now();

			const interval = setInterval(() => {
				const elapsed = Date.now() - startTime;
				const newProgress = Math.max(0, 100 - (elapsed / duration) * 100);
				setProgress(newProgress);

				if (newProgress <= 0) {
					clearInterval(interval);
				}
			}, 50); // Update more frequently for smoother animation

			const timer = setTimeout(() => {
				setProgress(0); // Ensure progress is 0 when closing
				// Add small delay to show the bar reaching 0 before closing
				setTimeout(() => {
					setOpen(false);
				}, 100);
			}, duration);

			return () => {
				clearInterval(interval);
				clearTimeout(timer);
			};
		}
	}, [duration]);

	const handleClose = (event, reason) => {
		if (reason === "clickaway") {
			return;
		}
		setOpen(false);
	};

	const handleExited = () => {
		if (onClose) {
			onClose();
		}
	};

	const color =
		type === "error" ? "var(--error-color)" : type === "success" ? "var(--success-color)" : "var(--info-color)";
	const bgColor =
		type === "error"
			? "var(--error-bg-color)"
			: type === "success"
			? "var(--success-bg-color)"
			: "var(--info-bg-color)";
	const barColor =
		type === "error"
			? "var(--error-bar-color)"
			: type === "success"
			? "var(--success-bar-color)"
			: "var(--info-bar-color)";

	return (
		<Snackbar
			open={open}
			onClose={handleClose}
			TransitionProps={{ onExited: handleExited }}
			anchorOrigin={{ vertical: "top", horizontal: "center" }}
			sx={{
				width: { xs: "90%", sm: "70%" },
				top: 24,
				left: "50%",
				transform: "translateX(-50%)",
			}}
		>
			<Box sx={{ width: "100%" }}>
				<Alert
					severity={type}
					sx={{
						width: "100%",
						borderRadius: 0,
						color: color,
						backgroundColor: bgColor,
						"& .MuiAlert-icon": {
							color: barColor,
						},
						"& .MuiAlert-message": {
							width: "100%",
						},
					}}
					action={
						<IconButton
							size="small"
							aria-label="close"
							color="inherit"
							onClick={handleClose}
							sx={{
								color: "var(--text-primary)",
								"&:hover": {
									backgroundColor: "transparent",
								},
								"&:focus": {
									outline: `2px solid ${barColor}`,
								},
							}}
						>
							<CloseIcon fontSize="small" />
						</IconButton>
					}
				>
					{message}
				</Alert>
				{duration && duration > 0 && (
					<LinearProgress
						variant="determinate"
						value={progress}
						sx={{
							height: 3,
							backgroundColor: "transparent",
							"& .MuiLinearProgress-bar": {
								backgroundColor:
									type === "error"
										? "var(--error-bar-color)"
										: type === "success"
										? "var(--success-bar-color)"
										: "var(--info-bar-color)",
							},
						}}
					/>
				)}
			</Box>
		</Snackbar>
	);
};

export default ToastBar;
