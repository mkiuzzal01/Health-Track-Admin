"use client";
import React, { useState } from "react";
import DataTable from "@/app/utils/Table/DataTable";

interface DataType {
  id: number;
  name: string;
  age: number;
  email: string;
  phone: number;
  address: string;
  gender: string;
  occupation: string;
}

const itemFields: DataType[] = [
  {
    id: 1,
    name: "John Doe",
    age: 30,
    email: "john.doe@example.com",
    phone: 1234567890,
    address: "123 Main St",
    gender: "Male",
    occupation: "Software Engineer",
  },
  {
    id: 2,
    name: "Jane Smith",
    age: 28,
    email: "jane.smith@example.com",
    phone: 9876543210,
    address: "456 Elm St",
    gender: "Female",
    occupation: "Product Manager",
  },
  {
    id: 3,
    name: "Emily Johnson",
    age: 35,
    email: "emily.j@example.com",
    phone: 5647382910,
    address: "789 Pine St",
    gender: "Female",
    occupation: "HR Manager",
  },
  {
    id: 4,
    name: "Michael Brown",
    age: 40,
    email: "michael.b@example.com",
    phone: 6758493021,
    address: "321 Oak St",
    gender: "Male",
    occupation: "Marketing Manager",
  },
];

// Define Table Columns
const itemColumns = [
  { field: "id", headerName: "ID", width: 80 },
  { field: "name", headerName: "Name", width: 150 },
  { field: "age", headerName: "Age", width: 100 },
  { field: "email", headerName: "Email", width: 200 },
  { field: "phone", headerName: "Phone", width: 150 },
  { field: "address", headerName: "Address", width: 200 },
  { field: "gender", headerName: "Gender", width: 120 },
  { field: "occupation", headerName: "Occupation", width: 180 },
];

const Page = () => {
  const [items, setItem] = useState(itemFields);

  // Handle Delete
  const handleDelete = (id: number) => {
    console.log(id);
    setItem(items.filter((item) => item.id !== id));
  };

  return (
    <DataTable
      rows={items}
      columns={itemColumns}
      title="Trusty List"
      createPath="/create-trusty-profile"
      updatePath="trusty-list/update-trusty-profile"
      onDelete={handleDelete}
    />
  );
};

export default Page;
