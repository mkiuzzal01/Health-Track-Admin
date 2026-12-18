"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import MultiSelector from "@/app/utils/form-inputs/MultiSelector";
import SelectInput from "@/app/utils/form-inputs/SelectInput";
import TextEditors from "@/app/utils/form-inputs/TextEditors";
import TextInputs from "@/app/utils/form-inputs/TextInputs";
import ReusableForm from "@/app/utils/form/ReusableForm";
import { Box, Button, Card, Grid, Typography } from "@mui/material";

const demoData = {
  bloodType: "A+",
  available_units: 500,
  total_donors: 1000,
  donation_info: "Blood donation is available on weekdays from 9 am to 5 pm.",
  branch_name: [{ title: "Branch 1" }],
};
const UpdateBloodInfo = () => {
  const onSubmit = (data: any) => {
    console.log(data);
  };

  return (
    <Card sx={{ padding: "2rem" }}>
      <Typography
        variant="h5"
        sx={{ textAlign: "center" }}
        gutterBottom
        color="primary"
      >
        Blood Update Information
      </Typography>

      <ReusableForm onSubmit={onSubmit} defaultValues={demoData}>
        <Grid container spacing={2}>
          <Grid item xs={12} md={6}>
            <SelectInput
              label="Select Blood Type"
              name="bloodType"
              values={["A+", "A-", "AB+", "AB-", "O+", "O-", "B+", "B-"]}
              requiredMessage="Blood type is required"
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <MultiSelector
              label="Branch Name"
              name="branch_name"
              options={[
                { title: "Central Branch" },
                { title: "North Branch" },
                { title: "South Branch" },
                { title: "East Branch" },
                { title: "West Branch" },
              ]}
              requiredMessage="Please select a branch"
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextInputs
              name="available_units"
              label="Available Units"
              type="number"
              requiredMessage="This field is required"
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextInputs
              name="total_donors"
              label="Number of Donors"
              type="number"
              requiredMessage="This field is required"
            />
          </Grid>
          <Grid item xs={12}>
            <TextEditors
              name="donation_info"
              placeholder="Blood Donation Criteria"
              requiredMessage="Please provide donation info"
            />
          </Grid>
        </Grid>

        <Box sx={{ textAlign: "left", paddingTop: "1rem" }}>
          <Button variant="contained" type="submit">
            Submit
          </Button>
        </Box>
      </ReusableForm>
    </Card>
  );
};

export default UpdateBloodInfo;
