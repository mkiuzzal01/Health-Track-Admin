"use client";
import React from "react";
import TextInputs from "@/app/utils/form-inputs/TextInputs";
import { Box, Button, Card, Grid, Typography } from "@mui/material";
import ReusableForm from "@/app/utils/form/ReusableForm";

type CategoryFormData = {
  category: string;
  sub_category: string;
};

const demoData = {
  category: "Category Name",
  sub_category: "Sub Category",
};

const UpdateCategoryForm = () => {
  const onSubmit = (data: CategoryFormData) => {
    console.log(data);
  };

  return (
    <Card sx={{ p: 3 }}>
      <Typography
        variant="h5"
        sx={{ textAlign: "center" }}
        gutterBottom
        color="primary"
      >
        Update category
      </Typography>
      <ReusableForm onSubmit={onSubmit} defaultValues={demoData}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TextInputs
              name="category"
              label="Category Name"
              requiredMessage="Category is required"
            />
          </Grid>
          <Grid item xs={12}>
            <TextInputs
              name="sub_category"
              label="Sub Category"
              requiredMessage="Sub category is required"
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

export default UpdateCategoryForm;
