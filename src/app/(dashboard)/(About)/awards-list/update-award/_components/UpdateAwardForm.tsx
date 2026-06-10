"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import TextInputs from "@/app/utils/form-inputs/TextInputs";
import ReusableForm from "@/app/utils/form/ReusableForm";
import {
  Box,
  Button,
  Card,
  CardContent,
  Grid,
  Typography,
} from "@mui/material";

const demoData = {
  title: "Award 1",
  sub_title: "Sub-title 1",
};
const UpdateAwardForm = () => {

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
          Update new achieved award
        </Typography>
        <ReusableForm onSubmit={onSubmit} defaultValues={demoData}>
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
                name="sub_title"
                label="Sub Title"
                requiredMessage="Sub-title is required"
              />
            </Grid>
          </Grid>

          <Box mt={3}>
            <Button type="submit" variant="contained" color="primary">
              Save
            </Button>
          </Box>
        </ReusableForm>
      </CardContent>
    </Card>
  );
};

export default UpdateAwardForm;
