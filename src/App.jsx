import { Box, Button, Dialog, Typography } from "@mui/material";
import { Country, State } from "country-state-city";
import { useEffect, useState } from "react";
import {
  SelectWithLabelPlaceHolder,
  SimpleTextField,
} from "./Components/SimpleFields";
import { CancelIcon } from "./SvgIcons";
// import { SimpleTextField } from "./SimpleFields";

export default function App() {
  const [open, setOpen] = useState(false);
  const handleOpen = () => {
    setOpen(!open);
  };

  const initialValue = {
    searchOnline: "",
    addressType: "",
    label: "",
    streetNumber: "",
    street1: "",
    suburb: "",
    city: "",
    country: "",
    state: "",
    postCode: "",
    attentionTo: "",
  };
  const [newBilling, setNewBilling] = useState(initialValue);
  const [addressTypes, setAddressTypes] = useState([]);
  const [countries, setCountries] = useState();
  const [states, setStates] = useState([]);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    e.preventDefault();
    const { name, value } = e.target;
    setNewBilling((prev) => ({
      ...prev,
      [name]: value,
    }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  useEffect(() => {
    const CountryList = Country.getAllCountries();
    setCountries(CountryList);
  });
  useEffect(() => {
    if (newBilling.country) {
      const statesList = State.getStatesOfCountry(newBilling.country);
      // console.log(statesList);
      setStates(statesList);
      // console.log(newBilling);
    }
    //  else {

    //   // console.log(newBilling.country);
    // }
  }, [newBilling.country]);

  useEffect(() => {
    const types = [
      { name: "Home", value: "home" },
      { name: "Office", value: "office" },
    ];
    setAddressTypes(types);
  }, []);

  const handleSave = (e) => {
    e.preventDefault();
    const newErrors = {};
    Object.entries(newBilling).forEach(([key, value]) => {
      if (!value) newErrors[key] = "This field is required";
    });
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;
    console.log(newBilling);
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
        {/* {console.log(Country.getAllCountries())} */}
        <Button
          onClick={handleOpen}
          sx={{ fontWeight: 500, fontSize: "20px", fontFamily: "Nunito" }}
        >
          Open Address
        </Button>
      </Box>
      <Dialog
        fullWidth
        open={open}
        onClose={handleOpen}
        PaperProps={{
          sx: {
            maxWidth: "808px",
            width: "100%",
            margin: "24px",
            borderRadius: "12px",
          },
        }}
      >
        <Box
          sx={{
            m: "24px",
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            maxHeight: "764px",
            overflow: "hidden",
          }}
          component={"form"}
          onSubmit={handleSave}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <Typography
              sx={{
                fontWeight: "700",
                color: "#111827",
                fontSize: "20px",
                fontFamily: "Nunito",
              }}
            >
              Add New Billing
            </Typography>
            <Button
              onClick={handleOpen}
              sx={{ color: "#4B5563", "&:hover": { color: "red" } }}
            >
              <CancelIcon />
            </Button>
          </Box>
          <Box
            sx={{
              display: "flex",
              maxHeight: "540px",
              flexDirection: "column",
              gap: "16px",
              overflowY: "scroll",
            }}
          >
            <Box>
              <SimpleTextField
                label={"Search Online"}
                onChange={handleChange}
                name={"searchOnline"}
                value={newBilling.searchOnline}
                error={!!errors.searchOnline}
                helperText={errors.searchOnline}
              />
            </Box>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  sm: "1fr 1fr",
                  xs: "1fr",
                },
                gap: "16px 24px",
              }}
            >
              <SelectWithLabelPlaceHolder
                label={"Address Type"}
                name={"addressType"}
                value={newBilling.addressType}
                onChange={handleChange}
                list={addressTypes}
                error={!!errors.addressType}
                helperText={errors.addressType}
              />
              <SimpleTextField
                label={"Label"}
                name={"label"}
                value={newBilling.label}
                onChange={handleChange}
                error={!!errors.label}
                helperText={errors.label}
              />
              <SimpleTextField
                label={"Street number"}
                name={"streetNumber"}
                value={newBilling.streetNumber}
                onChange={handleChange}
                error={!!errors.streetNumber}
                helperText={errors.streetNumber}
              />
              <SimpleTextField
                label={"Street 1"}
                name={"street1"}
                value={newBilling.street1}
                onChange={handleChange}
                error={!!errors.street1}
                helperText={errors.street1}
              />
              <SimpleTextField
                label={"Suburb"}
                name={"suburb"}
                value={newBilling.suburb}
                onChange={handleChange}
                error={!!errors.suburb}
                helperText={errors.suburb}
              />
              <SimpleTextField
                label={"City"}
                name={"city"}
                value={newBilling.city}
                onChange={handleChange}
                error={!!errors.city}
                helperText={errors.city}
              />
            </Box>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  md: "1fr 1fr 1fr",
                  sm: "1fr 1fr",
                  xs: "1fr",
                },
                gap: "16px 24px",
              }}
            >
              <SelectWithLabelPlaceHolder
                label={"Country"}
                name={"country"}
                value={newBilling.country}
                onChange={handleChange}
                list={countries}
                error={!!errors.country}
                helperText={errors.country}
              />
              <SelectWithLabelPlaceHolder
                label={"State"}
                name={"state"}
                value={newBilling.state}
                onChange={handleChange}
                list={states}
                error={!!errors.state}
                helperText={errors.state}
              />
              <SimpleTextField
                label={"Post Code"}
                name={"postCode"}
                value={newBilling.postCode}
                onChange={handleChange}
                error={!!errors.postCode}
                helperText={errors.postCode}
              />
            </Box>
            <Box sx={{ width: { lg: "368px" } }}>
              <SimpleTextField
                label={"Attention To"}
                name={"attentionTo"}
                value={newBilling.attentionTo}
                onChange={handleChange}
                error={!!errors.attentionTo}
                helperText={errors.attentionTo}
              />
            </Box>
          </Box>

          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              gap: "16px",
              // position: "fixed",
            }}
          >
            <Button
              color="error"
              variant="outlined"
              onClick={() => {
                setNewBilling(initialValue);
                setErrors({});
              }}
              sx={{ textTransform: "none" }}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              type="submit"
              sx={{ textTransform: "none" }}
            >
              Save
            </Button>
          </Box>
        </Box>
      </Dialog>
    </div>
  );
}
