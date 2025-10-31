import { InputLabel, TextField,Box } from "@mui/material"

export const SimpleTextField = ({label})=>{
    return (
        <>
        <Box>
              <InputLabel>{label}</InputLabel>
              <TextField
                id=""
                // label="a"
                // value="i"
                // onChange={}
                placeholder={`Enetr your ${label}`}
              />
        </Box>
        </>
    )
}