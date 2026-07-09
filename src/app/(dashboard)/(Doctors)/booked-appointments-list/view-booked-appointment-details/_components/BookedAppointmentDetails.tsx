"use client";
import { Card, CardContent, Typography } from "@mui/material";

const initialBookings = {
  id: 1,
  name: "John Doe",
  email: "john.doe@example.com",
  phone: "123-456-7890",
  address: "123 Main St",
  branch: "Branch A",
  specialty: "Software Engineer",
  date_time: "2022-01-01 10:00 AM",
  status: "Confirmed",
};

const BookedAppointmentDetails = () => {
  return (
    <Card sx={{ maxWidth: 500, margin: "auto", mt: 5, p: 2 }}>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          Appointment Details
        </Typography>
        <Typography variant="body1">
          <strong>Name:</strong> {initialBookings.name}
        </Typography>
        <Typography variant="body1">
          <strong>Email:</strong> {initialBookings.email}
        </Typography>
        <Typography variant="body1">
          <strong>Phone:</strong> {initialBookings.phone}
        </Typography>
        <Typography variant="body1">
          <strong>Address:</strong> {initialBookings.address}
        </Typography>
        <Typography variant="body1">
          <strong>Branch:</strong> {initialBookings.branch}
        </Typography>
        <Typography variant="body1">
          <strong>Specialty:</strong> {initialBookings.specialty}
        </Typography>
        <Typography variant="body1">
          <strong>Date & Time:</strong> {initialBookings.date_time}
        </Typography>
        <Typography variant="body1">
          <strong>Status:</strong> {initialBookings.status}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default BookedAppointmentDetails;
