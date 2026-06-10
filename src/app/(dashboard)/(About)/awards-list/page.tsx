"use client";
import DataTable from "@/app/utils/Table/DataTable";
import React, { useState } from "react";

interface DataType {
  id: number;
  title: string;
  sub_title: string;
}

const columns = [
  { field: "id", headerName: "ID", width: 80 },
  { field: "title", headerName: "Title", width: 200 },
  { field: "sub_title", headerName: "Sub Title", width: 200 },
];

const data: DataType[] = [
  { id: 1, title: "Award 1", sub_title: "Sub Award 1 " },
  { id: 2, title: "Award 2", sub_title: "Sub Award 2" },
  { id: 3, title: "Award 3", sub_title: "Sub Award 3" },
];
const Page = () => {
  const [items, setItem] = useState(data);

  // Handle Delete
  const handleDelete = (id: number) => {
    setItem(items.filter((item) => item.id !== id));
  };
  return (
    <DataTable
      rows={data}
      columns={columns}
      createPath="/add-new-awards"
      updatePath="awards-list/update-award"
      onDelete={handleDelete}
    />
  );
};

export default Page;
