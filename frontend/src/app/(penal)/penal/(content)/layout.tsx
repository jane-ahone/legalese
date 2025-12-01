"use client";
import SidebarMain from "@/components/organisms/layout/Sidebar/Sidebar";
import Header from "@/components/organisms/layout/Headers/CategoryHeader/header";
import { useState, useEffect } from "react";

export default function SidebarLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Close sidebar when clicking outside on mobile
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsSidebarOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // // Prevent body scroll when sidebar is open on mobile
  // useEffect(() => {
  //   if (isSidebarOpen) {
  //     document.body.style.overflow = "hidden";
  //   } else {
  //     document.body.style.overflow = "unset";
  //   }

  //   // Cleanup on unmount
  //   return () => {
  //     document.body.style.overflow = "unset";
  //   };
  // }, [isSidebarOpen]);

  return (
    <div className="px-6 pt-6">
      <Header IsMenuPresentOnDesktop={false} setIsOpen={setIsSidebarOpen} />

      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-[#000000cf] bg-opacity-50 z-40 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <main className="md:grid grid-cols-[0.4fr_1fr] md:min-h-screen">
        <SidebarMain
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />
        <div className="md:ml-0">{children}</div>
      </main>
    </div>
  );
}
