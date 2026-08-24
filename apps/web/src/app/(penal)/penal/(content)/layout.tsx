"use client";
import Header from "@/components/ui/layout/Header/HeaderLanding";
import NavigationSidebar from "@/components/ui/layout/Sidebar";
import { NavItem } from "@/types/types";
import { useState, useEffect } from "react";

export default function SidebarLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const defaultHeaderOptions: NavItem[] = [
    { id: "./labour", label: "Labour Code", isLink: true },
    { id: "./criminal", label: "Criminal Procedure Code", isLink: true },
  ];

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

  return (
    <div>
      <Header
        options={defaultHeaderOptions}
        isHeaderFixed={false}
        isHeaderSticky={true}
        addCustomSidebar={true}
        isCustomSidebarOpen={isSidebarOpen}
        setIsCustomSidebarOpen={setIsSidebarOpen}
      />

      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-[#000000dc] backdrop-blur-xs bg-opacity-50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <main className="lg:flex lg:min-h-screen">
        {/*Sidebar - Closed on mobile and tablet */}
        <div className="lg:hidden">
          <NavigationSidebar
            isOpen={isSidebarOpen}
            closeSidebar={() => setIsSidebarOpen(false)}
          />
        </div>

        {/*Sidebar - Always open on desktop */}
        <div className="hidden lg:block">
          <NavigationSidebar
            isOpen={true}
            closeSidebar={() => setIsSidebarOpen(false)}
          />
        </div>

        <div className="md:ml-0 w-full">{children}</div>
      </main>
    </div>
  );
}
