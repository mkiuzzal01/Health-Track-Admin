"use client";
import DataTable from "@/app/utils/Table/DataTable";
import React, { useState } from "react";
interface DataType {
  id: number;
  name: string;
  email: string;
  phone: string;
  address: string;
  specialty: string;
  date: string;
  password: string;
}

const columns= [
  { field: "id", headerName: "ID", width: 100 },
  { field: "name", headerName: "Name", width: 200 },
  { field: "email", headerName: "Email", width: 200 },
  { field: "phone", headerName: "Phone", width: 200 },
  { field: "address", headerName: "Address", width: 200 },
  { field: "specialty", headerName: "Specialty", width: 200 },
  { field: "date", headerName: "Joining Date", width: 200 },
  { field: "password", headerName: "Password", width: 200 },
];

const data: DataType[] = [
  {
    id: 1,
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "123-456-7890",
    address: "123 Main St",
    specialty: "Software Engineer",
    date: "2022-01-01",
    password: "password123",
  },
];
const Page = () => {
  const [items, setItem] = useState(data);

  // Handle Delete
  const handleDelete = (id: number) => {
    setItem(data.filter((item) => item.id !== id));
  };
  return (
    <DataTable
      rows={items}
      columns={columns}
      createPath="/create-doctor-profile"
      updatePath="doctors-list/update-doctor-profile"
      onDelete={handleDelete}
    />
  );
};

export default Page;
