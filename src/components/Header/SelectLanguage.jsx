import React, { useState, useEffect } from "react";

const languages = [
  { code: "fr", label: "French" },
  { code: "en", label: "English" },
  { code: "ar", label: "Arabic" },
];

export default function SelectLanguage() {
  const [selected, setSelected] = useState(() => {
    return localStorage.getItem("selectedLanguage") || "en";
  });
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem("selectedLanguage", selected);
  }, [selected]);

  return (
    <div className="relative inline-block text-left">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 bg-transparent text-white text-[10px] sm:text-[12px] md:text-sm font-medium"
      >
        {languages.find((lang) => lang.code === selected)?.label}
        <svg className="w-3 h-3 md:h-4 md:w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      <div className={"absolute right-0 mt-[10px] z-50 w-16 md:w-20 bg-white shadow-sm " + (isOpen ? "block" : "hidden")}>
        {languages.map((lang) => (
          <button
            key={lang.code}
            onClick={() => {
              setSelected(lang.code);
              setIsOpen(false);
            }}
            className={`block w-full px-2 md:px-4 py-2 text-start text-[9px] md:text-sm hover:bg-gray-100 ${
              selected === lang.code ? "bg-gray-100 font-semibold" : ""
            }`}
          >
            {lang.label}
          </button>
        ))}
      </div>
    </div>
  );
}