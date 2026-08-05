"use client";
import DataTable from "@/app/utils/Table/DataTable";
import React, { useState } from "react";

type DataType = {
  id: number;
  lab_partner: string;
  location: string;
};

const itemFields: DataType[] = [
  {
    id: 1,
    lab_partner: "John Doe",
    location: "john.doe@example.com",
  },
  {
    id: 2,
    lab_partner: "Jane Smith",
    location: "jane.smith@example.com",
  },
];

// Define Table Columns
const itemColumns = [
  { field: "id", headerName: "ID", width: 80 },
  { field: "lab_partner", headerName: "Lab Partners", width: 150 },
  { field: "location", headerName: "Location", width: 100, },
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
      createPath="/add-lab-partner"
      updatePath="lab-partner-list/update-lab-info"
      onDelete={handleDelete}
    />
  );
};

export default Page;
