"use client";
import DataTable from "@/app/utils/Table/DataTable";
import { useState } from "react";

interface DataType {
  id: number;
  medicine_name: string;
  expire_date: string;
  email_of_pharmacist: string;
  contact: string;
  branch: string;
  location: string;
  about: string;
  facilities: string;
}

const columns = [
  { field: "id", headerName: "SL", width: 70 },
  { field: "medicine_name", headerName: "Medicine Name", width: 200 },
  { field: "expire_date", headerName: "Expire Date", width: 150 },
  {
    field: "email_of_pharmacist",
    headerName: "Email of Pharmacist",
    width: 250,
  },
  { field: "contact", headerName: "Contact", width: 150 },
  { field: "branch", headerName: "Branch", width: 150 },
  { field: "location", headerName: "Location", width: 150 },
  { field: "about", headerName: "About", width: 250 },
];

const data: DataType[] = [
  {
    id: 1,
    medicine_name: "Medicine 1",
    expire_date: "2022-12-31",
    email_of_pharmacist: "email@example.com",
    contact: "1234567890",
    branch: "Branch 1",
    location: "Location 1",
    about: "About medicine 1",
    facilities: "Facilities 1",
  },
];

const Page = () => {
  const [items, setItem] = useState(data);

  // Handle Delete
  const handleDelete = (id: number) => {
    setItem(items.filter((item) => item.id !== id));
  };
  return (
    <DataTable
      rows={items}
      columns={columns}
      createPath="/add-medicine-info"
      updatePath="medicine-list/update-medicine-info"
      onDelete={handleDelete}
    />
  );
};

export default Page;
