import { Box, Button } from "@mui/material";

/**
 * Button from MUI with custom styles, made for columns
 * @param {*} onClick -- function to be executed on click
 * @param {*} buttonContent -- content of the button (icon or text)
 * @returns
 */
function GenericColumnButton({ onClick, buttonContent }) {
	return (
		<Box display="flex" justifyContent="center" alignItems="center" width="100%" height="100%">
			<Button onClick={onClick}>{buttonContent}</Button>
		</Box>
	);
}

export default GenericColumnButton;
