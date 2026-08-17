import { MdOutlineDashboard } from "react-icons/md";
import {
  RiGlobalLine,
  RiMessage2Line,
  RiGovernmentFill,
  RiBookOpenLine,
  RiFolderOpenLine,
  RiBankLine,
  RiCalendarLine,
  RiClipboardLine,
  RiQuestionFill,
  RiFeedbackLine,
  RiQuestionLine,
  RiCustomerService2Fill,
} from "react-icons/ri";
import { Link, NavLink } from "react-router-dom";
import { FaAngleRight } from "react-icons/fa6";
import { useState } from "react";

import { DropdownLink } from "../../utils/DropdownLink";

export function Sidebar({ showSidebar, setShowSidebar }) {
  const [openMenu, setOpenMenu] = useState("");

  return (
    <aside
      className={`fixed text-white top-15 bg-primary h-[calc(100ch-5rem)] ${showSidebar ? "w-55" : "w-15"} z-40`}
    >
      <div className="flex flex-col mt-2 mb-5 [&>a]:relative [&>a]:cursor-pointer [&>a]:hover:bg-secondary/90 [&>a]:py-1.5 text-sm [&>a]:border-b [&>a]:hover:border-l-tab [&>a]:border-l-primary [&>a]:border-l-4 [&>a]:border-white/10 [&>a]:[&>span]:text-lg [&>a]:flex [&>a]:gap-2 [&>a]:pl-3">
        <NavLink
          to={"/Home/StudentDashboard"}
          className={({ isActive }) =>
            isActive ? "bg-secondary/90 border-l-tab" : ""
          }
        >
          <span>
            <MdOutlineDashboard />
          </span>
          {showSidebar && <p>Dashboard</p>}
        </NavLink>

        <DropdownLink
          openMenu={openMenu}
          setOpenMenu={setOpenMenu}
          showSidebar={showSidebar}
          setShowSidebar={setShowSidebar}
          LinkName={"Socials"}
          links={[
            { name: "News", to: "/Socials/news" },
            { name: "Events", to: "/Socials/Events" },
            
          ]}
        />

        <NavLink
          to={"/Message"}
          className={({ isActive }) =>
            isActive ? "bg-secondary/90 border-l-4 border-l-tab" : ""
          }
        >
          <span>
            <RiMessage2Line />
          </span>
          {showSidebar && <p>Message</p>}
        </NavLink>

        {/* dummy link */}
        <DropdownLink
          openMenu={openMenu}
          setOpenMenu={setOpenMenu}
          showSidebar={showSidebar}
          setShowSidebar={setShowSidebar}
          LinkName={"Admission"}
          links={[
            { name: "Reporting", to: "/Admission/Reporting" },
            { name: "Hostel Booking", to: "/Admission/Hostelbooking" },
            { name: "Clearance", to: "/Admission/Clearance" },
            { name: "Deferment", to: "/Admission/Deferment" },
          ]}
        />

        <NavLink
          to={"/Academic/Schedule"}
          className={({ isActive }) =>
            isActive ? "bg-secondary/90 border-l-4 border-l-tab" : ""
          }
        >
          <span>
            <RiBookOpenLine />
          </span>
          {showSidebar && <p>Academic</p>}
        </NavLink>
        
        <NavLink
          to={"/Repository"}
          className={({ isActive }) =>
            isActive ? "bg-secondary/90 border-l-4 border-l-tab" : ""
          }
        >
          <span>
            <RiFolderOpenLine />
          </span>
          {showSidebar && <p>Repositories</p>}
        </NavLink>
        <NavLink
          to={"/financials"}
          className={({ isActive }) =>
            isActive ? "bg-secondary/90 border-l-4 border-l-tab" : ""
          }
        >
          <span>
            <RiBankLine />
          </span>
          {showSidebar && <p>Financials</p>}
        </NavLink>
        <NavLink
          to={"/Timetable"}
          className={({ isActive }) =>
            isActive ? "bg-secondary/90 border-l-4 border-l-tab" : ""
          }
        >
          <span>
            <RiCalendarLine />
          </span>
          {showSidebar && <p>Timetable</p>}
        </NavLink>

        <NavLink
          to={"/onlinesurvey/OnlineSurvey"}
          className={({ isActive }) =>
            isActive ? "bg-secondary/90 border-l-4 border-l-tab" : ""
          }
        >
          <span>
            <RiClipboardLine />
          </span>
          {showSidebar && <p>Online Survey</p>}
        </NavLink>
        <NavLink
          to={"/Evaluation/Evaluation"}
          className={({ isActive }) =>
            isActive ? "bg-secondary/90 border-l-4 border-l-tab" : ""
          }
        >
          <span>
            <RiQuestionFill />
          </span>
          {showSidebar && <p>Evaluations</p>}
        </NavLink>
        <NavLink
          to={"/Complaints"}
          className={({ isActive }) =>
            isActive ? "bg-secondary/90 border-l-4 border-l-tab" : ""
          }
        >
          <span>
            <RiFeedbackLine />
          </span>
          {showSidebar && <p>Complaints</p>}
        </NavLink>
        <NavLink
          to={"/FAQs"}
          className={({ isActive }) =>
            isActive ? "bg-secondary/90 border-l-4 border-l-tab" : ""
          }
        >
          <span>
            <RiQuestionLine />
          </span>
          {showSidebar && <p>FAQs</p>}
        </NavLink>
        <NavLink
          to={"/VirtualAssistant"}
          className={({ isActive }) =>
            isActive ? "bg-secondary/90 border-l-4 border-l-tab" : ""
          }
        >
          <span>
            <RiCustomerService2Fill />
          </span>
          {showSidebar && <p>Virtual assistant</p>}
        </NavLink>
      </div>
      <p className="text-[10px] text-center">
        ©2026 - ABNO Softwares International
      </p>
    </aside>
  );
}
