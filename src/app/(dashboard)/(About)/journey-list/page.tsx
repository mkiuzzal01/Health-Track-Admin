"use client";
import React, { useState } from "react";
import DataTable from "@/app/utils/Table/DataTable";

interface DataType {
  id: number;
  title: string;
  description: string;
}

const itemFields: DataType[] = [
  {
    id: 1,
    title: "John Doe",
    description: "Software Engineer",
  },
  {
    id: 2,
    title: "Jane Doe",
    description: "Product Manager",
  },
  {
    id: 3,
    title: "Alice Doe",
    description: "Marketing Manager",
  },
];

// Define Table Columns
const itemColumns = [
  { field: "id", headerName: "ID", width: 100 },
  { field: "title", headerName: "Name", width: 200 },
  { field: "description", headerName: "Description", width: 200 },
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
      createPath="/add-journey"
      updatePath="journey-list/update-journey"
      onDelete={handleDelete}
    />
  );
};

export default Page;
