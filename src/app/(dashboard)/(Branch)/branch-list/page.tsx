"use client";
import DataTable from "@/app/utils/Table/DataTable";
import { useState } from "react";

interface DataType {
  id: number;
  title: string;
  location: string;
}

const columns = [
  { field: "id", headerName: "ID", width: 70 },
  { field: "title", headerName: "Title", width: 200 },
  { field: "location", headerName: "Location", width: 200 },
];

const data: DataType[] = [
  { id: 1, title: "Dhamondi", location: "Headquarters" },
  { id: 2, title: "Ghulshan", location: "New York" },
  { id: 3, title: "Bannai", location: "San Francisco" },
  { id: 4, title: "Hippa", location: "London" },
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
      createPath="/create-branch"
      updatePath="branch-list/update-branch"
      onDelete={handleDelete}
    />
  );
};

export default Page;
