import { useLayoutEffect, useState } from "react";

function ThemeToggle() {
  const [theme, setTheme] = useState(() =>
    localStorage.getItem("theme") || "light"
  );

  useLayoutEffect(() => {
    document.body.classList.remove("light-mode", "dark-mode");
    document.body.classList.add(`${theme}-mode`);
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <img
      src={theme === "light" ? "/cursors/ff sun.ico" : "/cursors/ff moon.ico"}
      className="toggle-icon"
      onClick={() =>
        setTheme(prev => (prev === "light" ? "dark" : "light"))
      }
      alt="Toggle Theme"
    />
  );
}

export default ThemeToggle;
