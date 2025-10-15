import { useEffect, useState } from "react";
import { FaMoon } from "react-icons/fa6";
import { FaSun } from "react-icons/fa";

const Themeswitch = () => {
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("theme") === "dark"
  );

  useEffect(() => {
    if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      setDarkMode("dark");
    } else {
      setDarkMode("light");
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;

    if (darkMode) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return (
    <div>
      <button className="flex cursor-pointer" onClick={() => setDarkMode((prev) => !prev)}>
        {darkMode ? (<FaSun className="w-8 h-8 text-sky-500" />) : (<FaMoon className="w-8 h-8" />)
        }
      </button>
    </div>
  );
};

export default Themeswitch;