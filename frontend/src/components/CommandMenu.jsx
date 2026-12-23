import { useEffect, useRef, useState } from "react";
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from "../data/links";

const commands = [
  { label: "Home", hint: "Section", href: "#home" },
  { label: "Work", hint: "Section", href: "#projects", keywords: "projects" },
  { label: "About & skills", hint: "Section", href: "#about" },
  { label: "Journey", hint: "Section", href: "#journey", keywords: "experience education internship" },
  { label: "Certifications", hint: "Section", href: "#certifications", keywords: "aws mongodb" },
  { label: "Contact", hint: "Section", href: "#contact" },
  { label: "Email me", hint: "Email", href: `mailto:${EMAIL}` },
  { label: "GitHub", hint: "New tab", href: GITHUB_URL },
  { label: "LinkedIn", hint: "New tab", href: LINKEDIN_URL },
];

const shortcut = /Mac|iPhone|iPad/.test(navigator.platform) ? "⌘ K" : "Ctrl K";

function runCommand({ href }) {
  if (href.startsWith("https:")) {
    window.open(href, "_blank", "noopener,noreferrer");
  } else if (href.startsWith("#")) {
    const target = document.querySelector(href);
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
    target.scrollIntoView();
    window.history.pushState(null, "", href);
  } else {
    window.location.href = href;
  }
}

function CommandMenu() {
  const dialogRef = useRef(null);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);

  const search = query.trim().toLowerCase();
  const results = commands.filter(({ label, keywords = "" }) =>
    `${label} ${keywords}`.toLowerCase().includes(search)
  );

  function open() {
    setQuery("");
    setSelected(0);
    dialogRef.current.showModal();
  }

  useEffect(() => {
    function handleShortcut(event) {
      if (!(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== "k") return;
      event.preventDefault();
      if (dialogRef.current.open) {
        dialogRef.current.close();
      } else {
        open();
      }
    }
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  function choose(command) {
    dialogRef.current.close();
    runCommand(command);
  }

  function handleKeyDown(event) {
    if (results.length === 0) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      setSelected((selected + step + results.length) % results.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      choose(results[selected]);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        className="flex min-h-10 cursor-pointer items-center gap-3 rounded-full border border-slate-600/70 px-4 text-sm text-slate-300 transition-colors hover:border-slate-400 hover:text-white"
      >
        <span className="md:hidden">Menu</span>
        <span className="hidden md:inline">Jump to</span>
        <kbd className="hidden font-mono text-xs text-slate-400 md:inline">{shortcut}</kbd>
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Jump to a section or link"
        onClick={(event) => {
          // A click on the dialog itself, not its content, is the backdrop.
          if (event.target === dialogRef.current) dialogRef.current.close();
        }}
        className="command-menu mx-auto mt-[14vh] w-[min(34rem,calc(100vw-2rem))] rounded-2xl border border-slate-600/60 bg-panel p-0 text-slate-200 shadow-2xl shadow-black/60"
      >
        <div>
          <div className="flex items-center gap-2 border-b border-slate-700/70 pr-3">
            <input
              type="text"
              role="combobox"
              aria-label="Search sections and links"
              aria-expanded="true"
              aria-controls="command-list"
              aria-activedescendant={results.length > 0 ? `command-${selected}` : undefined}
              autoComplete="off"
              placeholder="Where to?"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setSelected(0);
              }}
              onKeyDown={handleKeyDown}
              className="min-w-0 flex-1 bg-transparent px-5 py-4 text-base text-white outline-none placeholder:text-slate-400"
            />
            <button
              type="button"
              onClick={() => dialogRef.current.close()}
              className="cursor-pointer rounded-lg px-3 py-2 text-sm text-slate-400 hover:text-white"
            >
              Close
            </button>
          </div>

          <ul id="command-list" role="listbox" aria-label="Results" className="max-h-[55vh] overflow-y-auto p-2">
            {results.map((command, index) => (
              <li
                key={command.label}
                id={`command-${index}`}
                role="option"
                aria-selected={index === selected}
                ref={index === selected ? (el) => el?.scrollIntoView({ block: "nearest" }) : undefined}
                onPointerMove={() => setSelected(index)}
                onClick={() => choose(command)}
                className={`flex cursor-pointer items-center justify-between rounded-xl px-4 py-3 text-sm ${
                  index === selected ? "bg-violet-600 text-white" : "text-slate-200"
                }`}
              >
                <span className="font-medium">{command.label}</span>
                <span className={index === selected ? "text-violet-100" : "text-slate-400"}>
                  {command.hint}
                </span>
              </li>
            ))}
          </ul>

          {results.length === 0 && (
            <p role="status" className="px-6 pb-6 text-sm text-slate-300">
              Nothing matches “{query}”. Try “work” or “contact”.
            </p>
          )}
        </div>
      </dialog>
    </>
  );
}

export default CommandMenu;
