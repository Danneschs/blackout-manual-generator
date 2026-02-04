import { useState } from "react";
import {
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  ListItemText,
} from "@mui/material";
import { FormHelperText, OutlinedInput } from "@mui/material";
import {
  selectSx,
  inputLabelSx,
  selectMenuPropsSx,
  formControlSx,
} from "@atoms/AtomsSx";

/**
 * Wrapper for MUI Select component
 * @param {string} name - The label for the select input.
 * @param {Array<{key: string, value: string}>} selectOptions - Options to display in the select.
 * @param {boolean} readOnly - If true, disables selection.
 * @param {function} onChange - Callback when selection changes.
 * @param {Array<string>} defaultSelection - Default selected values.
 * @param {boolean} error - If true, shows error state.
 * @param {string} helperText - Helper text to display below the select.
 * @returns
 */

function GenericSelect({
  name,
  selectOptions,
  readOnly,
  onChange,
  defaultSelection,
  error,
  helperText,
}) {
  const [selected, setSelected] = useState(
    defaultSelection ? defaultSelection : []
  );
  const handleChange = (event) => {
    const newValue = event.target.value;

    setSelected(typeof newValue === "string" ? newValue.split(",") : newValue);
    onChange(newValue);
  };

  return (
    <FormControl fullWidth error={error} sx={formControlSx}>
      <InputLabel
        sx={{
          ...inputLabelSx,
          // When something is selected, move the label up and scale it down
          ...(selected.length > 0 && {
            transform: "translate(14px, -6px) scale(0.75)",
            backgroundColor: "var(--background-color)",
            px: 0.5,
          }),
        }}
        id="demo-simple-select-label"
      >
        {name}
      </InputLabel>
      <Select
        fullWidth
        MenuProps={selectMenuPropsSx}
        sx={selectSx}
        multiple
        labelId="demo-simple-select-label"
        value={selected}
        label="Možnost"
        onChange={readOnly ? () => {} : handleChange}
        onMouseDown={(e) => (readOnly ? e.preventDefault() : {})}
        renderValue={(selected) =>
          selected
            .filter((key) => selectOptions.find((opt) => opt.key === key))
            .map((key) => selectOptions.find((opt) => opt.key === key)?.value)
            .join(", ")
        }
      >
        {selectOptions.map((option) => (
          <MenuItem key={option.key} value={option.key}>
            <ListItemText primary={option.value} />
          </MenuItem>
        ))}
      </Select>
      {helperText && <FormHelperText>{helperText}</FormHelperText>}
    </FormControl>
  );
}
export default GenericSelect;
