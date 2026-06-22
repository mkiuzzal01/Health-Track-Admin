"use client";
import DataTable from "@/app/utils/Table/DataTable";
import React, { useState } from "react";

type DataType = {
  id: number;
  date: string;
  description: string;
};

const itemFields: DataType[] = [
  { id: 1, date: "2022-01-01", description: "New Trusty Profile Created" },
  { id: 2, date: "2022-01-02", description: "Trusty Profile Updated" },
  { id: 3, date: "2022-01-03", description: "Trusty Profile Deleted" },
];

// Define Table Columns
const itemColumns  = [
  { field: "id", headerName: "ID", width: 100 },
  { field: "date", headerName: "Date", width: 200 },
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
      createPath="/add-child-age-care-info"
      updatePath="child-age-care-info-list/update-age-care-info"
      onDelete={handleDelete}
    />
  );
};

export default Page;
