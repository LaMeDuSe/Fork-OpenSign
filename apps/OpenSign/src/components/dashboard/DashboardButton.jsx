import React from "react";
import { useNavigate } from "react-router";
import { openInNewTab } from "../../constant/Utils";
import { useTranslation } from "react-i18next";

const DashboardButton = (props) => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  function openReport() {
    if (props.Data && props.Data.Redirect_type) {
      const Redirect_type = props.Data.Redirect_type;
      const id = props.Data.Redirect_id;
      if (Redirect_type === "Form") {
        navigate(`/form/${id}`);
      } else if (Redirect_type === "Report") {
        navigate(`/report/${id}`);
      } else if (Redirect_type === "Url") {
        openInNewTab(id);
      }
    }
  }
  const isRequest = props.Label === "Request signatures";
  return (
    <button
      type="button"
      onClick={() => openReport()}
      title={t(isRequest ? "requestsign-button" : "signyour-self-button")}
      className={`op-btn ${isRequest ? "op-btn-primary" : "op-btn-secondary"} flex-1 md:flex-none flex-nowrap whitespace-nowrap px-3`}
    >
      <i className={props.Icon ? props.Icon : "fa-light fa-info"}></i>
      {t(`sidebar.${props.Label}`)}
    </button>
  );
};

export default DashboardButton;
