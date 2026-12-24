import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toggleTheme } from "../lib/theme";

const pages: Record<string, string> = { "1": "/", "2": "/projects", "3": "/devlog" };

// j and k step through rows, or scroll the page when it has none.
function move(step: number) {
  const rows = Array.from(document.querySelectorAll<HTMLElement>("[data-row]"));
  if (rows.length === 0) {
    window.scrollBy({ top: step * 80 });
    return;
  }
  const next = rows.indexOf(document.activeElement as HTMLElement) + step;
  rows[Math.min(Math.max(next, 0), rows.length - 1)].focus();
}

export default function Keys() {
  const navigate = useNavigate();
  const [on, setOn] = useState(true);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!on) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if ((event.target as HTMLElement).tagName === "INPUT") return;
      // CSS hides the bar on small and touch screens, and then nothing can turn the keys off.
      if (!bar.current?.offsetWidth) return;

      const page = pages[event.key];
      // Like a link, going to the current page adds nothing to the history.
      const { pathname, hash } = window.location;
      if (page) navigate(page, { replace: page === pathname + hash });
      else if (event.key === "j") move(1);
      else if (event.key === "k") move(-1);
      else if (event.key === "t" && !event.repeat) toggleTheme();
      else if (event.key === "/") {
        const search = document.querySelector<HTMLElement>("input[type=search]");
        if (!search) return;
        event.preventDefault();
        search.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [navigate, on]);

  if (!on) return null;

  return (
    <div ref={bar} className="keys">
      <ul className="page" aria-label="Keyboard shortcuts">
        <li><kbd>j k</kbd> move</li>
        <li><kbd>enter</kbd> open</li>
        <li className="keys__search"><kbd>/</kbd> search</li>
        <li><kbd>1</kbd> home</li>
        <li><kbd>2</kbd> projects</li>
        <li><kbd>3</kbd> devlog</li>
        <li><kbd>t</kbd> theme</li>
        <li>
          <button type="button" onClick={() => setOn(false)}>
            Turn off keys
          </button>
        </li>
      </ul>
    </div>
  );
}
