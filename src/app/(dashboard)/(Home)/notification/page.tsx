"use client";
import * as React from "react";
import Box from "@mui/material/Box";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";

type NotificationType = "success" | "error" | "warning" | "info";

interface Notification {
  id: number;
  title: string;
  content: string;
  createdAt: string;
  type: NotificationType;
}

// Sample notifications data
const notifications: Notification[] = [
  {
    id: 1,
    title: "New Order Received",
    content: "A new order has been placed by John Doe.",
    createdAt: "2022-01-01",
    type: "success",
  },
  {
    id: 2,
    title: "Payment Failed",
    content: "John Doe's payment failed for their order.",
    createdAt: "2022-01-02",
    type: "error",
  },
  {
    id: 3,
    title: "Appointment Reminder",
    content: "John Doe's appointment is scheduled for tomorrow at 10:00 AM.",
    createdAt: "2022-01-03",
    type: "warning",
  },
  {
    id: 4,
    title: "New Appointment Scheduled",
    content: "John Doe's appointment has been scheduled for next week.",
    createdAt: "2022-01-04",
    type: "info",
  },
  {
    id: 5,
    title: "Order Delivered",
    content: "Order #1234 has been successfully delivered to Sarah Johnson.",
    createdAt: "2022-01-05",
    type: "success",
  },
  {
    id: 6,
    title: "Inventory Low",
    content:
      "Product 'Wireless Headphones' is running low on stock. Current quantity: 5.",
    createdAt: "2022-01-06",
    type: "warning",
  },
  {
    id: 7,
    title: "New Review",
    content:
      "Customer Michael Brown left a 5-star review for their recent purchase.",
    createdAt: "2022-01-07",
    type: "info",
  },
  {
    id: 8,
    title: "System Maintenance",
    content:
      "System will be down for scheduled maintenance tonight from 2:00 AM to 4:00 AM.",
    createdAt: "2022-01-08",
    type: "warning",
  },
  {
    id: 9,
    title: "Payment Received",
    content: "Payment of $499.99 received from customer Emily Davis.",
    createdAt: "2022-01-09",
    type: "success",
  },
  {
    id: 10,
    title: "Customer Support Request",
    content: "New support ticket #2345 opened by customer Robert Wilson.",
    createdAt: "2022-01-10",
    type: "info",
  },
];

const NotificationsPage: React.FC = () => {
  const [activeTab, setActiveTab] = React.useState<number>(0);

  const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };

  const activeNotification = notifications[activeTab];

  return (
    <Container>
      <Box>
        <Paper elevation={1}>
          <Tabs
            value={activeTab}
            onChange={handleTabChange}
            variant="scrollable"
            scrollButtons="auto"
            allowScrollButtonsMobile
            aria-label="Notification Tabs"
            sx={{ borderBottom: 1, borderColor: "divider" }}
          >
            {notifications.map((notification) => (
              <Tab
                key={notification.id}
                label={notification.title}
                sx={{ textTransform: "none" }}
              />
            ))}
          </Tabs>
          <Box sx={{ p: 3 }}>
            <Box
              sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}
            >
              <Typography variant="h6">{activeNotification.title}</Typography>
            </Box>

            <Typography variant="body1" sx={{ my: 2 }}>
              {activeNotification.content}
            </Typography>

            <Typography variant="caption" color="text.secondary">
              Created: {activeNotification.createdAt}
            </Typography>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
};

export default NotificationsPage;
