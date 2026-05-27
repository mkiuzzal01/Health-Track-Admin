import React, { useState } from "react";
import {
  IconButton,
  Badge,
  Avatar,
  Menu as MuiMenu,
  MenuItem,
  Divider,
  Tooltip,
} from "@mui/material";
import {
  Menu as MenuIcon,
  Search,
  Notifications,
  Person,
  Settings,
  Logout,
  Help,
} from "@mui/icons-material";
import Link from "next/link";

type NavbarProps = {
  setSidebarOpen: (isOpen: boolean) => void;
  isMobile: boolean;
};

const Navbar = ({ setSidebarOpen, isMobile }: NavbarProps) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [notificationAnchor, setNotificationAnchor] =
    useState<null | HTMLElement>(null);

  const handleProfileClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleNotificationClick = (event: React.MouseEvent<HTMLElement>) => {
    setNotificationAnchor(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
    setNotificationAnchor(null);
  };

  const notifications = [
    { id: 1, text: "New appointment request", time: "5 minutes ago" },
    { id: 2, text: "Dr. Smith updated patient records", time: "1 hour ago" },
    { id: 3, text: "New lab results available", time: "2 hours ago" },
  ];

  return (
    <nav className="h-16 bg-gray-600 border-b px-4 flex items-center justify-between sticky top-0 z-10">
      {/* Left Section */}
      <div className="flex items-center gap-4">
        {isMobile && (
          <IconButton
            onClick={() => setSidebarOpen(true)}
            size="small"
            className="text-white hover:text-gray-100"
          >
            <MenuIcon className="text-[#ffffff]" />
          </IconButton>
        )}

        <div className="hidden sm:flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-2">
          <Search className="text-gray-400" />
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent border-none outline-none w-64 text-sm placeholder:text-gray-400"
          />
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-2">
        {/* Notifications */}
        <Tooltip title="Notifications">
          <IconButton
            size="small"
            onClick={handleNotificationClick}
            className="relative bg-white text-gray-600 hover:text-gray-900"
          >
            <Badge badgeContent={notifications.length} color="error">
              <Notifications />
            </Badge>
          </IconButton>
        </Tooltip>

        {/* Profile */}
        <Tooltip title="Account settings">
          <IconButton
            onClick={handleProfileClick}
            size="small"
            className="text-gray-600 hover:text-gray-900"
          >
            <Avatar sx={{ width: 32, height: 32, bgcolor: "#77B254" }}>
              A
            </Avatar>
          </IconButton>
        </Tooltip>
      </div>

      {/* Notifications Menu */}
      <MuiMenu
        anchorEl={notificationAnchor}
        open={Boolean(notificationAnchor)}
        onClose={handleClose}
        PaperProps={{
          sx: {
            mt: 2,
            width: 320,
            maxHeight: 400,
            "& .MuiList-root": {
              padding: 0,
            },
          },
        }}
      >
        <div className="px-4 py-2 font-medium text-gray-900 border-b">
          Notifications
        </div>
        {notifications.map((notification) => (
          <MenuItem
            key={notification.id}
            onClick={handleClose}
            className="px-4"
          >
            <div className="py-2">
              <div className="text-sm text-gray-900">{notification.text}</div>
              <div className="text-xs text-gray-500 mt-1">
                {notification.time}
              </div>
            </div>
          </MenuItem>
        ))}
        <Divider />
        <Link href={"/notification"}>
          <MenuItem
            onClick={handleClose}
            className="justify-center text-sm text-[#77B254]"
          >
            View all notifications
          </MenuItem>
        </Link>
      </MuiMenu>

      {/* Profile Menu */}
      <MuiMenu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleClose}
        PaperProps={{
          sx: {
            mt: 2,
            minWidth: 200,
          },
        }}
      >
        <div className="px-4 py-3 border-b">
          <div className="font-medium text-gray-900">John Doe</div>
          <div className="text-sm text-gray-500">admin@healthtrack.com</div>
        </div>
        <MenuItem onClick={handleClose} className="gap-3">
          <Person fontSize="small" /> Profile
        </MenuItem>
        <MenuItem onClick={handleClose} className="gap-3">
          <Settings fontSize="small" /> Settings
        </MenuItem>
        <MenuItem onClick={handleClose} className="gap-3">
          <Help fontSize="small" /> Help
        </MenuItem>
        <Divider />
        <Link href={`/`}>
          <MenuItem onClick={handleClose} className="text-red-600 gap-3">
            <Logout fontSize="small" /> Logout
          </MenuItem>
        </Link>
      </MuiMenu>
    </nav>
  );
};

export default Navbar;
