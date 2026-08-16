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

export function Sidebar({ showSidebar, children }) {
  return (
    <div className="relative flex">
      <div className={`${showSidebar ? "w-48" : "w-13"} bg-white z-10`}>
        <div className="fixed text-white top-20 bg-primary h-full w-[inherit]">
          <div className={`absolute w-full -top-18 ${showSidebar && "pl-5"}`}>
            <img
              src="http://portal.mksu.ac.ke/uploads/957beee9-25f3-4685-8bc0-3dc31ab280fc.png"
              alt=""
              className="w-12"
            />
          </div>

          <div className="flex flex-col mt-2 mb-5 [&>a]:relative [&>a]:cursor-pointer [&>a]:hover:bg-secondary/90 [&>a]:py-1.5 text-sm [&>a]:border-b [&>a]:hover:border-l-tab [&>a]:border-l-primary [&>a]:border-l-4 [&>a]:border-white/10 [&>a]:[&>span]:text-lg [&>a]:flex [&>a]:gap-2 [&>a]:pl-3">
            <a>
              <span>
                <MdOutlineDashboard />
              </span>
              {showSidebar && <p>Dashboard</p>}
            </a>
            <a>
              <span>
                <RiGlobalLine />
              </span>
              {showSidebar && <p>Socials</p>}
            </a>
            <a>
              <span>
                <RiMessage2Line />
              </span>
              {showSidebar && <p>Message</p>}
            </a>
            <a>
              <span>
                <RiGovernmentFill />
              </span>
              {showSidebar && <p>Admission</p>}
            </a>
            <a>
              <span>
                <RiBookOpenLine />
              </span>
              {showSidebar && <p>Academic</p>}
            </a>
            <a>
              <span>
                <RiFolderOpenLine />
              </span>
              {showSidebar && <p>Repositories</p>}
            </a>
            <a>
              <span>
                <RiBankLine />
              </span>
              {showSidebar && <p>Financials</p>}
            </a>
            <a>
              <span>
                <RiCalendarLine />
              </span>
              {showSidebar && <p>Timetable</p>}
            </a>
            <a>
              <span>
                <RiBankLine />
              </span>
              {showSidebar && <p>Financials</p>}
            </a>
            <a>
              <span>
                <RiClipboardLine />
              </span>
              {showSidebar && <p>Online Survey</p>}
            </a>
            <a>
              <span>
                <RiQuestionFill />
              </span>
              {showSidebar && <p>Evaluations</p>}
            </a>
            <a>
              <span>
                <RiFeedbackLine />
              </span>
              {showSidebar && <p>Complaints</p>}
            </a>
            <a>
              <span>
                <RiQuestionLine />
              </span>
              {showSidebar && <p>FAQs</p>}
            </a>
            <a>
              <span>
                <RiCustomerService2Fill />
              </span>
              {showSidebar && <p>Virtual assistant</p>}
            </a>
          </div>
          <p className="text-[10px] text-center">©2026 - ABNO Softwares International</p>
        </div>
      </div>
      <div>{children}</div>
    </div>
  );
}
