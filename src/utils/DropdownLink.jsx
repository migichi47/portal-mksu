import { FaAngleRight } from "react-icons/fa6";
import { useLocation, Link } from "react-router-dom";
import { RiGovernmentFill } from "react-icons/ri";

export function DropdownLink({
  openMenu,
  setOpenMenu,
  showSidebar,
  setShowSidebar,
  LinkName,
  links,
}) {
  const location = useLocation();

  return (
    <div className="relative cursor-pointer text-sm border-b border-l-primary border-l-4 border-white/10 ">
      <div
        to={""}
        className={`${openMenu === LinkName || location.pathname.startsWith(`/${LinkName}`) ? "bg-secondary/90 border-l-4 border-l-tab" : ""} group flex gap-2 pl-3 hover:bg-secondary/90 hover:border-l-tab py-1.5 `}
        onClick={() => {
          openMenu === LinkName ? setOpenMenu(null) : setOpenMenu(LinkName);
          setShowSidebar(true);
        }}
      >
        <span className="text-lg">
          <RiGovernmentFill />
        </span>
        {showSidebar && (
          <>
            <p>{LinkName}</p>
            <span>
              <FaAngleRight
                className={`text-xs absolute right-4 top-2 group-hover:rotate-90 ${openMenu === LinkName && "rotate-90"} transition-transform duration-100`}
              />
            </span>
          </>
        )}
      </div>
      {openMenu === LinkName && showSidebar ? (
        <div className="pl-10 [&>a]:py-1.5 flex flex-col cursor-pointer bg-red-700/70 [&>a]:text-xs font-extralight [&>a]:hover:font-normal">
          {links.map((link) => {
            return <Link to={link.to}>{link.name}</Link>;
          })}
        </div>
      ) : (
        ""
      )}
    </div>
  );
}
