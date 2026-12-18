"use client";
import React, { useState } from "react";
import DataTable from "@/app/utils/Table/DataTable";

interface DataType {
  id: number;
  title: string;
  area: string;
  department: string;
  recruiting: string;
}

const itemFields: DataType[] = [
  {
    id: 1,
    title: "Trusty 1",
    area: "Area 1",
    department: "Department 1",
    recruiting: "Recruiting 1",
  },
  {
    id: 2,
    title: "Trusty 2",
    area: "Area 2",
    department: "Department 2",
    recruiting: "Recruiting 2",
  },
  {
    id: 3,
    title: "Trusty 3",
    area: "Area 3",
    department: "Department 3",
    recruiting: "Recruiting 3",
  },
];

// Define Table Columns
const itemColumns = [
  { field: "id", headerName: "ID", width: 70 },
  { field: "title", headerName: "Title", width: 200 },
  { field: "area", headerName: "Area", width: 100 },
  { field: "department", headerName: "Department", width: 150 },
  { field: "recruiting", headerName: "Recruiting", width: 150 },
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
      title="Circular List"
      createPath="/add-new-recruiting"
      updatePath="circular-list/update-circular"
      onDelete={handleDelete}
    />
  );
};

export default Page;
