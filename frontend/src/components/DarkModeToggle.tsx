import { useState } from "react";

export default function DarkModeToggle() {
  const [dark, setDark] = useState(false);

  return (
    <button
      className="px-4 py-2 bg-gray-300 dark:bg-gray-700 rounded mb-4"
      onClick={() => {
        setDark(!dark);
        if (!dark) document.documentElement.classList.add("dark");
        else document.documentElement.classList.remove("dark");
      }}
    >
      {dark ? "Light Mode" : "Dark Mode"}
    </button>
  );
}