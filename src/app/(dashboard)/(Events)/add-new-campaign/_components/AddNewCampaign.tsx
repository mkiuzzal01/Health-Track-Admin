"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import ImageGallery from "@/app/(dashboard)/(Gallery)/all-images/_components/ImageGallery";
import SelectInput from "@/app/utils/form-inputs/SelectInput";
import TextEditors from "@/app/utils/form-inputs/TextEditors";
import TextInputs from "@/app/utils/form-inputs/TextInputs";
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
import Image from "next/image";
import React, { useState } from "react";
import demonImage from "@public/assets/photo.png";
import ReusableForm from "@/app/utils/form/ReusableForm";

const AddNewCampaign = () => {
  const [open, setOpen] = useState(false);
  const [image, setImage] = useState("");
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));

  const onSubmit = (data: any) => {
    console.log(...image, data);
  };

  return (
    <Card sx={{ padding: "1rem" }}>
      <Typography
        variant="h5"
        sx={{ textAlign: "center" }}
        gutterBottom
        color="primary"
      >
        Add New Campaign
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
        <Grid container spacing={2}>
          <Grid item xs={12} md={6}>
            <TextInputs label={"Campaign name"} name={"Campaign Name"} />
          </Grid>

          <Grid item xs={12} md={6}>
            <SelectInput
              label="Department"
              name="department"
              values={["Medicine", "Cardiology"]}
            />
          </Grid>

          <Grid item xs={12} md={12}>
            <TextInputs
              label={"Sub Title"}
              name={"short_description"}
              multiline
              rows={4}
            />
          </Grid>
          <Grid item xs={12} md={12}>
            <TextEditors
              name="highlights_and_references"
              label="Highlights and references"
              placeholder="Highlights and references"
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

export default AddNewCampaign;
