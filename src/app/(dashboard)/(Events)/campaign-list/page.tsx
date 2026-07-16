"use client";
import React, { useState } from "react";
import DataTable from "@/app/utils/Table/DataTable";

interface DataType {
  id: number;
  campaign_name: string;
  department: string;
  sub_title: string;
  start_date: string;
  end_date: string;
  description: string;
}

const itemFields: DataType[] = [
  {
    id: 1,
    campaign_name: "Marketing Campaign",
    department: "Marketing",
    sub_title: "Sales Booster",
    start_date: "2022-01-01",
    end_date: "2022-12-31",
    description: "Boost sales by 15%.",
  },
  {
    id: 2,
    campaign_name: "Financial Campaign",
    department: "Finance",
    sub_title: "Budget Optimization",
    start_date: "2022-02-01",
    end_date: "2022-12-31",
    description: "Optimize your budget by 20%.",
  },
];

// Define Table Columns
const itemColumns = [
  { field: "id", headerName: "ID", width: 80 },
  { field: "campaign_name", headerName: "Campaign Name", width: 150 },
  { field: "department", headerName: "Department", width: 150 },
  { field: "sub_title", headerName: "Sub Title", width: 150 },
  { field: "start_date", headerName: "Start Date", width: 150 },
  { field: "end_date", headerName: "End Date", width: 150 },
  { field: "description", headerName: "Description", width: 150 },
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
      createPath="/add-new-campaign"
      updatePath="campaign-list/update-campaign"
      onDelete={handleDelete}
    />
  );
};

export default Page;
