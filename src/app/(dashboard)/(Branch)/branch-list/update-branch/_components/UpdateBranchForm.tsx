"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import TextInputs from "@/app/utils/form-inputs/TextInputs";
import {
  Box,
  Button,
  Card,
  CardContent,
  Grid,
  Typography,
} from "@mui/material";
import { FormProvider, useForm } from "react-hook-form";

const demoData = {
  title: "New Branch",
  location: "New Location",
};
const UpdateBranchForm = () => {
  const method = useForm({
    defaultValues: demoData,
  });

  const onSubmit = (e: any) => {
    console.log(e);
  };
  return (
    <Card sx={{ p: 1 }}>
      <CardContent>
        <Typography
          variant="h5"
          sx={{ textAlign: "center", padding: "1rem" }}
          gutterBottom
          color="primary"
        >
          Update branch information
        </Typography>
        <FormProvider {...method}>
          <Box component="form" onSubmit={method.handleSubmit(onSubmit)}>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <TextInputs
                  name="title"
                  label="Title"
                  requiredMessage="Title is required"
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
                Save
              </Button>
            </Box>
          </Box>
        </FormProvider>
      </CardContent>
    </Card>
  );
};

export default UpdateBranchForm;
