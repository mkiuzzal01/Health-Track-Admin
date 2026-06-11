"use client";
import TextEditors from "@/app/utils/form-inputs/TextEditors";
import ModalClose from "@mui/joy/ModalClose";
import {
  Box,
  Button,
  Card,
  CardContent,
  DialogTitle,
  Drawer,
  Grid,
  IconButton,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { useState } from "react";
import TextInputs from "@/app/utils/form-inputs/TextInputs";
import SelectInput from "@/app/utils/form-inputs/SelectInput";
import ReusableForm from "@/app/utils/form/ReusableForm";
import ImageGallery from "@/app/(dashboard)/(Gallery)/all-images/_components/ImageGallery";
import Image from "next/image";
import demonImage from "@public/assets/photo.png";

type DataType = {
  name: string;
  age: string;
  email: string;
  facebook: string;
  phone: string;
  address: string;
  gender: string;
  occupation: string;
  description: string;
};

const CreateProfileForm = () => {
  const [open, setOpen] = useState(false);
  const [image, setImage] = useState("");
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));

  const onSubmit = (data: DataType) => {
    console.log(...image, data);
  };

  return (
    <Card sx={{ p: 3, boxShadow: 3, borderRadius: 2 }}>
      <CardContent>
        <Typography
          variant="h5"
          sx={{ textAlign: "center", padding: "1rem" }}
          gutterBottom
          color="primary"
        >
          Create Trusty Profile
        </Typography>
        <ReusableForm onSubmit={onSubmit}>
          {/* Add Image Button */}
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
            <Grid item xs={12} sm={6}>
              <TextInputs
                type="text"
                label="Name"
                name="name"
                requiredMessage="Name is required"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextInputs
                type="number"
                label="Age"
                name="age"
                requiredMessage="Age is required"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextInputs
                name="email"
                type="email"
                label="Email"
                requiredMessage="Email is required"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextInputs name="url" type="url" label="Facebook Link" />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextInputs name="phone" type="tel" label="Phone Number" />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextInputs
                name="address"
                type="text"
                label="Address"
                requiredMessage="Address is required"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <SelectInput
                label="Gender"
                name="gender"
                requiredMessage="Gender is required"
                values={["Male", "Female", "Shemale"]}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextInputs
                name="occupation"
                type="text"
                label="Occupation"
                requiredMessage="Occupation is required"
              />
            </Grid>
            <Grid item xs={12}>
              <TextEditors
                name="description"
                requiredMessage="Description is required"
                placeholder="Write trusty opinion"
              />
            </Grid>
            <Grid item xs={12}>
              <Box sx={{ display: "flex", gap: 2, justifyContent: "flex-end" }}>
                <Button type="submit" variant="contained">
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

export default CreateProfileForm;
