import React from "react";
import { Trans, useTranslation } from "react-i18next";
import LangeuageSelector from "./components/language-selector";

const App = () => {
  const { t } = useTranslation();
  const { line1, line2 } = t("description");
  return (
    <div className="bg-[#242424] text-white flex p-5 min-w-[320px] min-h-screen ">
      <div className="flex flex-col ">
        <LangeuageSelector />
        <h1 className="text-4xl">{t("greeting")}</h1>
        <span>
          <Trans
            i18nKey={line1}
            values={{
              channel: "Roadsidecoder",
            }}
            components={{ 1: <b className="text-purple-300" /> }}
          />
        </span>
        <p>{line2}</p>
      </div>
    </div>
  );
};

export default App;
