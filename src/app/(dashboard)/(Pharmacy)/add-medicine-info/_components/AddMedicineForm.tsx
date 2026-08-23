"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import MultiSelector from "@/app/utils/form-inputs/MultiSelector";
import TextEditors from "@/app/utils/form-inputs/TextEditors";
import TextInputs from "@/app/utils/form-inputs/TextInputs";
import ReusableForm from "@/app/utils/form/ReusableForm";
import { ModalClose } from "@mui/joy";
import {
  Box,
  Button,
  Card,
  DialogTitle,
  Drawer,
  Grid,
  IconButton,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import React, { useState } from "react";
import demonImage from "@public/assets/photo.png";
import Image from "next/image";
import ImageGallery from "@/app/(dashboard)/(Gallery)/all-images/_components/ImageGallery";

type DataType = {
  medicine_name: string;
  medicine_head: string;
  department_contact_number: string;
  description: string;
  image: string;
  branch: any[];
};

const AddMedicineForm = () => {
  const [image, setImage] = useState("");
  const [open, setOpen] = useState(false);
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));

  const onSubmit = async (data: DataType) => {
    console.log(...image, data);
  };

  return (
    <Card sx={{ padding: "2rem" }}>
      <Box>
        <Typography
          variant="h5"
          sx={{ textAlign: "center" }}
          gutterBottom
          color="primary"
        >
          Add a new medicine information
        </Typography>
        <ReusableForm onSubmit={onSubmit}>
          <Box
            onClick={() => setOpen(true)}
            sx={{
              display: "flex",
              justifyContent: "center",
              mb: 3,
            }}
          >
            <IconButton onClick={() => setOpen(true)}>
              <Image
                alt="demo_image"
                src={demonImage}
                className="rounded-full"
                width={100}
                height={100}
              />
            </IconButton>
          </Box>

          {/* Drawer for Uploading Image */}
          <Drawer
            anchor="right"
            open={open}
            onClose={() => setOpen(false)}
            sx={{
              width: isSmallScreen ? 400 : 800,
              "& .MuiDrawer-paper": {
                width: isSmallScreen ? 400 : 800,
                padding: 2,
              },
            }}
          >
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <DialogTitle>Select Images</DialogTitle>
              <ModalClose onClick={() => setOpen(false)} />
            </Box>
            <Box sx={{ p: 2 }}>
              <ImageGallery onClick={setImage} />
              <Button
                variant="contained"
                color="primary"
                sx={{ marginTop: "1rem", width: "100%" }}
              >
                Submit
              </Button>
            </Box>
          </Drawer>

          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <TextInputs
                name="medicine_name"
                label="Medicine Name"
                type="text"
                requiredMessage="Medicine name is required"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextInputs
                name="expired_date"
                label="Expired Date"
                type="date"
                requiredMessage="Expired date is required"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextInputs
                name="pharmacist_email"
                label="Email of Pharmacist"
                type="email"
                requiredMessage="Email is required"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextInputs
                name="pharmacist_contact"
                label="Contact Number"
                type="phone"
                requiredMessage="Contact number is required"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <MultiSelector
                label="Branch Name"
                name="branch"
                options={[
                  { title: "Branch 1" },
                  { title: "Branch 2" },
                  { title: "Branch 3" },
                ]}
                requiredMessage="Branch is required"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextInputs
                name="department_location"
                label="Location"
                type="text"
                requiredMessage="Location is required"
              />
            </Grid>
            <Grid item xs={12} md={12}>
              <TextInputs
                name="about"
                label="About this Medicine"
                type="text"
                multiline
                rows={4}
                requiredMessage="About field is required"
              />
            </Grid>
            <Grid item xs={12}>
              <TextEditors
                name="Services&Certifications&Operating_Hours"
                placeholder="Services, Facilities, Operating Hours"
                label="Services, Facilities, Operating Hours"
                requiredMessage="Please provide services, certifications, and operating hours"
              />
            </Grid>
          </Grid>
          <Box sx={{ my: 1 }}>
            <Button variant="contained" color="primary" type="submit">
              Submit
            </Button>
          </Box>
        </ReusableForm>
      </Box>
    </Card>
  );
};

export default AddMedicineForm;
