import React from "react";
import Logo from "./Logo";
import { NavLink } from "react-router";
// import { menuLinks, manageLinks, settingLinks } from "@/utils/constants";
import Logout from "./Logout";

export default function Sidebar() {
  return (
    <div className="container mx-auto py-5 px-4">
      <div className="pb-6">
        {" "}
        <Logo />
      </div>
      <div className="overflow-y-auto h-[calc(100vh-150px)]">
        {/* navLinks */}
        <nav className="flex flex-col gap-6">
          <div className="flex flex-col gap-4 justify-center">
            <h1 className="text-zinc-600 font-semibold">Menu</h1>
            {/* {menuLinks.map((item) => (
              <NavLink
                key={item.id}
                to={item.path}
                className={({ isActive }) =>
                  isActive
                    ? "text-blue-500 font-bold bg-blue-100 rounded-full py-2 px-8"
                    : "text-black"
                }
              >
                <div className="flex gap-4">
                  <item.icon />
                  {item.name}
                </div>
              </NavLink>
            ))} */}
          </div>
          <div className="flex flex-col gap-4 justify-center">
            <h1 className="text-zinc-600 font-semibold">Management</h1>
            {/* {manageLinks.map((item) => (
              <NavLink
                key={item.id}
                to={item.path}
                className={({ isActive }) =>
                  isActive
                    ? "text-blue-500 font-bold bg-blue-100 rounded-full py-2 px-8"
                    : "text-black"
                }
              >
                <div className="flex gap-4">
                  <item.icon />
                  {item.name}
                </div>
              </NavLink>
            ))} */}
          </div>
          <div className="flex flex-col gap-4 justify-center">
            <h1 className="text-zinc-600 font-semibold">Setting</h1>
            {/* {settingLinks.map((item) => (
              <NavLink
                key={item.id}
                to={item.path}
                className={({ isActive }) =>
                  isActive
                    ? "text-blue-500 font-bold bg-blue-100 rounded-full py-2 px-8"
                    : "text-black"
                }
              >
                <div className="flex gap-4">
                  <item.icon />
                  {item.name}
                </div>
              </NavLink>
            ))} */}
          </div>
        </nav>
      </div>
      <Logout />
    </div>
  );
}
