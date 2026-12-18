"use client";
import DataTable from "@/app/utils/Table/DataTable";
import React, { useState } from "react";
interface DataType {
  id: number;
  text_name: string;
  branch: string[];
  laboratory_head: string;
  email: string;
  contact: number;
  about: string;
}

const itemFields: DataType[] = [
  {
    id: 1,
    text_name: "Trusty 1",
    branch: ["Healthcare", "Hospitality"],
    laboratory_head: "Dr. Ashley Johnson",
    email: "john.ashley@example.com",
    contact: 1234567890,
    about: "Trusty 1 is a leading hospitality company.",
  },
  {
    id: 2,
    text_name: "Trusty 2",
    branch: ["Education", "Healthcare"],
    laboratory_head: "Dr. Michael Smith",
    email: "michael.smith@example.com",
    contact: 9876543210,
    about: "Trusty 2 is a leading education company.",
  },
];

// Define Table Columns
const itemColumns = [
  { field: "id", headerName: "ID", width: 100 },
  { field: "text_name", headerName: "Text Name", width: 200 },
  { field: "branch", headerName: "Branch", width: 200 },
  { field: "laboratory_head", headerName: "Laboratory Head", width: 200 },
  { field: "email", headerName: "Email", width: 200 },
  { field: "contact", headerName: "Contact", width: 200 },
  { field: "about", headerName: "About", width: 400 },
];
const Page = () => {
  const [items, setItem] = useState(itemFields);

  // Handle Delete
  const handleDelete = (id: number) => {
    setItem(items.filter((item) => item.id !== id));
  };

  return (
    <DataTable
      rows={items}
      columns={itemColumns}
      createPath="/add-Test-info"
      updatePath="test-list/update-test-info"
      onDelete={handleDelete}
    />
  );
};

export default Page;
