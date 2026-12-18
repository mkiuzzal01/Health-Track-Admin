"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from "react";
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
import ModalClose from "@mui/joy/ModalClose";
import TextInputs from "@/app/utils/form-inputs/TextInputs";
import MultiSelector from "@/app/utils/form-inputs/MultiSelector";
import TextEditors from "@/app/utils/form-inputs/TextEditors";
import ReusableForm from "@/app/utils/form/ReusableForm";
import ImageGallery from "@/app/(dashboard)/(Gallery)/all-images/_components/ImageGallery";
import demonImage from "@public/assets/photo.png";
import Image from "next/image";

const UpdateDepartmentForm = () => {
  const [open, setOpen] = useState(false);
  const [image, setImage] = useState("");
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));

  const onSubmit = async (data: any) => {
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
          Update departmental information
        </Typography>

        <ReusableForm onSubmit={onSubmit}>
          <Box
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

          {/* Form Fields */}
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <TextInputs
                name="department_name"
                label="Department Name"
                requiredMessage="Department Name is required"
                type="text"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextInputs
                name="department_head"
                label="Head of Department"
                requiredMessage="Head of Department is required"
                type="text"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextInputs
                name="department_email"
                label="Email of Department"
                requiredMessage="Email is required"
                type="email"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextInputs
                name="department_contact_number"
                label="Contact Number"
                requiredMessage="Contact Number is required"
                type="phone"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextInputs
                name="department_location"
                label="Location"
                requiredMessage="Location is required"
                type="text"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <MultiSelector
                name="branch_name"
                label="Branch Name"
                options={[
                  { title: "Branch 1" },
                  { title: "Branch 2" },
                  { title: "Branch 3" },
                ]}
                requiredMessage="Branch Name is required"
              />
            </Grid>
            <Grid item xs={12} md={12}>
              <TextInputs
                name="about"
                label="About this Department"
                requiredMessage="About this Department is required"
                type="text"
                multiline
                rows={4}
              />
            </Grid>
            <Grid item xs={12}>
              <TextEditors
                name="services"
                placeholder="Services, Facilities, Operating Hours"
                label="Services, Facilities, Operating Hours"
                requiredMessage="Services and Facilities information is required"
              />
            </Grid>
          </Grid>

          {/* Submit Button */}
          <Box sx={{ my: 3 }}>
            <Button type="submit" variant="contained" color="primary">
              Submit
            </Button>
          </Box>
        </ReusableForm>
      </Box>
    </Card>
  );
};

export default UpdateDepartmentForm;
