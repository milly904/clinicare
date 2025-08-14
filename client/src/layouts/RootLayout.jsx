import Contact from "@/components/Contact";
import Logo from "@/components/Logo"
import Nav from "@/components/Nav";
import { RiCopyrightFill } from "@remixicon/react";
import { NavLink, Outlet } from "react-router";


export default function RootLayout() {
  return (
   <div>
     <div className="fixed top-0 left-0 right-0 z-50 bg-white">
        <div className="container mx-auto py-5 px-4 flex justify-between items-center">
            <Logo/>
            <Nav />
          <button className="pr-8">Get Started</button>
        </div>
        </div>
        <Outlet/>
        <div className="container mx-auto py-5 px-4">
            {/* hr line css - divider */}
            <div className="divider"></div>
            <div className="flex justify-center md:justify-start">
                <RiCopyrightFill size={18}/>
                <span className="text-sm">{new Date().getUTCFullYear()} Clinicare. All rights reserved.
                </span>
            </div>
        </div>
   </div>
  );
}
