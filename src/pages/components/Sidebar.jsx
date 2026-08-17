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
import { Link, NavLink, useLocation } from "react-router-dom";
import { FaAngleRight } from "react-icons/fa6";
import { useState } from "react";

export function Sidebar({ showSidebar, setShowSidebar }) {
  const [openMenu, setOpenMenu] = useState("");
  const location = useLocation();
  const socialsActive = location.pathname.startsWith("/Socials");
  const admissionActive = location.pathname.startsWith("/Admission");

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

        <NavLink
          to={""}
          className={`${socialsActive || openMenu === "socials" ? "bg-secondary/90 border-l-4 border-l-tab" : ""} group`}
          onClick={() => {
            openMenu === "socials" ? setOpenMenu(null) : setOpenMenu("socials");
            setShowSidebar(true);
            setOpenMenu("socials");
          }}
        >
          <span>
            <RiGlobalLine />
          </span>
          {showSidebar && (
            <>
              <p>Socials</p>
              <span>
                <FaAngleRight
                  className={`text-xs absolute right-4 top-2 group-hover:rotate-90 ${openMenu === "socials" && "rotate-90"} transition-transform duration-100`}
                />
              </span>
            </>
          )}
        </NavLink>
        {openMenu === "socials" && showSidebar ? (
          <div className="pl-10 [&>a]:py-1.5 flex flex-col [&>a]:cursor-pointer [&>a]:hover:font-normal bg-red-700/70 [&>a]:text-xs [&>a]:font-extralight">
            <Link to={"/Socials/news"}>News</Link>
            <Link to={"/Socials/Events"}>Events</Link>
          </div>
        ) : (
          ""
        )}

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

        <NavLink
          to={""}
          className={`${openMenu === "admission" || admissionActive ? "bg-secondary/90 border-l-4 border-l-tab" : ""} group`}
          onClick={() => {
            openMenu === "admission"
              ? setOpenMenu(null)
              : setOpenMenu("admission");
            setShowSidebar(true);
            setOpenMenu("admission");
          }}
        >
          <span>
            <RiGovernmentFill />
          </span>
          {showSidebar && (
            <>
              <p>Admission</p>{" "}
              <span>
                <FaAngleRight
                  className={`text-xs absolute right-4 top-2 group-hover:rotate-90 ${openMenu === "admission" && "rotate-90"} transition-transform duration-100`}
                />
              </span>
            </>
          )}
        </NavLink>
        {openMenu === "admission" && showSidebar ? (
          <div className="pl-10 [&>a]:py-1.5 flex flex-col [&>a]:cursor-pointer bg-red-700/70 [&>a]:text-xs [&>a]:font-extralight [&>a]:hover:font-normal">
            <Link to={"/Admission/Reporting"}>Reporting</Link>
            <Link to={"/Admission/Hostelbooking"}>Hostel Booking</Link>
            <Link to={"/Admission/Clearance"}>Clearance</Link>
            <Link to={"/Admission/Deferment"}>Deferment</Link>
          </div>
        ) : (
          ""
        )}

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
