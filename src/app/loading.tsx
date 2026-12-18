import React from "react";
import loading from "@public/assets/medical-loading.gif";
import Image from "next/image";

const Loading = () => {
  return (
    <div className="h-screen flex items-center justify-center">
      <div className="text-center">
        <Image 
          src={loading} 
          alt="Loading animation" 
          width={200} 
          height={200} 
          className="mx-auto"
        />
        <p className="mt-4 text-gray-600 font-medium">Please wait</p>
      </div>
    </div>
  );
};

export default Loading;