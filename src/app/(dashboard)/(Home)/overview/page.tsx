"use client";
import React from "react";
import {
  Card,
  CardContent,
  CardHeader,
  Avatar,
  IconButton,
  LinearProgress,
} from "@mui/material";
import {
  Person,
  LocalHospital,
  Science,
  Bloodtype,
  MoreVert,
  ArrowUpward,
  ArrowDownward,
} from "@mui/icons-material";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
} from "recharts";
const patientData = [
  { month: "Jan", inPatients: 65, outPatients: 85 },
  { month: "Feb", inPatients: 75, outPatients: 90 },
  { month: "Mar", inPatients: 70, outPatients: 95 },
  { month: "Apr", inPatients: 80, outPatients: 88 },
  { month: "May", inPatients: 85, outPatients: 92 },
  { month: "Jun", inPatients: 78, outPatients: 86 },
];

const recentActivities = [
  {
    id: 1,
    type: "appointment",
    title: "New Patient Appointment",
    doctor: "Dr. Sarah Wilson",
    time: "10:00 AM",
    status: "Scheduled",
  },
  {
    id: 2,
    type: "surgery",
    title: "Emergency Surgery",
    doctor: "Dr. Michael Chen",
    time: "11:30 AM",
    status: "In Progress",
  },
  {
    id: 3,
    type: "lab",
    title: "Lab Results Ready",
    doctor: "Dr. Emily Brown",
    time: "2:00 PM",
    status: "Completed",
  },
];
const Page = () => {
  return (
    <div className="space-y-6 p-2">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-white">
          <CardContent>
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-500">Total Patients</p>
                <h3 className="text-2xl font-bold mt-1">1,284</h3>
                <div className="flex items-center mt-2 text-green-600 text-sm">
                  <ArrowUpward fontSize="small" />
                  <span>8.2%</span>
                </div>
              </div>
              <Avatar className="bg-blue-100 text-blue-600">
                <Person />
              </Avatar>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardContent>
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-500">Available Doctors</p>
                <h3 className="text-2xl font-bold mt-1">42</h3>
                <div className="flex items-center mt-2 text-green-600 text-sm">
                  <ArrowUpward fontSize="small" />
                  <span>4.5%</span>
                </div>
              </div>
              <Avatar className="bg-green-100 text-green-600">
                <LocalHospital />
              </Avatar>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardContent>
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-500">Lab Tests</p>
                <h3 className="text-2xl font-bold mt-1">156</h3>
                <div className="flex items-center mt-2 text-red-600 text-sm">
                  <ArrowDownward fontSize="small" />
                  <span>2.4%</span>
                </div>
              </div>
              <Avatar className="bg-purple-100 text-purple-600">
                <Science />
              </Avatar>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardContent>
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-500">Blood Availability</p>
                <h3 className="text-2xl font-bold mt-1">92%</h3>
                <div className="flex items-center mt-2 text-green-600 text-sm">
                  <ArrowUpward fontSize="small" />
                  <span>6.8%</span>
                </div>
              </div>
              <Avatar className="bg-red-100 text-red-600">
                <Bloodtype />
              </Avatar>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-white">
          <CardHeader title="Patient Statistics" />
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={patientData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <RechartsTooltip />
                  <Bar dataKey="inPatients" name="In Patients" fill="#77B254" />
                  <Bar
                    dataKey="outPatients"
                    name="Out Patients"
                    fill="#5A8E3A"
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardHeader
            title="Recent Activities"
            action={
              <IconButton>
                <MoreVert />
              </IconButton>
            }
          />
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-center gap-4 border-b pb-4"
                >
                  <Avatar
                    className={
                      activity.type === "appointment"
                        ? "bg-blue-100 text-blue-600"
                        : activity.type === "surgery"
                        ? "bg-red-100 text-red-600"
                        : "bg-green-100 text-green-600"
                    }
                  >
                    {activity.type === "appointment" ? (
                      <Person />
                    ) : activity.type === "surgery" ? (
                      <LocalHospital />
                    ) : (
                      <Science />
                    )}
                  </Avatar>
                  <div className="flex-1">
                    <h4 className="font-medium">{activity.title}</h4>
                    <p className="text-sm text-gray-500">{activity.doctor}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-gray-400">
                        {activity.time}
                      </span>
                      <span
                        className={`text-xs px-2 py-1 rounded-full
                        ${
                          activity.status === "Scheduled"
                            ? "bg-blue-100 text-blue-600"
                            : activity.status === "In Progress"
                            ? "bg-yellow-100 text-yellow-600"
                            : "bg-green-100 text-green-600"
                        }`}
                      >
                        {activity.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Department Status */}
        <div>
          <Card className="bg-white">
            <CardHeader title="Department Status" />
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium">Emergency Room</span>
                    <span className="text-sm text-gray-500">85%</span>
                  </div>
                  <LinearProgress
                    variant="determinate"
                    value={85}
                    color="error"
                  />
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium">ICU</span>
                    <span className="text-sm text-gray-500">65%</span>
                  </div>
                  <LinearProgress
                    variant="determinate"
                    value={65}
                    color="warning"
                  />
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium">General Ward</span>
                    <span className="text-sm text-gray-500">45%</span>
                  </div>
                  <LinearProgress
                    variant="determinate"
                    value={45}
                    color="success"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        {/* Packages Status */}
        <div>
          <Card className="bg-white">
            <CardHeader title="Packages Status" />
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium">Available</span>
                    <span className="text-sm text-gray-500">85%</span>
                  </div>
                  <LinearProgress
                    variant="determinate"
                    value={85}
                    color="success"
                  />
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium">Booked</span>
                    <span className="text-sm text-gray-500">65%</span>
                  </div>
                  <LinearProgress
                    variant="determinate"
                    value={65}
                    color="warning"
                  />
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium">General Ward</span>
                    <span className="text-sm text-gray-500">45%</span>
                  </div>
                  <LinearProgress
                    variant="determinate"
                    value={45}
                    color="success"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Page;
