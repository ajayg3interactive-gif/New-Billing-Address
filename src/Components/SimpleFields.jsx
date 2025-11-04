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
import { SelectDownArrow } from "../SvgIcons";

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
        sx={{
          fontWeight: 500,
          fontSize: "16px",
          mb: 0.5,
          color: "#111827",
          fontFamily: "Nunito",
        }}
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
        sx={{
          fontFamily: "Nunito",
          // p:'13px 16px',
          "& .MuiInputBase-input::placeholder": {
            color: "#4B5563",
            fontWeight: "400px",
            fontSize: "16px",
            fontFamily: "Nunito",
          },
          "& .MuiInputBase-input": {
            p: "13px 16px",
          },
          "& fieldSet":{
            borderRadius:"8px",
          },
          "& .MuiFormHelperText-root":{
            fontFamily:'Nunito'
          }
        }}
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
    <Box sx={{position:'relative'}}>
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
          sx={{
            minWidth: "237px",
            fontFamily: "Nunito",
            "& .MuiSelect-select": {
              padding: "13px 14px",
            },
            "& fieldSet":{
              borderRadius:'8px'
            }
           
          }}
          onChange={onChange}
          displayEmpty
          IconComponent={SelectDownArrow}
          renderValue={(selected) =>
            selected ? (
              selectedOption.name
            ) : (
              <em
                style={{
                  fontWeight: "400px",
                  color: "#4B5563",
                  fontFamily: "Nunito",
                  fontStyle: "Regular",
                  fontSize:'16px'
                }}
              >
                Select {label}
              </em>
            )
          }
        >
          <MenuItem value="">
            <em>None</em>
          </MenuItem>
          {list.map((opt, index) => (
            <MenuItem
              key={index}
              value={label === "Address Type" ? opt.name : opt.isoCode}
              sx={{ fontFamily: "Nunito" }}
            >
              {opt.name}
            </MenuItem>
          ))}
        </Select>
        {error && <FormHelperText style={{fontFamily:"Nunito"}}>{helperText}</FormHelperText>}
      </FormControl>
    </Box>
  );
};
