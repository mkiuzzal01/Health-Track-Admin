"use client";
import React, { useState } from "react";
import DataTable from "@/app/utils/Table/DataTable";

interface DataType {
  id: number;
  bloodType: string;
  total_donors: number;
  available_units: number;
  donation_info: string;
  branch_name: string[];
}

const itemFields: DataType[] = [
  {
    id: 1,
    bloodType: "A+",
    total_donors: 1000,
    available_units: 500,
    donation_info: "Criteria 1",
    branch_name: ["Branch A", "Branch B"],
  },
  {
    id: 2,
    bloodType: "B+",
    total_donors: 2000,
    available_units: 300,
    donation_info: "Criteria 2",
    branch_name: ["Branch A", "Branch C"],
  },
  {
    id: 3,
    bloodType: "AB+",
    total_donors: 1500,
    available_units: 400,
    donation_info: "Criteria 3",
    branch_name: ["Branch B", "Branch C"],
  },
];

// Define Table Columns
const itemColumns = [
  { field: "id", headerName: "ID", width: 100 },
  { field: "bloodType", headerName: "Blood Type", width: 150 },
  { field: "total_donors", headerName: "Total Donors", width: 150 },
  { field: "available_units", headerName: "Available Units", width: 150 },
  { field: "donation_info", headerName: "Donation Info", width: 200 },
  { field: "branch_name", headerName: "Branch Name", width: 200 },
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
      createPath="/add-blood-info"
      updatePath="blood-list/update-blood-info"
      onDelete={handleDelete}
    />
  );
};

export default Page;
