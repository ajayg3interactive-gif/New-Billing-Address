import {
  Box,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  FormHelperText,
} from "@mui/material";
import "../index.css";

export const SimpleTextField = ({
  label,
  name,
  value,
  onChange,
  error,
  helperText,
}) => {
  return (
    <Box>
      <InputLabel
        sx={{ fontWeight: 500, fontSize: "16px", mb: 0.5, color: "#111827" }}
      >
        {label}
      </InputLabel>
      <TextField
        fullWidth
        name={name}
        value={value || ""}
        onChange={onChange}
        placeholder={`Enter your ${label}`}
        error={error}
        helperText={helperText}
      />
    </Box>
  );
};

export const SelectWithLabelPlaceHolder = ({
  label,
  value,
  name,
  onChange,
  list,
  error,
  helperText,
}) => {
  const selectedOption = list.find(
    (opt) => opt.isoCode === value || opt.name === value
  );

  return (
    <Box>
      <InputLabel
        sx={{ fontWeight: 500, fontSize: "16px", mb: 0.5, color: "#111827" }}
      >
        {label}
      </InputLabel>
      <FormControl fullWidth error={error}>
        <Select
          id={`${name}-select`}
          name={name}
          value={value || ""}
          sx={{ minWidth: "237px" }}
          onChange={onChange}
          displayEmpty
          renderValue={(selected) =>
            selected ? selectedOption.name : <em>Select {label}</em>
          }
        >
          <MenuItem value="">
            <em>None</em>
          </MenuItem>
          {list.map((opt, index) => (
            <MenuItem
              key={index}
              value={label === "Address Type" ? opt.name : opt.isoCode}
            >
              {opt.name}
            </MenuItem>
          ))}
        </Select>
        {error && <FormHelperText>{helperText}</FormHelperText>}
      </FormControl>
    </Box>
  );
};
