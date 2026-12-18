"use client";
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
import { ModalClose } from "@mui/joy";
import MultiSelector from "@/app/utils/form-inputs/MultiSelector";
import SelectInput from "@/app/utils/form-inputs/SelectInput";
import TextEditors from "@/app/utils/form-inputs/TextEditors";
import TextInputs from "@/app/utils/form-inputs/TextInputs";
import ReusableForm from "@/app/utils/form/ReusableForm";
import ImageGallery from "@/app/(dashboard)/(Gallery)/all-images/_components/ImageGallery";
import Image from "next/image";
import demonImage from "@public/assets/photo.png";

const CreateProfileForm = () => {
  const [image, setImage] = useState("");
  const [open, setOpen] = useState(false);
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));

  const onSubmit = (data: FormData) => {
    console.log("Submitted Data:", ...image, data);
  };

  return (
    <Card sx={{ p: 3 }}>
      <Typography
        variant="h5"
        sx={{ textAlign: "center" }}
        gutterBottom
        color="primary"
      >
        Create Doctor Profile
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
            "& .MuiDrawer-paper": {
              width: isSmallScreen ? "90vw" : "50vw",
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
            <DialogTitle>Create Profile</DialogTitle>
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
          <Grid item xs={12} sm={6}>
            <TextInputs
              name="name"
              label="Name"
              type="text"
              requiredMessage="Name is required"
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextInputs
              name="email"
              label="Email"
              type="email"
              requiredMessage="Email is required"
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextInputs
              name="phone"
              label="Phone"
              type="tel"
              requiredMessage="Phone is required"
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextInputs
              name="address"
              label="Address"
              type="text"
              requiredMessage="Address is required"
            />
          </Grid>
          <Grid item xs={12} sm={4}>
            <MultiSelector
              label="Branch Name"
              name="branch_name"
              options={[
                { title: "Branch 1" },
                { title: "Branch 2" },
                { title: "Branch 3" },
              ]}
              requiredMessage="Branch Name is required"
            />
          </Grid>
          <Grid item xs={12} sm={4}>
            <SelectInput
              label="Select Specialty"
              name="specialty"
              values={["Medicine", "Orthopedics", "Cardiology", "Neurology"]}
              requiredMessage="Specialty is required"
            />
          </Grid>
          <Grid item xs={12} sm={4}>
            <TextInputs
              name="availability"
              label="Availability"
              type="datetime-local"
              requiredMessage="Availability is required"
            />
          </Grid>
          <Grid item xs={12}>
            <TextInputs
              name="about"
              label="About"
              type="text"
              multiline
              rows={4}
              requiredMessage="About is required"
            />
          </Grid>
          <Grid item xs={12}>
            <TextEditors
              name="education_and_awards"
              placeholder="Education and Award"
              requiredMessage="Education and Awards are required"
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextInputs
              name="password"
              label="Create Password"
              type="password"
              requiredMessage="Password is required"
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextInputs
              name="confirmPassword"
              label="Confirm Password"
              type="password"
              requiredMessage="Confirm Password is required"
            />
          </Grid>
        </Grid>
        <Box textAlign="end" sx={{ paddingTop: "1rem" }}>
          <Button type="submit" variant="contained" color="primary">
            Submit
          </Button>
        </Box>
      </ReusableForm>
    </Card>
  );
};

export default CreateProfileForm;
