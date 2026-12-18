"use client";
import DataTable from "@/app/utils/Table/DataTable";
import React, { useState } from "react";

interface DataType {
  id: number;
  category: string;
  sub_category: string;
}

const itemFields: DataType[] = [
  { id: 1, category: "Cardiology", sub_category: "Heart Disease" },
  { id: 2, category: "Cardiology", sub_category: "High Blood Pressure" },
  { id: 3, category: "Cardiology", sub_category: "Coronary Artery Disease" },
];

// Define Table Columns
const itemColumns = [
  { field: "id", headerName: "ID", width: 80 },
  { field: "category", headerName: "Category", width: 150 },
  { field: "sub_category", headerName: "Sub Category", width: 150 },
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
      createPath="/add-category"
      updatePath="category-list/update-category"
      onDelete={handleDelete}
    />
  );
};

export default Page;
