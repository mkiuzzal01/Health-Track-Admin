"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState, ChangeEvent, MouseEvent } from "react";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import {
  Box,
  Typography,
  IconButton,
  Menu,
  MenuItem,
  TextField,
  Grid,
  Fab,
} from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import AddIcon from "@mui/icons-material/Add";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { Delete, Update } from "@mui/icons-material";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface RowData {
  id: number;
  [key: string]: any;
}

interface TableProps {
  rows: RowData[];
  columns: GridColDef[];
  title?: string;
  updatePath: string;
  createPath: string;
  onDelete: (id: number) => void;
}

const DataTable: React.FC<TableProps> = ({
  rows,
  columns,
  title,
  updatePath,
  createPath,
  onDelete,
}) => {
  const [menuAnchor, setMenuAnchor] = useState<null | HTMLElement>(null);
  const [selectedRow, setSelectedRow] = useState<RowData | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [filterCriteria, setFilterCriteria] = useState<string>("");

  const router = useRouter();

  const filteredRows = rows.filter((row) =>
    Object.values(row).some((field) =>
      field?.toString().toLowerCase().includes(searchTerm.toLowerCase()) &&
      field?.toString().toLowerCase().includes(filterCriteria.toLowerCase())
    )
  );

  const handleMenuOpen = (
    event: MouseEvent<HTMLButtonElement>,
    row: RowData
  ) => {
    setMenuAnchor(event.currentTarget);
    setSelectedRow(row);
  };

  const handleMenuClose = () => {
    setMenuAnchor(null);
    setSelectedRow(null);
  };

  return (
    <Box sx={{ width: "100%", p: 2, backgroundColor: "#fafafa", borderRadius: "8px" }}>
      <Typography variant="h5" sx={{ mb: 2, fontWeight: "bold", textAlign: "center" }}>
        {title}
      </Typography>

      <Grid container spacing={2} sx={{ mb: 2 }} alignItems="center">
        <Grid item xs={6} sm={3}>
          <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
            <Fab onClick={() => router.back()} color="warning" size="small" title="Go back">
              <ArrowBackIcon />
            </Fab>
            <Link href={createPath} passHref>
              <Fab color="primary" size="small" title="Add new item">
                <AddIcon />
              </Fab>
            </Link>
          </Box>
        </Grid>

        <Grid item xs={12} sm={5}>
          <TextField
            label="Search"
            variant="outlined"
            value={searchTerm}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value)}
            fullWidth
          />
        </Grid>

        <Grid item xs={12} sm={4}>
          <TextField
            fullWidth
            label="Filter"
            variant="outlined"
            value={filterCriteria}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setFilterCriteria(e.target.value)}
          />
        </Grid>
      </Grid>

      <DataGrid
        rows={filteredRows}
        columns={[
          ...columns,
          {
            field: "actions",
            headerName: "Actions",
            width: 120,
            renderCell: (params) => (
              <>
                <IconButton onClick={(e) => handleMenuOpen(e, params.row)} sx={{ color: "#77B254" }}>
                  <MoreVertIcon />
                </IconButton>
                <Menu anchorEl={menuAnchor} open={Boolean(menuAnchor)} onClose={handleMenuClose}>
                  <MenuItem
                    onClick={() => {
                      if (selectedRow) onDelete(selectedRow.id);
                      handleMenuClose();
                    }}
                    sx={{ color: "#d32f2f" }}
                  >
                    <Delete /> Delete
                  </MenuItem>
                  <MenuItem sx={{ color: "#2973B2" }}>
                    <Link href={`${updatePath}/${selectedRow?.id}`} passHref>
                      <Update /> Update
                    </Link>
                  </MenuItem>
                </Menu>
              </>
            ),
          },
        ]}
        pageSizeOptions={[5, 10, 20]}
        checkboxSelection
        disableRowSelectionOnClick
      />
    </Box>
  );
};

export default DataTable;
