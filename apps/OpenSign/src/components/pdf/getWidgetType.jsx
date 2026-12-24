import { isMobile } from "../../constant/Utils";

// `getWidgetType` is used to load ui of widget in side list
const getWidgetType = (item, widgetName) => {
  return (
    <div
      title={widgetName}
      className="w-fit md:w-full h-9 ml-[6px] md:ml-0 px-2.5 rounded-lg border-[1px] border-base-300 bg-base-100 text-base-content hover:border-primary hover:bg-primary/5 transition-colors overflow-hidden"
    >
      <div className="w-full h-full flex gap-2 md:justify-between items-center">
        <div className="flex items-center gap-2 min-w-0">
          <i
            className={`${item.icon} w-4 text-center text-sm op-text-primary`}
          ></i>
          <span className="text-[11px] lg:text-[13px] truncate font-medium capitalize">
            {widgetName}
          </span>
        </div>
        {!isMobile && (
          <i className="fa-light fa-grip-vertical text-xs text-base-content/40"></i>
        )}
      </div>
    </div>
  );
};
export default getWidgetType;
