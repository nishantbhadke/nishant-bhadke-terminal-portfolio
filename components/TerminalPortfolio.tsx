"use client";

import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from "react";
import {
  formatAboutSection,
  formatContactSection,
  formatExperienceSection,
  formatHelp,
  formatListing,
  formatProjectDetail,
  formatSkillsSection,
  getProjectBySlug,
  isProjectSlug,
  isProjectPath,
  isTerminalPath,
  profile,
  rootSections,
  type ContactStep,
  type TerminalPath
} from "@/lib/terminal-data";

type HistoryEntry = {
  id: number;
  kind: "command" | "output";
  text: string;
};

type ContactFlow = {
  step: ContactStep;
  name: string;
  email: string;
};

const rootAliases = new Set(rootSections);

function createId() {
  return Math.floor(Date.now() + Math.random() * 1000);
}

function normalize(value: string) {
  return value.trim().toLowerCase();
}

function parentPath(path: TerminalPath): TerminalPath {
  if (path === "/" || path === "/projects") {
    return "/";
  }

  if (isProjectPath(path)) {
    return "/projects";
  }

  return "/";
}

function pathFromAlias(alias: string): TerminalPath | null {
  const normalized = normalize(alias);

  if (normalized === "/" || normalized === "~" || normalized === "home") {
    return "/";
  }

  if (rootAliases.has(normalized as (typeof rootSections)[number])) {
    return `/${normalized}` as TerminalPath;
  }

  const project = getProjectBySlug(normalized);
  if (project) {
    return `/projects/${project.slug}`;
  }

  return null;
}

function readCurrentFile(path: TerminalPath, fileName: string) {
  const normalized = normalize(fileName);

  if (path === "/about" && normalized === "profile.txt") {
    return formatAboutSection();
  }

  if (path === "/experience" && normalized === "timeline.txt") {
    return formatExperienceSection();
  }

  if (path === "/skills" && normalized === "stack.txt") {
    return formatSkillsSection();
  }

  if (path === "/contact" && normalized === "details.txt") {
    return formatContactSection();
  }

  if (isProjectPath(path)) {
    const project = getProjectBySlug(path.replace("/projects/", ""));
    if (!project) {
      return null;
    }

    if (normalized === "summary.txt") {
      return `SUMMARY\n-------\n${project.summary}`;
    }

    if (normalized === "impact.txt") {
      return `IMPACT\n------\n${project.impact}`;
    }

    if (normalized === "stack.txt") {
      return `STACK\n-----\n${project.stack.join(", ")}`;
    }

    if (normalized === "notes.txt") {
      return `DELIVERY NOTES\n--------------\n${project.notes}`;
    }
  }

  return null;
}

function suggestionsFor(path: TerminalPath, contactFlow: ContactFlow | null) {
  if (contactFlow) {
    switch (contactFlow.step) {
      case "name":
        return ["cancel", "Jane Doe"];
      case "email":
        return ["cancel", "jane@company.com"];
      default:
        return ["cancel", "Need a backend engineer for a banking workflow refresh"];
    }
  }

  if (path === "/") {
    return ["ls", "cd about", "cd projects", "download resume", "contact", "clear"];
  }

  if (path === "/projects") {
    return ["ls", "cd rbl-bcms", "cd rbl-radc", "cd ..", "download resume"];
  }

  if (isProjectPath(path)) {
    return ["ls", "cat summary.txt", "cat stack.txt", "cd ..", "contact"];
  }

  return ["pwd", "ls", "cd ..", "contact", "download resume", "clear"];
}

function promptLabel(contactFlow: ContactFlow | null) {
  if (!contactFlow) {
    return "$";
  }

  switch (contactFlow.step) {
    case "name":
      return "[INPUT: Your Name]>";
    case "email":
      return "[INPUT: Your Email]>";
    default:
      return "[INPUT: Your Message]>";
  }
}

export function TerminalPortfolio() {
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [input, setInput] = useState("");
  const [path, setPath] = useState<TerminalPath>("/");
  const [contactFlow, setContactFlow] = useState<ContactFlow | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: "end" });
  }, [history, path, contactFlow]);

  function appendOutput(text: string) {
    setHistory((current) => [...current, { id: createId(), kind: "output", text }]);
  }

  function appendCommand(text: string) {
    setHistory((current) => [...current, { id: createId(), kind: "command", text }]);
  }

  function clearTerminal() {
    setHistory([]);
    setInput("");
    setPath("/");
    setContactFlow(null);
  }

  function triggerResumeDownload() {
    const link = document.createElement("a");
    link.href = "./Nishant_Bhadke_Resume.pdf";
    link.download = "Nishant_Bhadke_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  function openPath(nextPath: TerminalPath) {
    setPath(nextPath);

    if (nextPath === "/about") {
      appendOutput(formatAboutSection());
      return;
    }

    if (nextPath === "/projects") {
      appendOutput(formatListing("/projects"));
      return;
    }

    if (nextPath === "/experience") {
      appendOutput(formatExperienceSection());
      return;
    }

    if (nextPath === "/skills") {
      appendOutput(formatSkillsSection());
      return;
    }

    if (nextPath === "/contact") {
      appendOutput(formatContactSection());
      return;
    }

    if (nextPath === "/resume") {
      appendOutput("Run `download resume` to save the PDF immediately.");
      return;
    }

    if (isProjectPath(nextPath)) {
      appendOutput(formatProjectDetail(nextPath.replace("/projects/", "")));
      return;
    }

    appendOutput(formatListing("/"));
  }

  function startContactFlow() {
    setPath("/contact");
    setContactFlow({ step: "name", name: "", email: "" });
    appendOutput("Interactive contact form started. Submit each answer and use `cancel` to exit.");
  }

  function handleContactAnswer(rawValue: string) {
    const value = rawValue.trim();
    const normalized = normalize(value);

    if (normalized === "cancel") {
      setContactFlow(null);
      appendOutput("Contact form cancelled.");
      return;
    }

    if (!contactFlow) {
      return;
    }

    if (contactFlow.step === "name") {
      if (!value) {
        appendOutput("Name is required.");
        return;
      }

      setContactFlow({
        step: "email",
        name: value,
        email: ""
      });
      return;
    }

    if (contactFlow.step === "email") {
      const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      if (!isValidEmail) {
        appendOutput("Enter a valid email address.");
        return;
      }

      setContactFlow({
        step: "message",
        name: contactFlow.name,
        email: value
      });
      return;
    }

    if (!value) {
      appendOutput("Message cannot be empty.");
      return;
    }

    setContactFlow(null);
    appendOutput(
      [
        "Message Sent",
        "------------",
        `Thanks, ${contactFlow.name}.`,
        `Reply channel: ${contactFlow.email}`,
        "The active prompt is ready for the next command."
      ].join("\n")
    );
  }

  function handleCommand(rawCommand: string) {
    const normalizedCommand = normalize(rawCommand);

    if (!normalizedCommand) {
      return;
    }

    if (normalizedCommand === "clear" || normalizedCommand === "cls") {
      clearTerminal();
      return;
    }

    if (normalizedCommand === "help") {
      appendOutput(formatHelp());
      return;
    }

    if (normalizedCommand === "ls" || normalizedCommand === "list") {
      appendOutput(formatListing(path));
      return;
    }

    if (normalizedCommand === "pwd") {
      appendOutput(path);
      return;
    }

    if (normalizedCommand === "whoami") {
      appendOutput(`${profile.name}\n${profile.role}\n${profile.location}`);
      return;
    }

    if (normalizedCommand === "about" || normalizedCommand === "projects" || normalizedCommand === "experience" || normalizedCommand === "skills") {
      const shortcutPath = pathFromAlias(normalizedCommand);
      if (shortcutPath) {
        openPath(shortcutPath);
      }
      return;
    }

    if (normalizedCommand === "contact" || normalizedCommand === "contact-form") {
      startContactFlow();
      return;
    }

    if (normalizedCommand === "resume" || normalizedCommand === "download resume") {
      triggerResumeDownload();
      appendOutput("Downloading Nishant_Bhadke_Resume.pdf...");
      return;
    }

    const projectShortcut = getProjectBySlug(normalizedCommand);
    if (projectShortcut) {
      openPath(`/projects/${projectShortcut.slug}`);
      return;
    }

    const tokens = normalizedCommand.split(/\s+/);
    const primary = tokens[0];
    const remainder = rawCommand.trim().slice(primary.length).trim();

    if (primary === "download" && normalize(remainder) === "resume") {
      triggerResumeDownload();
      appendOutput("Downloading Nishant_Bhadke_Resume.pdf...");
      return;
    }

    if (primary === "cd") {
      if (!remainder) {
        appendOutput(path);
        return;
      }

      const target = normalize(remainder);

      if (target === "..") {
        openPath(parentPath(path));
        return;
      }

      if (target === "/" || target === "~") {
        openPath("/");
        return;
      }

      if (path === "/projects" && isProjectSlug(target)) {
        openPath(`/projects/${target}`);
        return;
      }

      const directPath = pathFromAlias(target);
      if (directPath) {
        openPath(directPath);
        return;
      }

      if (isTerminalPath(target)) {
        openPath(target);
        return;
      }

      appendOutput(`Directory not found: ${remainder}`);
      return;
    }

    if (primary === "cat") {
      if (!remainder) {
        appendOutput("Provide a file name. Try `cat summary.txt` or `cat stack.txt`.");
        return;
      }

      const fileContents = readCurrentFile(path, remainder);
      if (fileContents) {
        appendOutput(fileContents);
        return;
      }

      appendOutput(`File not found: ${remainder}`);
      return;
    }

    appendOutput("Command not found. Try `help`, `ls`, `cd projects`, `download resume`, or `contact`.");
  }

  function submitInput(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const value = input.trim();
    if (!value) {
      return;
    }

    appendCommand(value);
    setInput("");

    if (contactFlow) {
      handleContactAnswer(value);
      return;
    }

    handleCommand(value);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.ctrlKey && event.key.toLowerCase() === "l") {
      event.preventDefault();
      clearTerminal();
    }
  }

  const suggestions = suggestionsFor(path, contactFlow);

  return (
    <main className="terminal-app" onClick={() => inputRef.current?.focus()}>
      <section className="terminal-window" aria-label="Nishant Bhadke command portfolio">
        <div className="terminal-content">
          <p className="terminal-welcome">Hello! I&apos;m Nishant Bhadke</p>
          <p className="terminal-status">cwd {path}</p>

          <div className="terminal-suggestions" aria-live="polite">
            <span className="terminal-suggestions__label">
              {contactFlow ? "Expected Input:" : "Suggested Commands:"}
            </span>
            <span className="terminal-suggestions__items">{suggestions.join("  |  ")}</span>
          </div>

          <div className="terminal-history" aria-live="polite">
            {history.map((entry) => (
              <div key={entry.id} className={`terminal-entry terminal-entry--${entry.kind}`}>
                {entry.kind === "command" ? (
                  <span>
                    <span className="terminal-prompt-symbol">$</span> {entry.text}
                  </span>
                ) : (
                  <pre>{entry.text}</pre>
                )}
              </div>
            ))}
          </div>

          <form className="terminal-prompt" onSubmit={submitInput}>
            <label htmlFor="terminal-input" className="terminal-prompt-symbol terminal-prompt-symbol--label">
              {promptLabel(contactFlow)}
            </label>
            <div className="terminal-input-shell">
              <input
                id="terminal-input"
                ref={inputRef}
                className="terminal-input"
                autoComplete="off"
                spellCheck={false}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={handleKeyDown}
                aria-label="Terminal command input"
              />
              <span className="terminal-cursor" aria-hidden="true" />
            </div>
          </form>

          <div ref={bottomRef} />
        </div>
      </section>
    </main>
  );
}
