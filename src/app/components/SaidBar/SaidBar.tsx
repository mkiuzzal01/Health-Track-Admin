"use client";
import React, { useState } from "react";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Typography,
  Box,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import {
  Info,
  LocalHospital,
  Business,
  LocalPharmacy,
  Bloodtype,
  Science,
  HealthAndSafety,
  ChildCare,
  ElderlyWoman,
  Add,
  Create,
  Settings,
  Home,
  GraphicEq,
  List,
  Event,
  BlurCircular,
  Folder,
  Share,
  Collections,
  InsertPhoto,
  AccountBox,
  NotificationAdd,
  AccountCircle,
  Security,
  Language,
  HelpOutline,
  Feedback,
  ManageHistory,
} from "@mui/icons-material";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarDays } from "lucide-react";

const SideBar = () => {
  const pathName = usePathname();
  const [expanded, setExpanded] = useState<string | false>(false);

  const handleChange =
    (panel: string) => (event: React.SyntheticEvent, isExpanded: boolean) => {
      setExpanded(isExpanded ? panel : false);
    };

  // this the route link
  const routeLinks = [
    {
      title: "Home",
      icon: <Home />,
      children: [
        {
          icon: <AccountBox />,
          title: "Profile",
          path: "/profile",
        },
        {
          icon: <GraphicEq />,
          title: "Overview",
          path: "/overview",
        },
        {
          icon: <NotificationAdd />,
          title: "Notification",
          path: "/notification",
        },
      ],
    },
    {
      title: "About",
      icon: <Info />,
      children: [
        {
          icon: <Add />,
          title: "Add (M,V,V)",
          path: "/add-m-v-v",
        },
        {
          icon: <Create />,
          title: "Create trusty profile",
          path: "/create-trusty-profile",
        },
        {
          icon: <List />,
          title: "Trusty list",
          path: "/trusty-list",
        },
        {
          icon: <Add />,
          title: "Add new award",
          path: "/add-new-awards",
        },
        {
          icon: <List />,
          title: "Awards list",
          path: "/awards-list",
        },
        {
          icon: <Add />,
          title: "Make a new journey",
          path: "/add-journey",
        },
        {
          icon: <List />,
          title: "Journey list",
          path: "/journey-list",
        },
      ],
    },
    {
      title: "Branch",
      icon: <Share />,
      children: [
        {
          icon: <Create />,
          title: "Create new branch",
          path: "/create-branch",
        },
        {
          icon: <List />,
          title: "Branch list",
          path: "/branch-list",
        },
      ],
    },
    {
      title: "Department",
      icon: <Business />,
      children: [
        {
          icon: <Add />,
          title: "Add departmental info",
          path: "/add-department-info",
        },
        {
          icon: <List />,
          title: "Department info list",
          path: "/department-list",
        },
      ],
    },
    {
      title: "Doctors",
      icon: <LocalHospital />,
      children: [
        {
          icon: <Create />,
          title: "Create doctors profile",
          path: "/create-doctor-profile",
        },
        {
          icon: <List />,
          title: "Doctors List",
          path: "/doctors-list",
        },
        {
          icon: <CalendarDays />,
          title: "Set Appointment Slots (D)",
          path: "/set-appointment-slots",
        },
        {
          icon: <List />,
          title: "Booked appointment list (A,D)",
          path: "/booked-appointments-list",
        },
        {
          icon: <Create />,
          title: "Create prescription (D)",
          path: "/create-prescription",
        },
        {
          icon: <List />,
          title: "Prescription history (D)",
          path: "/prescription-history",
        },
      ],
    },
    {
      title: "Laboratory",
      icon: <Science />,
      children: [
        {
          icon: <Add />,
          title: "Add test info",
          path: "/add-test-info",
        },
        {
          icon: <List />,
          title: "Test list",
          path: "/test-list",
        },
        {
          icon: <List />,
          title: "Booked test list (A,L)",
          path: "/booked-test-list",
        },
        {
          icon: <Create />,
          title: "Create report (L)",
          path: "/create-report",
        },
        {
          icon: <List />,
          title: "Report history (L)",
          path: "/report-history",
        },
        {
          icon: <ManageHistory />,
          title: "Equipment Manage",
          path: "/equipment-history",
        },
      ],
    },

    {
      title: "Pharmacy",
      icon: <LocalPharmacy />,
      children: [
        {
          icon: <Create />,
          title: "Create memo",
          path: "/create-memo",
        },
        {
          icon: <Add />,
          title: "Add medicine info",
          path: "/add-medicine-info",
        },
        {
          icon: <List />,
          title: "Medicine list",
          path: "/medicine-list",
        },
        {
          icon: <List />,
          title: "Ordered list",
          path: "/ordered-list",
        },
      ],
    },
    {
      title: "Blood",
      icon: <Bloodtype />,
      children: [
        {
          icon: <Create />,
          title: "Add blood info",
          path: "/add-blood-info",
        },
        {
          icon: <List />,
          title: "Available blood list",
          path: "/blood-list",
        },
        {
          icon: <List />,
          title: "Collection application list",
          path: "/collection-application-list",
        },
        {
          icon: <List />,
          title: "Blood donation applicant list",
          path: "/blood-donation-applicant-list",
        },
      ],
    },

    {
      title: "Health Package",
      icon: <HealthAndSafety />,
      children: [
        {
          icon: <Add />,
          title: "Add new category",
          path: "/add-category",
        },
        {
          icon: <List />,
          title: "Category list",
          path: "/category-list",
        },
        {
          icon: <Add />,
          title: "Add lab partner",
          path: "/add-lab-partner",
        },
        {
          icon: <List />,
          title: "Lab partner list",
          path: "/lab-partner-list",
        },
        {
          icon: <Create />,
          title: "Create health package",
          path: "/create-health-package",
        },
        {
          icon: <List />,
          title: "Health Package List",
          path: "/health-package-list",
        },
        {
          icon: <List />,
          title: "Booked package list",
          path: "/booked-package-list",
        },
      ],
    },
    {
      title: "Child Age Care",
      icon: <ChildCare />,
      children: [
        {
          icon: <Add />,
          title: "Add child age care info",
          path: "/add-child-age-care-info",
        },
        {
          icon: <List />,
          title: "Child age care info list",
          path: "/child-age-care-info-list",
        },
      ],
    },
    {
      title: "Old Age Care",
      icon: <ElderlyWoman />,
      children: [
        {
          icon: <Add />,
          title: "Add old age care info",
          path: "/add-old-age-care-info",
        },
        {
          icon: <List />,
          title: "Old age care info list",
          path: "/old-age-care-info-list",
        },
      ],
    },
    {
      title: "Events",
      icon: <Event />,
      children: [
        {
          icon: <Add />,
          title: "Add new campaign",
          path: "/add-new-campaign",
        },
        {
          icon: <List />,
          title: "Campaign list",
          path: "/campaign-list",
        },
        {
          icon: <Add />,
          title: "Add gallery image",
          path: "/add-gallery-image",
        },
        {
          icon: <List />,
          title: "Gallery image list",
          path: "/gallery-image-list",
        },
        {
          icon: <Add />,
          title: "Add new publication",
          path: "/add-new-publication",
        },
        {
          icon: <List />,
          title: "Publication list",
          path: "/publication-list",
        },
      ],
    },
    {
      title: "Career",
      icon: <BlurCircular />,
      children: [
        {
          icon: <Add />,
          title: "Add new recruiting",
          path: "/add-new-recruiting",
        },
        {
          icon: <List />,
          title: "Circular list",
          path: "/circular-list",
        },
        {
          icon: <List />,
          title: "Applicant list",
          path: "/applied-list",
        },
      ],
    },
    {
      title: "Accounts",
      icon: <AccountCircle />,
      children: [
        {
          title: "Track all transaction",
          icon: <List />,
          path: "/track-all-transaction",
        },
      ],
    },
    {
      title: "Gallery",
      icon: <Collections />,
      children: [
        {
          icon: <InsertPhoto />,
          title: "Images",
          path: "/all-images",
        },
        {
          icon: <Folder />,
          title: "Folders",
          path: "/all-folder",
        },
      ],
    },
    {
      title: "Settings",
      icon: <Settings />,
      children: [
        {
          icon: <Security />,
          title: "Security",
          path: "/security",
        },
        {
          icon: <Language />,
          title: "Language",
          path: "/language",
        },
        {
          icon: <HelpOutline />,
          title: "Help",
          path: "/help",
        },
        {
          icon: <Feedback />,
          title: "Feedback",
          path: "/feedback",
        },
      ],
    },
  ];

  return (
    <Box
      sx={{
        bgcolor: "#4b5563",
        color: "white",
        "& .MuiAccordion-root": {
          bgcolor: "transparent",
          color: "white",
        },
      }}
    >
      {routeLinks.map((route, index) => (
        <Accordion
          key={index}
          disableGutters
          expanded={expanded === `panel${index}`}
          onChange={handleChange(`panel${index}`)}
          sx={{
            "&:before": { display: "none" },
            boxShadow: "none",
            "&:not(:last-child)": {
              borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
            },
            bgcolor: "transparent",
          }}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon sx={{ color: "white" }} />}
            aria-controls={`panel${index}-content`}
            id={`panel${index}-header`}
            sx={{
              minHeight: 56,
              "& .MuiSvgIcon-root": { color: "white" },
              "&.Mui-expanded": {
                minHeight: 56,
                bgcolor: "rgba(255, 255, 255, 0.1)",
              },
              "&:hover": { bgcolor: "rgba(255, 255, 255, 0.05)" },
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              {route.icon}
              <Typography
                component="span"
                sx={{ fontWeight: 500, color: "white" }}
              >
                {route.title}
              </Typography>
            </Box>
          </AccordionSummary>
          <AccordionDetails sx={{ padding: 0, bgcolor: "rgba(0, 0, 0, 0.1)" }}>
            {Array.isArray(route.children) &&
              route.children.map((child, childIndex) => {
                const isActive = pathName === child.path;
                return (
                  <Link
                    key={childIndex}
                    href={child.path}
                    style={{ textDecoration: "none" }}
                  >
                    <Box
                      sx={{
                        p: 2,
                        display: "flex",
                        alignItems: "center",
                        marginBottom: 0.5,
                        gap: 1,
                        color: isActive ? "white" : "inherit",
                        bgcolor: isActive ? "#77B254" : "transparent",
                        transition: "all 0.2s",
                        "&:hover": { bgcolor: "#77B254" },
                        "& .MuiSvgIcon-root": { color: "inherit" },
                      }}
                    >
                      {child.icon}
                      <Typography variant="body2">{child.title}</Typography>
                    </Box>
                  </Link>
                );
              })}
          </AccordionDetails>
        </Accordion>
      ))}
    </Box>
  );
};

export default SideBar;
