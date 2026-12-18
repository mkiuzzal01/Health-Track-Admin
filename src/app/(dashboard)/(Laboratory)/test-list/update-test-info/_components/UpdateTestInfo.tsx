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
import Image from "next/image";
import { useState } from "react";
import demonImage from "@public/assets/photo.png";
import ImageGallery from "@/app/(dashboard)/(Gallery)/all-images/_components/ImageGallery";

const UpdateTestInfo = () => {
  const [open, setOpen] = useState(false);
  const [images, setImages] = useState("");
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));

  const onSubmit = (data: any) => {
    console.log(...images, data);
  };

  return (
    <Card sx={{ padding: "2rem" }}>
      <Typography
        variant="h5"
        sx={{ textAlign: "center" }}
        gutterBottom
        color="primary"
      >
        Update text information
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
            <DialogTitle>Select images</DialogTitle>
            <ModalClose onClick={() => setOpen(false)} />
          </Box>
          <Box sx={{ p: 2 }}>
            <ImageGallery onClick={setImages} />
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
              name="text_name"
              label="Test Name"
              type="text"
              requiredMessage="Test name is required"
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextInputs
              name="laboratory_head"
              label="Head of Laboratory"
              type="text"
              requiredMessage="Laboratory head is required"
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <TextInputs
              name="email"
              label="Email"
              type="email"
              requiredMessage="Email is required"
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <TextInputs
              name="contact"
              label="Contact"
              type="phone"
              requiredMessage="Contact is required"
            />
          </Grid>
          <Grid item xs={12} md={4}>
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
          <Grid item xs={12} md={12}>
            <TextInputs
              name="about"
              label="About"
              type="text"
              multiline
              rows={4}
              requiredMessage="About is required"
            />
          </Grid>
          <Grid item xs={12} md={12}>
            <TextEditors
              requiredMessage="Facilities is required"
              name="Facilities"
              label="Offer, Facilities, Operating Hours"
              placeholder="Offer, Facilities, Operating Hours"
            />
          </Grid>
        </Grid>
        <Box sx={{ paddingTop: 2 }}>
          <Button variant="contained" type="submit">
            Add Test
          </Button>
        </Box>
      </ReusableForm>
    </Card>
  );
};

export default UpdateTestInfo;
