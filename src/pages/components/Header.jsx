import { GiHamburgerMenu } from "react-icons/gi";
import { MdOutlineNotificationsNone } from "react-icons/md";
import { CiUser } from "react-icons/ci";
import { IoMdArrowDropdown, IoMdLogOut } from "react-icons/io";
import { useState } from "react";
import { Link } from "react-router-dom";

export function Header({ showSidebar, setShowSidebar }) {
  const [showHeader, setShowHeader] = useState(false);

  return (
    <header className="fixed bg-white z-50 w-full text-primary flex justify-between items-center h-20 p-2 shadow-md">
      <div className="flex gap-5">
        <img
          src="http://portal.mksu.ac.ke/uploads/957beee9-25f3-4685-8bc0-3dc31ab280fc.png"
          alt=""
          className="w-12"
        />
        <div className="flex gap-1 items-center font-semibold text-xl">
          <GiHamburgerMenu
            className="cursor-pointer"
            onClick={() => setShowSidebar((prev) => !prev)}
          />
          <h1>Machakos University</h1>
        </div>
      </div>

      <div className="flex gap-2 h-full items-center">
        <div className="relative group cursor-pointer" title="notifications">
          <MdOutlineNotificationsNone className="text-2xl" />
          <span className="absolute top-0 right-0 flex items-center text-xs px-0.5 bg-secondary group-hover:bg-red-800 h-3 rounded-full text-white">
            0
          </span>
        </div>
        <div
          className="flex border-l border-black/30 pl-2 items-center group cursor-pointer"
          onClick={() => setShowHeader((prev) => !prev)}
        >
          <CiUser className="text-black/30 text-2xl mr-2 group-hover:bg-black/30 duration-200 rounded-full" />
          <span className="group-hover:scale-110">Hi, Kimani</span>
          <span>
            <IoMdArrowDropdown className="group-hover:scale-110 duration-200" />
          </span>
        </div>
      </div>

      {showHeader && (
        <ul className="absolute space-y-2 right-2 rounded-sm top-15 bg-white border border-black/30 text-black/80 py-2 px-4 shadow-lg [&>li]:cursor-pointer [&>li]:hover:text-primary">
          <li className="flex gap-1 items-center">
            <CiUser /> Profile
          </li>
          <li>
            <Link className="flex gap-1 items-center" to={"/"}>
              <IoMdLogOut /> Logout
            </Link>
          </li>
        </ul>
      )}
    </header>
  );
}
