import React from "react";
import {
  TextField,
  Typography,
  Grid,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import useStyles from "./styles";

const Form = () => {
  const classes = useStyles();

  return (
    <Grid container spacing={2}>

      <Grid size={{ xs: 12 }}>
        <Typography alignItems="center" variant="subtitle2" gutterBottom>
          ...
        </Typography>
      </Grid>

      <Grid size={{ xs: 6 }}>
        <FormControl fullWidth>
          <InputLabel>Type</InputLabel>
          <Select>
            <MenuItem value="Income">Income</MenuItem>
            <MenuItem value="Expense">Expense</MenuItem>
          </Select>
        </FormControl>
      </Grid>

      <Grid size={{ xs: 6 }}>
        <FormControl fullWidth>
          <InputLabel>Category</InputLabel>
          <Select>
            <MenuItem value="business">Business</MenuItem>
            <MenuItem value="salary">Salary</MenuItem>
          </Select>
        </FormControl>
      </Grid>

      <Grid size={{ xs: 6 }}>
        <TextField type="number" label="Amount" fullWidth slotProps={{ inputLabel: { shrink: true } }}/>
      </Grid>

      <Grid size={{ xs: 6 }}>
        <TextField type="date" label="Date" fullWidth slotProps={{ inputLabel: { shrink: true } }}/>
      </Grid>

      <Button
        className={classes.button}
        variant="outlined"
        color="primary"
        fullWidth
      >
        Create
      </Button>
      
    </Grid>
  );
};

export default Form;
