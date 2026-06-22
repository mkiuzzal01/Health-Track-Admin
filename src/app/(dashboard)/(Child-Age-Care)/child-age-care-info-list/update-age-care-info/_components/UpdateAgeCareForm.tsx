"use client";
import TextEditors from "@/app/utils/form-inputs/TextEditors";
import { Box, Button, Card, Grid, Typography } from "@mui/material";
import React from "react";
import { FormProvider, useForm } from "react-hook-form";

type DataType = {
  newInfo: string;
};

const demoData = {
  newInfo: "New child age care information goes here",
};

const UpdateAgeCareForm = () => {
  const methods = useForm({
    defaultValues: demoData,
  });

  const onSubmit = (data: DataType) => {
    console.log(data);
  };
  return (
    <Card sx={{ padding: "1rem" }}>
      <Typography
        variant="h5"
        sx={{ textAlign: "center" }}
        gutterBottom
        color="primary"
      >
        Add a new child age care information
      </Typography>
      <FormProvider {...methods}>
        <Box component={"form"} onSubmit={methods.handleSubmit(onSubmit)}>
          <Grid container spacing={2}>
            <Grid item sm={12} md={12}>
              <TextEditors name="newInfo" placeholder="Add new information" />
            </Grid>
          </Grid>
        </Box>
        <Box sx={{ display: "flex", justifyContent: "start" }}>
          <Button type="submit" variant="contained" color="primary">
            Add Information
          </Button>
        </Box>
      </FormProvider>
    </Card>
  );
};

export default UpdateAgeCareForm;
