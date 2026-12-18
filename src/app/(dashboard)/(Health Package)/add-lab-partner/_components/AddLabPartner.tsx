"use client";
import React from "react";
import TextInputs from "@/app/utils/form-inputs/TextInputs";
import { Box, Button, Card, Grid, Typography } from "@mui/material";
import ReusableForm from "@/app/utils/form/ReusableForm";

type CategoryFormData = {
  lab_name: string;
  location: string;
};

const AddLabPartner = () => {
  const onSubmit = (data: CategoryFormData) => {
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
        Add partner
      </Typography>
      <ReusableForm onSubmit={onSubmit}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TextInputs
              name="lab_name"
              label="Lab Name"
              requiredMessage="Lab name is required"
            />
          </Grid>
          <Grid item xs={12}>
            <TextInputs
              name="location"
              label="Location"
              requiredMessage="Location is required"
            />
          </Grid>
        </Grid>
        <Box mt={3}>
          <Button type="submit" variant="contained" color="primary">
            Create
          </Button>
        </Box>
      </ReusableForm>
    </Card>
  );
};

export default AddLabPartner;
