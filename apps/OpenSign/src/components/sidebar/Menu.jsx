import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { NavLink } from "react-router";

const Menu = ({ item, isOpen, closeSidebar }) => {
  const appName =
    "Lameduse™";
  const drivename = appName === "Lameduse™" ? "Lameduse™" : "";
  const { t } = useTranslation();
  const { selectedMenu } = useSelector((state) => state.sidebar);

  return (
    <li key={item.title} role="none" className="my-0.5">
      <NavLink
        to={
          item.pageType
            ? `/${item.pageType}/${item.objectId}`
            : `/${item.objectId}`
        }
        className={({ isActive }) =>
          `${isActive && selectedMenu ? "nav-active" : ""} flex gap-x-3 items-center justify-start text-left box-border h-9 px-3 text-base-content/80 hover:text-base-content hover:bg-base-300/60 hover:no-underline focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40`
        }
        onClick={() => closeSidebar(item.title)}
        tabIndex={isOpen ? 0 : -1}
        role="menuitem"
      >
        <span className="w-5 flex justify-center">
          <i className={`${item.icon} text-base`} aria-hidden="true"></i>
        </span>
        <span className="truncate">
          {t(`sidebar.${item.title}`, { appName: drivename })}
        </span>
      </NavLink>
    </li>
  );
};

export default Menu;
