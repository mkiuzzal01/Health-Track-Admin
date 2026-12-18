"use client";
import React, { useState } from "react";
import DataTable from "@/app/utils/Table/DataTable";

interface DataType {
  id: number;
  date: string;
  sub_titles: string;
}

const itemFields: DataType[] = [
  { id: 1, date: "Date 1", sub_titles: "Sub Title 1" },
  { id: 2, date: "Date 2", sub_titles: "Sub Title 2" },
];

// Define Table Columns
const itemColumns = [
  { field: "id", headerName: "ID", width: 80 },
  { field: "date", headerName: "Date", width: 200 },
  { field: "sub_titles", headerName: "Sub Titles", width: 200 },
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
      createPath="/add-gallery-image"
      updatePath="gallery-image-list/update-gallery-image"
      onDelete={handleDelete}
    />
  );
};

export default Page;
