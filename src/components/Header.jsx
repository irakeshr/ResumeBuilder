import React from "react";
import Tooltip from "@mui/material/Tooltip";
import { Link } from "react-router-dom";
const Header = () => {
  return (
    <div>
      <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-border-light dark:border-border-dark px-6 py-4 rounded-xl bg-white/50 dark:bg-black/20 backdrop-blur-sm">
        <div className="flex items-center gap-4">
          <div className="text-primary size-6">
            <Tooltip title="icon">
              <svg
                fill="none"
                viewBox="0 0 48 48"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M13 3H35C36.6569 3 38 4.34315 38 6V42C38 43.6569 36.6569 45 35 45H13C11.3431 45 10 43.6569 10 42V6C10 4.34315 11.3431 3 13 3ZM13 15V19H35V15H13ZM13 23V27H35V23H13ZM13 31V35H29V31H13Z"
                  fill="currentColor"
                ></path>
              </svg>
            </Tooltip>
          </div>
          <h2 className="text-text-light dark:text-text-dark text-lg font-bold leading-tight tracking-[-0.015em]">
            ResumeBuilder
          </h2>
        </div>
        <div className="hidden md:flex flex-1 justify-end gap-8">
          <div className="flex items-center gap-9">
            <Tooltip title="Create">
              <Link
                to={"/resume-generator"}
                className="text-text-light dark:text-text-dark text-sm font-medium leading-normal hover:text-primary dark:hover:text-primary transition-colors"
              >
                Create New
              </Link>
            </Tooltip>

            <Tooltip title="History">
              <a
                className="text-black dark:text-primary font-medium  text-sm hover:text-primary leading-normal"
                href="#"
              >
                History
              </a>
            </Tooltip>
          </div>
          <div className="flex items-center gap-4">
            <div
              className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10"
              data-alt="User profile picture"
              style={{
                backgroundImage:
                  'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAQ_CwaVNKDzJ6XvQWprQLvZfl3pxrUyoHthhp0IAlP8pK2QgBvC-CmhDnZUuWqKvuZt55FrzmstafBEjRuW9NuMepI_H2a3SQxm81LJ-0autxfSEfQ5Fl32p3H72owmPMCzD_K2GWPepDscA-2y59Bj6FPgcg_xP11leRHZuimw3vuOgtltJ5nqj0oKZT20GOau1aC_jyjo5lsmt3FlnrfSBA6hLNUSbninUz6Fty8XH1j33bSWzydDvGJy-YPfuLX1u-c4xpOQEw")',
              }}
            ></div>
          </div>
        </div>
        <button className="md:hidden flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 w-10 bg-white/0 hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
          <span className="material-symbols-outlined text-text-light dark:text-text-dark">
            menu
          </span>
        </button>
      </header>
    </div>
  );
};

export default Header;
