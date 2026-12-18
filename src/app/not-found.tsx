import React from "react";
import error from "@public/assets/error.gif";
import Image from "next/image";
import Link from "next/link";

const NotFound = () => {
  return (
    <div className="h-screen flex flex-col items-center justify-center bg-gray-100 text-center p-6">
      <div>
        <Image
          src={error}
          alt="404 Error"
          width={300}
          height={300}
          className="mb-4"
        />
      </div>
      <h1 className="text-4xl font-bold text-gray-800 mb-2">
        404 Page Not Found
      </h1>
      <p className="text-gray-600 mb-4">
        Sorry, the page you are looking for does not exist.
      </p>
      <p className="text-gray-600">
        Please go back to the{" "}
        <Link href="/" className="text-blue-500 hover:underline">
          home page
        </Link>
        .
      </p>
    </div>
  );
};

export default NotFound;
