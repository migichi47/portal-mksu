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

export function Sidebar({ showSidebar }) {
  return (
    <div className={`${showSidebar ? "w-48" : "w-13"} bg-white z-10`}>
      <div className="fixed text-white top-20 bg-primary h-full w-[inherit]">
        <div className={`absolute w-full -top-18 ${showSidebar && "pl-5"}`}>
          <img
            src="http://portal.mksu.ac.ke/uploads/957beee9-25f3-4685-8bc0-3dc31ab280fc.png"
            alt=""
            className="w-12"
          />
        </div>

        <div className="flex flex-col pt-2 [&>a]:relative [&>a]:cursor-pointer [&>a]:hover:bg-secondary/90 [&>a]:py-2 text-sm [&>a]:border-b [&>a]:hover:border-l-tab [&>a]:hover:border-l-4 [&>a]:border-white/10 [&>a]:[&>span]:text-lg [&>a]:flex [&>a]:gap-2 [&>a]:pl-4">
          <a>
            <span>
              <MdOutlineDashboard />
            </span>
            <p>Dashboard</p>
          </a>
          <a>
            <span>
              <RiGlobalLine />
            </span>
            <p>Socials</p>
          </a>
          <a>
            <span>
              <RiMessage2Line />
            </span>
            <p>Message</p>
          </a>
          <a>
            <span>
              <RiGovernmentFill />
            </span>
            <p>Admission</p>
          </a>
          <a>
            <span>
              <RiBookOpenLine />
            </span>
            <p>Academic</p>
          </a>
          <a>
            <span>
              <RiFolderOpenLine />
            </span>
            <p>Repositories</p>
          </a>
          <a>
            <span>
              <RiBankLine />
            </span>
            <p>Financials</p>
          </a>
          <a>
            <span>
              <RiCalendarLine />
            </span>
            <p>Timetable</p>
          </a>
          <a>
            <span>
              <RiBankLine />
            </span>
            <p>Financials</p>
          </a>
          <a>
            <span>
              <RiClipboardLine />
            </span>
            <p>Online Survey</p>
          </a>
          <a>
            <span>
              <RiQuestionFill />
            </span>
            <p>Evaluations</p>
          </a>
          <a>
            <span>
              <RiFeedbackLine />
            </span>
            <p>Complaints</p>
          </a>
          <a>
            <span>
              <RiQuestionLine />
            </span>
            <p>FAQs</p>
          </a>
          <a>
            <span>
              <RiCustomerService2Fill />
            </span>
            <p>Virtual assistant</p>
          </a>

          <p className="text-[10px]">©2026 - ABNO Softwares International</p>
        </div>
      </div>
    </div>
  );
}
