"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import SelectInput from "@/app/utils/form-inputs/SelectInput";
import TextEditors from "@/app/utils/form-inputs/TextEditors";
import TextInputs from "@/app/utils/form-inputs/TextInputs";
import { Box, Button, Card, Grid, Typography } from "@mui/material";
import { FormProvider, useForm } from "react-hook-form";

const AddNewRecruiting = () => {
  const methods = useForm({
    defaultValues: {
      title: "",
      area: "",
    },
  });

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
        Add new recruiting position
      </Typography>
      <FormProvider {...methods}>
        <Box component={"form"} onSubmit={methods.handleSubmit(onSubmit)}>
          <Grid container spacing={2}>
            <Grid item xs={12} md={12}>
              <TextInputs
                label={"Title"}
                name={"title"}
                requiredMessage="Title is required"
              />
            </Grid>
            <Grid item xs={12} md={12}>
              <TextInputs
                label={"Area"}
                name={"area"}
                requiredMessage="Area is required"
              />
            </Grid>
            <Grid item xs={12} md={12}>
              <SelectInput
                label="Department"
                name="department"
                values={["Medicine", "Cardiology"]}
                requiredMessage="Department is required"
              />
            </Grid>
            <Grid item xs={12} md={12}>
              <TextEditors
                name="description"
                label="Description"
                placeholder="Recruiting criteria"
                requiredMessage="Description is required"
              />
            </Grid>
          </Grid>
          <Box sx={{ textAlign: "end", paddingTop: "1rem" }}>
            <Button variant="contained" type="submit">
              Submit
            </Button>
          </Box>
        </Box>
      </FormProvider>
    </Card>
  );
};

export default AddNewRecruiting;
