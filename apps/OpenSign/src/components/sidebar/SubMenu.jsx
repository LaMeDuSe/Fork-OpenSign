import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { NavLink } from "react-router";

const Submenu = ({ item, closeSidebar, toggleSubmenu, submenuOpen }) => {
  const appName =
    "Lameduse™";
  const drivename = appName === "Lameduse™" ? "Lameduse™" : "";
  const { t } = useTranslation();
  const { title, icon, children } = item;
  const { selectedMenu } = useSelector((state) => state.sidebar);

  return (
    <li role="none" className="my-0.5">
      <button
        onClick={() => toggleSubmenu(item.title)}
        className="flex gap-x-3 items-center justify-start text-left box-border h-9 px-3 text-base-content/80 hover:text-base-content hover:bg-base-300/60 hover:no-underline focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
        aria-expanded={submenuOpen}
        aria-haspopup="true"
        aria-controls={`submenu-${title}`}
      >
        <span className="w-5 flex justify-center">
          <i className={`${icon} text-base`}></i>
        </span>
        <div className="flex justify-between items-center w-full">
          <span className="truncate">
            {t(`sidebar.${item.title}`, { appName })}
          </span>
          <i
            className={`${
              submenuOpen[item.title]
                ? "fa-light fa-angle-down text-xs"
                : "fa-light fa-angle-right text-xs"
            }`}
            aria-hidden="true"
          ></i>
        </div>
      </button>
      {submenuOpen[item.title] && (
        <ul id={`submenu-${title}`} role="menu" aria-label={`${title} submenu`}>
          {children.map((childItem) => (
            <li key={childItem.title} role="none" className="my-0.5">
              <NavLink
                to={
                  childItem.pageType
                    ? `/${childItem.pageType}/${childItem.objectId}`
                    : `/${childItem.objectId}`
                }
                className={({ isActive }) =>
                  `${isActive && selectedMenu ? "nav-active" : ""} flex gap-x-3 items-center justify-start text-left box-border h-9 px-3 text-base-content/80 hover:text-base-content hover:bg-base-300/60 hover:no-underline focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 cursor-pointer`
                }
                onClick={() => closeSidebar(childItem.title)}
                role="menuitem"
                tabIndex={submenuOpen ? 0 : -1}
              >
                <span className="w-5 flex justify-center">
                  <i
                    className={`${childItem.icon} text-sm`}
                    aria-hidden="true"
                  ></i>
                </span>
                <span className="truncate">
                  {t(`sidebar.${item.title}-Children.${childItem.title}`, {
                    appName: drivename
                  })}
                </span>
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
};

export default Submenu;
