/* eslint-disable @typescript-eslint/no-explicit-any */
import { Box, Button, Card } from "@mui/material";
import React from "react";
import TextInput from "../utils/form-inputs/TextInputs";
import ReusableForm from "../utils/form/ReusableForm";

const CreateFolder = () => {
  const onSubmit = (e: any) => {
    console.log("Form submitted", e);
  };
  return (
    <Card sx={{ boxShadow: "none" }}>
      <ReusableForm onSubmit={onSubmit}>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "start",
            gap: "1rem",
          }}
        >
          <TextInput
            name="folder_name"
            label="New folder name"
            requiredMessage="Folder name is required"
          />
          <Button type="submit" variant="contained" color="primary">
            Create
          </Button>
        </Box>
      </ReusableForm>
    </Card>
  );
};

export default CreateFolder;
