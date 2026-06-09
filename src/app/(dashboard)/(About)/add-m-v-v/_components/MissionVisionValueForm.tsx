"use client";
import React from "react";
import { useForm } from "react-hook-form";
import {
  Box,
  Button,
  Card,
  CardContent,
  Grid,
  Typography,
} from "@mui/material";
import TextInput from "@/app/utils/form-inputs/TextInputs";
import ReusableForm from "@/app/utils/form/ReusableForm";

interface FormValues {
  mission: string;
  vision: string;
  values: string;
}

const MissionVisionValueForm = () => {
  const methods = useForm<FormValues>({
    defaultValues: {
      mission: "",
      vision: "",
      values: "",
    },
  });

  const onSubmit = async (data: FormValues) => {
    try {
      console.log("Form data:", data);
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  return (
    <Card sx={{ p: 1 }}>
      <CardContent>
        <Typography
          variant="h5"
          sx={{ textAlign: "center" }}
          gutterBottom
          color="primary"
        >
          Mission, Vision & Values
        </Typography>

        <ReusableForm onSubmit={onSubmit}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextInput
                requiredMessage="Mission is required"
                name="mission"
                label="Mission"
                type="text"
                multiline
                rows={4}
              />
            </Grid>
            <Grid item xs={12}>
              <TextInput
                requiredMessage="Vision is required"
                name="vision"
                label="Vision"
                type="text"
                multiline
                rows={4}
              />
            </Grid>
            <Grid item xs={12}>
              <TextInput
                requiredMessage="Values is require"
                name="values"
                label="values"
                type="text"
                multiline
                rows={4}
              />
            </Grid>

            <Grid item xs={12}>
              <Box
                sx={{ display: "flex", gap: 2, justifyContent: "flex-start" }}
              >
                <Button
                  type="submit"
                  variant="contained"
                  disabled={methods.formState.isSubmitting}
                >
                  Submit
                </Button>
              </Box>
            </Grid>
          </Grid>
        </ReusableForm>
      </CardContent>
    </Card>
  );
};

export default MissionVisionValueForm;
