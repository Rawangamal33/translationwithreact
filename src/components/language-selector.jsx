import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
const languages = [
  { code: "en", lang: "English" },
  { code: "fr", lang: "French" },
  { code: "hi", lang: "Hindi" },
  { code: "ar", lang: "Arabic" },
];

const LangeuageSelector = () => {
  const { i18n } = useTranslation();
  const changeLangeuage = (code) => {
    i18n.changeLanguage(code);
  };
  useEffect(() => {
    document.body.dir = i18n.dir();
  }, [i18n, i18n.language]);

  return (
    <div>
      {languages?.map((lng) => {
        return (
          <button
            key={lng.code}
            onClick={() => changeLangeuage(lng.code)}
            className={`${
              lng.code === i18n.language ? "selected" : ""
            }  border border-white py-1 px-3 mr-2 rounded-md mb-2 cursor-pointer`}
          >
            {lng.lang}
          </button>
        );
      })}
    </div>
  );
};

export default LangeuageSelector;
