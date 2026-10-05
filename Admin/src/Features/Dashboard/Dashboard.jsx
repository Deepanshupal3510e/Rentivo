import React from "react";
import Nav from "./components/Nav/Nav";
import Menu from "./components/Menu/Menu";
import { Outlet } from "react-router-dom";

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-main hide-scrollbar">

      {/* Top Navbar */}
      <header className="sticky top-0 z-50">
        <Nav />
      </header>

      {/* Dashboard Layout */}
      <div className="flex w-full min-h-[calc(100vh-64px)]">

        {/* Sidebar */}
        <aside className="hidden lg:block w-64 xl:w-72 shrink-0 border-r border-gray-200 bg-white">
          <div className="sticky top-16 h-[calc(100vh-64px)] hide-scrollbar overflow-y-auto">
            <Menu />
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-w-0 bg-main hide-scrollbar">
          <div className="w-full min-h-full hide-scrollbar">
            <Outlet />
          </div>
        </main>

      </div>
    </div> 
  );
};

export default Dashboard;