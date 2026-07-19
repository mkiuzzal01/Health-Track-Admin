"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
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

const UpdatePublicationForm = () => {
  const [open, setOpen] = useState(false);
  const [image, setImage] = useState("");
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));

  const onSubmit = (data: any) => {
    console.log(...image, data);
  };

  return (
    <Card sx={{ padding: "2rem" }}>
      <Typography
        variant="h5"
        sx={{ textAlign: "center" }}
        gutterBottom
        color="primary"
      >
        Update publication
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
            <DialogTitle>Select image</DialogTitle>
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
              label={"Title"}
              name={"title"}
              requiredMessage="Title is required"
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <SelectInput
              label="Department"
              name="department"
              values={["Medicine", "Cardiology"]}
              requiredMessage="Department is required"
            />
          </Grid>

          <Grid item xs={12} md={12}>
            <TextInputs
              label={"Sub Title"}
              name={"short_description"}
              multiline
              rows={4}
              requiredMessage="Sub Title is required"
            />
          </Grid>
          <Grid item xs={12} md={12}>
            <TextEditors
              name="highlights_and_references"
              label="Highlights and references"
              placeholder="Highlights and references"
              requiredMessage="Highlights and references is required"
            />
          </Grid>
        </Grid>
        <Box sx={{ textAlign: "end", paddingTop: "1rem" }}>
          <Button variant="contained" type="submit">
            Submit
          </Button>
        </Box>
      </ReusableForm>
    </Card>
  );
};

export default UpdatePublicationForm;
