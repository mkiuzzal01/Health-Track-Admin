"use client";
import DataTable from "@/app/utils/Table/DataTable";
import React, { useState } from "react";

interface DataType {
  id: number;
  department: string;
  head_of_department: string;
  email_of_department: string;
  contact_number: string;
  location: string;
  about_of_department: string;
  facilities: string;
}

const columns = [
  { field: "id", headerName: "ID", width: 80 },
  { field: "department", headerName: "Department", width: 150 },
  { field: "head_of_department", headerName: "Head of Department", width: 200 },
  {
    field: "email_of_department",
    headerName: "Email of Department",
    width: 250,
  },
  { field: "contact_number", headerName: "Contact Number", width: 150 },
];

const itemFields: DataType[] = [
  {
    id: 1,
    department: "Department 1",
    head_of_department: "Head 1",
    email_of_department: "email@example.com",
    contact_number: "1234567890",
    location: "Location 1",
    about_of_department: "About of Department 1",
    facilities: "Facilities 1",
  },
];
const Page = () => {
  const [items, setItem] = useState(itemFields);

  // Handle Delete
  const handleDelete = (id: number) => {
    setItem(itemFields.filter((item) => item.id !== id));
  };

  return (
    <DataTable
      title="Department information list"
      rows={items}
      columns={columns}
      createPath="/add-department-info"
      updatePath="department-list/update-department"
      onDelete={handleDelete}
    />
  );
};

export default Page;
