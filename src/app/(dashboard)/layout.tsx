"use client";
import React, { ReactNode, useState } from "react";
import { IconButton, useMediaQuery } from "@mui/material";
import { Close } from "@mui/icons-material";
import Link from "next/link";
import SaidBar from "../components/SaidBar/SaidBar";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const isMobile = useMediaQuery("(max-width: 868px)");

  return (
    <div className="min-h-screen bg-gray-200">
      {/* Mobile Sidebar Overlay */}
      {isMobile && sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 h-full bg-gray-600 shadow-lg z-30
          transition-transform duration-300 ease-in-out
          ${
            isMobile
              ? sidebarOpen
                ? "translate-x-0"
                : "-translate-x-full"
              : "translate-x-0"
          }
          flex flex-col
          ${isMobile ? "w-72" : "w-80"}
        `}
      >
        {/* Logo Section */}
        <div className="h-16 flex items-center justify-between px-4 border-b">
          <Link
            href="/overview"
            className="flex-shrink-0 group transition-transform duration-300 hover:scale-105"
          >
            <h1 className="text-2xl font-bold tracking-tight">
              <span className="text-[#77B254] group-hover:text-[#5A8E3A]">
                Health
              </span>
              <span className="text-white">Track</span>
            </h1>
          </Link>
          {isMobile && (
            <IconButton onClick={() => setSidebarOpen(false)} size="small">
              <Close className="text-[#ffff]" />
            </IconButton>
          )}
        </div>

        {/* Sidebar Content */}
        <div className="flex-1 overflow-y-auto">
          <SaidBar />
        </div>
      </aside>

      {/* Main Content */}
      <div
        className={`
          flex flex-col min-h-screen
          ${isMobile ? "" : "ml-80"}
          transition-margin duration-300 ease-in-out
        `}
      >
        {/* Navbar */}
        <Navbar setSidebarOpen={setSidebarOpen} isMobile={isMobile} />
        {/* Page Content */}
        <main className="flex-1 p-2">
          <div>{children}</div>
        </main>

        {/* Footer */}
        <footer>
          <Footer />
        </footer>
      </div>
    </div>
  );
};

export default Layout;
