import {
  Box,
  Button,
  Dialog,
  Typography,
  useScrollTrigger,
  TextField,
  FormLabel,
  InputLabel,
} from "@mui/material";
import React from "react";
import { useState } from "react";
import { SimpleTextField } from "./Components/SimpleFields";
// import { SimpleTextField } from "./SimpleFields";

export default function App() {
  const [open, setOpen] = useState(false);
  const handleOpen = () => {
    setOpen(!open);
  };
  return (
    <div>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
        }}
      >
        <Button onClick={handleOpen}>Open Address</Button>
      </Box>
      <Dialog fullWidth={true} open={open} onClose={handleOpen}>
        <Box sx={{ maxWidth: "808px", m: "24px", display:"flex", flexDirection:'column', gap:'16px' }}>
          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <Typography>Add New Billing</Typography>
            <Button onClick={handleOpen}>X</Button>
          </Box>
          <Box>
            <SimpleTextField label={"Search Online"} />
          </Box>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
              gap: "16px 24px",
            }}
          >
            <SimpleTextField label={"Address Type"} />
            <SimpleTextField label={"Label"} />
            <SimpleTextField label={"Street number"} />
            <SimpleTextField label={"Street 1"} />
            <SimpleTextField label={"Suburb"} />
            <SimpleTextField label={"City"} />
          </Box>
          <Box></Box>
          <Box></Box>
          <Box></Box>
        </Box>
      </Dialog>
    </div>
  );
}
