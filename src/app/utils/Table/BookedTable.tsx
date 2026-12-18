"use client";
import { useRouter } from "next/navigation";
import { Delete, RemoveRedEye } from "@mui/icons-material";
import { DataGrid } from "@mui/x-data-grid";
import { MoreVertical } from "lucide-react";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import {
  Box,
  Fab,
  Grid,
  IconButton,
  Menu,
  MenuItem,
  TextField,
  Typography,
  Select,
  MenuItem as MuiMenuItem,
  SelectChangeEvent,
} from "@mui/material";
import Link from "next/link";
import { useState } from "react";

type Row = {
  id: number;
  name: string;
  email: string;
  phone: string;
  address: string;
  branch: string;
  specialty: string;
  date_time: string;
  status: string;
};

type Column = {
  field: string;
  headerName: string;
  width: number;
};

type TableProps = {
  rows: Row[];
  columns: Column[];
  viewPath: string;
  onDelete: (id: number) => void;
  onStatusChange: (id: number, newStatus: string) => void;
  title?: string;
};

const BookedTable = ({
  rows,
  columns,
  title = "Data Table",
  viewPath, 
  onDelete,
  onStatusChange,
}: TableProps) => {
  const router = useRouter();
  const [menuAnchorEl, setMenuAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedRowId, setSelectedRowId] = useState<number | null>(null);

  console.log(viewPath);
  // Handle menu open
  const handleMenuOpen = (
    event: React.MouseEvent<HTMLButtonElement>,
    id: number
  ) => {
    setMenuAnchorEl(event.currentTarget);
    setSelectedRowId(id);
  };

  // Handle menu close
  const handleMenuClose = () => {
    setMenuAnchorEl(null);
    setSelectedRowId(null);
  };

  // Handle status change
  const handleStatusChange = (event: SelectChangeEvent, id: number) => {
    onStatusChange(id, event.target.value as string);
  };

  return (
    <Box sx={{ width: "100%", padding: 2, backgroundColor: "#fafafa" }}>
      <Typography
        variant="h5"
        sx={{ mb: 2, fontWeight: "bold", color: "#333", textAlign: "center" }}
      >
        {title}
      </Typography>

      <Grid container spacing={2} sx={{ mb: 2 }} alignItems="center">
        {/* Back Button */}
        <Grid item xs={12} md={2} sm={2}>
          <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
            <Fab
              sx={{ zIndex: 0 }}
              onClick={() => router.back()}
              color="info"
              size="small"
              aria-label="back"
              title="Go back"
            >
              <ArrowBackIcon />
            </Fab>
          </Box>
        </Grid>

        {/* Search Bar */}
        <Grid item xs={12} md={5} sm={5}>
          <TextField
            label="Search"
            variant="outlined"
            fullWidth
            sx={{
              backgroundColor: "#f1f1f1",
              borderRadius: "2px",
              boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
            }}
          />
        </Grid>

        {/* Filter Bar */}
        <Grid item xs={12} md={5} sm={5}>
          <TextField
            fullWidth
            label="Filter"
            variant="outlined"
            sx={{
              backgroundColor: "#f1f1f1",
              borderRadius: "2px",
              boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
            }}
          />
        </Grid>
      </Grid>

      <DataGrid
        rows={rows}
        columns={[
          ...columns,
          {
            field: "status",
            headerName: "Status",
            width: 150,
            renderCell: (params) => (
              <Select
                value={params?.value}
                onChange={(event) => handleStatusChange(event, params?.row?.id)}
                fullWidth
                variant="outlined"
                sx={{
                  backgroundColor: "#fff",
                  borderRadius: "4px",
                  height: "36px",
                }}
              >
                <MuiMenuItem value="Pending">Pending</MuiMenuItem>
                <MuiMenuItem value="In Progress">In Progress</MuiMenuItem>
                <MuiMenuItem value="Completed">Completed</MuiMenuItem>
              </Select>
            ),
          },
          {
            field: "actions",
            headerName: "Actions",
            width: 120,
            renderCell: (params) => (
              <>
                <IconButton
                  onClick={(event) => handleMenuOpen(event, params.row.id)}
                  sx={{ color: "#77B254" }}
                >
                  <MoreVertical />
                </IconButton>
              </>
            ),
          },
        ]}
        pageSizeOptions={[5, 10, 20]}
        checkboxSelection
        disableRowSelectionOnClick
        sortingOrder={["asc", "desc"]}
        filterMode="client"
        sx={{
          "& .MuiDataGrid-root": {
            backgroundColor: "#fff",
            borderRadius: "8px",
            border: "none",
          },
          "& .MuiDataGrid-columnHeaders": {
            background: "#2196F3",
            color: "black",
            fontSize: "16px",
            fontWeight: "bold",
          },
          "& .MuiDataGrid-row:nth-child(odd)": {
            backgroundColor: "#f9f9f9",
          },
          "& .MuiDataGrid-row:nth-child(even)": {
            backgroundColor: "#f1f1f1",
          },
        }}
      />

      {/* Menu Component (Fixed) */}
      <Menu
        anchorEl={menuAnchorEl}
        open={Boolean(menuAnchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem
          title="Delete this data"
          onClick={() => {
            if (selectedRowId !== null) onDelete(selectedRowId);
            handleMenuClose();
          }}
          sx={{ color: "#d32f2f" }}
        >
          <Delete /> Delete
        </MenuItem>
        <MenuItem title="Check this document" sx={{ color: "#2973B2" }}>
          {selectedRowId !== null && (
            <Link href={`${viewPath}/${selectedRowId}`}>
              <RemoveRedEye /> View
            </Link>
          )}
        </MenuItem>
      </Menu>
    </Box>
  );
};

export default BookedTable;
