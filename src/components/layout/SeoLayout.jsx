import React from "react";
import { Outlet } from "react-router-dom";
import SeoNavbar from "./SeoNavbar";
import LocalFooter from "./LocalFooter";

export default function SeoLayout() {
  return (
    <div className="min-h-screen bg-[#0B0B0B] text-[#F2F2F2] font-sans">
      <SeoNavbar />
      <main>
        <Outlet />
      </main>
      <LocalFooter />
    </div>
  );
}