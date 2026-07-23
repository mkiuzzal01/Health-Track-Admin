"use client";
import { useState } from "react";
import {
  Box,
  Card,
  DialogTitle,
  Drawer,
  IconButton,
  InputAdornment,
  MenuItem,
  OutlinedInput,
  Select,
  useMediaQuery,
} from "@mui/material";
import AllFolder from "@/app/lib/AllFolder";
import { Add, Search } from "@mui/icons-material";
import { ModalClose } from "@mui/joy";
import CreateFolder from "@/app/lib/CreateFolder";

const Page = () => {
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState("");
  const isMobile = useMediaQuery("sm");

  return (
    <Card
      sx={{
        padding: "2rem",
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: 2,
          borderBottom: "1px solid #ccc",
          pb: 2,
        }}
      >
        <Select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          sx={{ minWidth: 150 }}
          displayEmpty
        >
          <MenuItem value="">Select Folder</MenuItem>
          <MenuItem value={10}>Folder_1</MenuItem>
          <MenuItem value={20}>Folder_2</MenuItem>
          <MenuItem value={30}>Folder_3</MenuItem>
        </Select>
        <OutlinedInput
          type="text"
          placeholder="Search"
          sx={{ flexGrow: 1, minWidth: 200 }}
          endAdornment={
            <InputAdornment position="end">
              <IconButton>
                <Search />
              </IconButton>
            </InputAdornment>
          }
        />
        <IconButton
          title="Add New Folder"
          size="large"
          color="primary"
          onClick={() => setOpen(true)}
          sx={{ ml: "auto" }}
        >
          <Add />
        </IconButton>
      </Box>

      {/* Drawer for Image Selection */}
      <Drawer
        anchor="right"
        open={open}
        onClose={() => setOpen(false)}
        sx={{ "& .MuiDrawer-paper": { width: isMobile ? "80%" : 500, p: 2 } }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <DialogTitle>Create  new fol</DialogTitle>
          <ModalClose onClick={() => setOpen(false)} />
        </Box>

        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <CreateFolder />
        </Box>
      </Drawer>

      {/* All Folders Section */}
      <Box
        sx={{
          paddingTop: 3,
        }}
      >
        <AllFolder />
      </Box>
    </Card>
  );
};

export default Page;
