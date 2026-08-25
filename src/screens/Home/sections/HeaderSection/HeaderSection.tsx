import { useState } from "react";
import { Link } from "react-router-dom";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "../../../../components/ui/dropdown-menu";

const navigationItems = [
  { label: "home", to: "/home", active: true },
  { label: "works", active: false },
  { label: "about-me", active: false },
  { label: "contacts", active: false },
];

const languages = ["EN", "RU", "UA"];

export const HeaderSection = (): JSX.Element => {
  const [language, setLanguage] = useState("EN");

  return (
    <header className="fixed top-0 left-1/2 z-50 flex w-full max-w-[1024px] -translate-x-1/2 items-end justify-between bg-app-background px-4 pt-8 pb-2 md:px-0">
      <Link
        className="inline-flex flex-none items-center gap-2"
        to="/home"
        aria-label="Elias home"
      >
        <span
          aria-hidden="true"
          className="h-4 w-4 bg-[url(/union.svg)] bg-[100%_100%]"
        />
        <span className="mt-[-1px] w-fit font-bold text-base leading-[normal] tracking-[0] text-white [font-family:'Fira_Code',Helvetica]">
          Elias
        </span>
      </Link>
      <nav aria-label="Main navigation">
        <ul className="hidden items-start gap-8 md:inline-flex">
          {navigationItems.map((item) => (
            <li key={item.label} className="inline-flex items-start">
              {item.to ? (
                <Link
                  className="inline-flex items-start"
                  to={item.to}
                  aria-current={item.active ? "page" : undefined}
                >
                  <span className="mt-[-1px] w-fit font-medium text-base leading-[normal] tracking-[0] text-app-primary [font-family:'Fira_Code',Helvetica]">
                    #
                  </span>
                  <span className="mt-[-1px] w-fit font-medium text-base leading-[normal] tracking-[0] text-white [font-family:'Fira_Code',Helvetica]">
                    {item.label}
                  </span>
                </Link>
              ) : (
                <span className="inline-flex items-start">
                  <span className="mt-[-1px] w-fit font-normal text-base leading-[normal] tracking-[0] text-app-primary [font-family:'Fira_Code',Helvetica]">
                    #
                  </span>
                  <span className="mt-[-1px] w-fit font-normal text-base leading-[normal] tracking-[0] text-gray [font-family:'Fira_Code',Helvetica]">
                    {item.label}
                  </span>
                </span>
              )}
            </li>
          ))}

          <li>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  aria-label="Select language"
                  className="inline-flex items-center gap-1 bg-transparent text-gray outline-none"
                >
                  <span className="mt-[-1px] w-fit font-semibold text-base leading-[normal] tracking-[0] [font-family:'Fira_Code',Helvetica]">
                    {language}
                  </span>
                  <span aria-hidden="true" className="relative h-[5px] w-2.5">
                    <img
                      className="absolute -top-px left-0 h-1.5 w-1.5"
                      alt=""
                      src="/line-14.svg"
                    />
                    <img
                      className="absolute -top-px left-1 h-1.5 w-1.5"
                      alt=""
                      src="/line-15.svg"
                    />
                  </span>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                sideOffset={8}
                className="min-w-0 rounded-none border-[#abb2bf] bg-app-background p-2"
              >
                <DropdownMenuRadioGroup
                  value={language}
                  onValueChange={setLanguage}
                >
                  {languages.map((item) => (
                    <DropdownMenuRadioItem
                      key={item}
                      value={item}
                      className="cursor-pointer rounded-none px-2 py-1 font-normal text-base leading-[normal] tracking-[0] text-gray focus:bg-transparent focus:text-white [font-family:'Fira_Code',Helvetica]"
                    >
                      {item}
                    </DropdownMenuRadioItem>
                  ))}
                </DropdownMenuRadioGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </li>
        </ul>
      </nav>
    </header>
  );
};
