"use client";
import React, { useState } from "react";
import BookedTable from "@/app/utils/Table/BookedTable";
import { MenuItem, Select } from "@mui/material";

interface Booking {
  id: number;
  name: string;
  email: string;
  phone: string;
  address: string;
  branch: string;
  specialty: string;
  date_time: string;
  status: string;
}

// Sample Booking Data
const initialBookings: Booking[] = [
  {
    id: 1,
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "123-456-7890",
    address: "123 Main St",
    branch: "Branch A",
    specialty: "Software Engineer",
    date_time: "2022-01-01 10:00 AM",
    status: "Confirmed",
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane.smith@example.com",
    phone: "987-654-3210",
    address: "456 Elm St",
    branch: "Branch B",
    specialty: "Doctor",
    date_time: "2022-01-02 02:00 PM",
    status: "Pending",
  },
];

// Define Columns
const columns = [
  { field: "id", headerName: "ID", width: 80 },
  { field: "name", headerName: "Name", width: 150 },
  { field: "email", headerName: "Email", width: 200 },
  { field: "phone", headerName: "Phone", width: 150 },
  { field: "address", headerName: "Address", width: 180 },
  { field: "branch", headerName: "Branch", width: 150 },
  { field: "specialty", headerName: "Specialty", width: 150 },
  { field: "date_time", headerName: "Date & Time", width: 180 },
  {
    field: "payment_status",
    headerName: "Payment Status",
    width: 150,
    renderCell: () => (
      <Select
        fullWidth
        variant="outlined"
        sx={{
          backgroundColor: "#fff",
          borderRadius: "4px",
          height: "36px",
        }}
      >
        <MenuItem value="confirmed">Confirmed</MenuItem>
        <MenuItem value="pending">Pending</MenuItem>
        <MenuItem value="cancelled">Cancelled</MenuItem>
      </Select>
    ),
  },
];

const Page = () => {
  const [rows, setRows] = useState<Booking[]>(initialBookings);

  // Handle Delete
  const handleDelete = (id: number) => {
    setRows((prevRows) => prevRows.filter((row) => row.id !== id));
  };

  // Handle Status Change
  const handleStatusChange = (id: number, newStatus: string) => {
    setRows((prevRows) =>
      prevRows.map((row) =>
        row.id === id ? { ...row, status: newStatus } : row
      )
    );
  };

  return (
    <div>
      <BookedTable
        rows={rows}
        columns={columns}
        title="Patient booked appointment list"
        viewPath="/booked-appointments-list/view-booked-appointment-details"
        onDelete={handleDelete}
        onStatusChange={handleStatusChange}
      />
    </div>
  );
};

export default Page;
