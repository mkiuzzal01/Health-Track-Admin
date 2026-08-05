"use client";
import DataTable from "@/app/utils/Table/DataTable";
import { useState } from "react";

interface DataType {
  id: number;
  package_name: string;
  package_price: number;
  discount_package: number;
  include_test: string[];
  category: string;
  sub_category: string;
  sample_type: string;
  lab_partner: string[];
  duration: string;
  gender: string;
  age_range: string;
  short_description: string;
  description: string;
  additional_info: string;
  package_image: string;
}

const columns = [
  { field: "id", headerName: "ID", width: 80 },
  { field: "package_name", headerName: "Package Name", width: 150 },
  { field: "package_price", headerName: "Package Price", width: 150 },
  { field: "discount_package", headerName: "Discount Package", width: 150 },
  { field: "include_test", headerName: "Include Test", width: 150 },
  { field: "category", headerName: "Category", width: 150 },
  { field: "sub_category", headerName: "Sub Category", width: 150 },
  { field: "sample_type", headerName: "Sample Type", width: 150 },
  { field: "lab_partner", headerName: "Lab Partner", width: 150 },
  { field: "duration", headerName: "Duration", width: 150 },
  { field: "gender", headerName: "Gender", width: 150 },
  { field: "age_range", headerName: "Age Range", width: 150 },
  { field: "short_description", headerName: "Short Description", width: 150 },
  { field: "description", headerName: "Description", width: 150 },
];

const itemFields: DataType[] = [
  {
    id: 1,
    package_name: "Package 1",
    package_price: 100,
    discount_package: 10,
    include_test: ["Blood Test"],
    category: "Life Style",
    sub_category: "Organ",
    sample_type: "Blood",
    lab_partner: ["Lab 1"],
    duration: "1 day",
    gender: "Male",
    age_range: "18-40",
    short_description: "Short Description 1",
    description: "Description 1",
    additional_info: "Additional Info 1",
    package_image: "image1.jpg",
  },
];

const Page = () => {
  const [items, setItems] = useState(itemFields);

  const handleDelete = (id: number) => {
    setItems(items.filter((item) => item.id !== id));
  };

  return (
    <DataTable
      rows={items}
      columns={columns}
      createPath="/create-health-package"
      updatePath="health-package-list/update-health-package"
      onDelete={handleDelete}
    />
  );
};

export default Page;
