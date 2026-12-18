/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import MultiSelector from "@/app/utils/form-inputs/MultiSelector";
import SelectInput from "@/app/utils/form-inputs/SelectInput";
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

const UpdateHealthPackageForm = () => {
  const [selectedImages, setSelectedImages] = useState("");
  const [open, setOpen] = useState(false);
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));

  const onSubmit = (data: any) => {
    console.log(...selectedImages, data);
  };

  return (
    <Card sx={{ padding: "2rem" }}>
      <Typography variant="h5" textAlign="center" gutterBottom color="primary">
        Update health package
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
            <ImageGallery onClick={setSelectedImages} />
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
          <Grid item xs={12} md={3}>
            <TextInputs
              name="package_name"
              label="Package Name"
              requiredMessage="Package name is required"
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <TextInputs
              name="package_price"
              label="Package Price"
              requiredMessage="Package price is required"
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <TextInputs
              name="discount"
              label="Package Discount"
              type="number"
              requiredMessage="Discount is required"
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <MultiSelector
              name="included_tests"
              label="Included Tests"
              options={[
                { title: "Blood Test" },
                { title: "Urine Test" },
                { title: "X-ray" },
                { title: "MRI" },
              ]}
              requiredMessage="Included test is required"
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <SelectInput
              name="category"
              label="Category"
              values={["Life Style", "Organ"]}
              requiredMessage="Category is required"
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <SelectInput
              name="sub_category"
              label="Sub Category"
              values={["Life Style", "Organ"]}
              requiredMessage="Sub-category is required"
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <MultiSelector
              label="Sample Type"
              name="sampleType"
              options={[
                { title: "Blood" },
                { title: "Urine" },
                { title: "Lerva" },
              ]}
              freeSolo
              requiredMessage="Sample type is required"
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <MultiSelector
              name="lab_partner"
              label="Lab Partner"
              options={[
                { title: "Dr Lal Pathlabs" },
                { title: "Popular Diagnostic Centre Ltd" },
                { title: "Praava Health" },
                { title: "Thyrocare Bangladesh Ltd" },
              ]}
              requiredMessage="Please select at least one lab partner"
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <TextInputs
              name="duration"
              label="Duration"
              type="text"
              requiredMessage="Duration is required"
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <SelectInput
              name="gender"
              label="Gender"
              values={["Male", "Female", "Shemale"]}
              requiredMessage="Please select a gender"
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <MultiSelector
              name="age_range"
              label="Age Range"
              options={[
                { title: "Under 20 Years" },
                { title: "20 To 40 Years" },
                { title: "40 To 50 Years" },
                { title: "50 Years To Above" },
              ]}
              freeSolo
              multiple={false}
              requiredMessage="Please select an age range"
            />
          </Grid>
          <Grid item xs={12}>
            <TextInputs
              name="short_description"
              label="Short Description"
              multiline
              rows={2}
              requiredMessage="Short description is required"
            />
          </Grid>
          <Grid item xs={12}>
            <TextInputs
              name="description"
              label="Description"
              multiline
              rows={4}
              requiredMessage="Description is required"
            />
          </Grid>
          <Grid item xs={12}>
            <TextEditors
              name="additional_info"
              label="Additional Info"
              placeholder="Additional info and benefits"
              requiredMessage="Additional info is required"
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

export default UpdateHealthPackageForm;
