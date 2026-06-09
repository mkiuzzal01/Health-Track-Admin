"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import ImageGallery from "@/app/(dashboard)/(Gallery)/all-images/_components/ImageGallery";
import TextEditors from "@/app/utils/form-inputs/TextEditors";
import TextInputs from "@/app/utils/form-inputs/TextInputs";
import ReusableForm from "@/app/utils/form/ReusableForm";
import { ModalClose } from "@mui/joy";
import {
  Box,
  Button,
  Card,
  CardContent,
  DialogTitle,
  Drawer,
  Grid,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import Image from "next/image";
import React, { useState } from "react";
import demonImage from "@public/assets/photo.png";

const demonData = {
  title: "Demonstration Journey",
  sub_title: "This journey is an example of a demonstration journey.",
  description: "This journey is an example of",
  images: ["image1.jpg", "image2.jpg"],
};
const UpdateJourneyForm = () => {
  const [image, setImage] = useState("");
  const [open, setOpen] = useState(false);
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));

  const onSubmit = (e: any) => {
    console.log(...image, e);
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
          Update new journey
        </Typography>

        <ReusableForm onSubmit={onSubmit} defaultValues={demonData}>
          <Box
            onClick={() => setOpen(true)}
            sx={{
              display: "flex",
              justifyContent: "center",
              mb: 3,
            }}
          >
            <Image
              alt="demo_image"
              src={demonImage}
              className="rounded-full"
              width={100}
              height={100}
            />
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
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <TextInputs
                name="title"
                label="Title"
                requiredMessage="Title is required"
              />
            </Grid>
            <Grid item xs={12}>
              <TextEditors
                requiredMessage={"Description is required"}
                name={"description"}
                placeholder="Write description"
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

export default UpdateJourneyForm;
