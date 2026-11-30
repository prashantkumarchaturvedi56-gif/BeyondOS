
import { useState, useEffect, useRef } from "react";

import {
  commands,
  commandNames,
  richCommands
} from "./commands";

import { profile } from "./PortfolioData";
import PortfolioOutput from "./PortfolioOutput";

import {
  secretCommands,
  HackSequence
} from "./AdvancedEffects";

import {
  loadAchievements,
  saveAchievements,
  trackAchievement
} from "./Achievements";

import AchievementVault, {
  AchievementToast
} from "./AchievementVault";

import {
  isSoundEnabled,
  setSoundEnabled,
  playKeySound,
  playCommandSound,
  playErrorSound,
  playAchievementSound,
  playHackSound,
  playBootSound
} from "./SoundEngine";

import {
  themes,
  isValidTheme,
  getThemeDirectory
} from "./ThemeEngine";

import "./Portfolio.css";

export default function Terminal({
  matrixEnabled,
  onToggleMatrix,
  onReboot,
  theme,
  onChangeTheme,
  crtEnabled,
  onChangeCRT
}) {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);

  const [commandHistory, setCommandHistory] =
    useState([]);

  const [historyIndex, setHistoryIndex] =
    useState(-1);

  const [showWelcome, setShowWelcome] =
    useState(true);

  const [typing, setTyping] = useState(false);
  const [loading, setLoading] = useState(false);

  const [typedOutput, setTypedOutput] =
    useState("");

  const [fullOutput, setFullOutput] =
    useState("");

  // ACHIEVEMENT SYSTEM

  const [achievementData, setAchievementData] =
    useState(loadAchievements);

  const achievementRef = useRef(achievementData);

  const [toastQueue, setToastQueue] =
    useState([]);

  const activeToast = toastQueue[0] || null;

  // SOUND ENGINE

  const [soundEnabled, setSoundState] =
    useState(isSoundEnabled);

  const inputRef = useRef(null);
  const terminalRef = useRef(null);

  const busy = typing || loading;

  // SAVE ACHIEVEMENTS

  useEffect(() => {
    saveAchievements(achievementData);
  }, [achievementData]);

  useEffect(() => {
    if (!activeToast) return;

    const timer = setTimeout(() => {
      setToastQueue(prev => prev.slice(1));
    }, 3500);

    return () => clearTimeout(timer);
  }, [activeToast]);

  function recordAchievement(command) {
    const result = trackAchievement(
      command,
      achievementRef.current
    );

    achievementRef.current = result.data;

    setAchievementData(result.data);
    saveAchievements(result.data);

    if (result.newlyUnlocked.length > 0) {
      playAchievementSound();

      setToastQueue(prev => [
        ...prev,
        ...result.newlyUnlocked
      ]);
    }
  }

  // SOUND SETTINGS

  function changeSound(enabled) {
    const next = setSoundEnabled(enabled);

    setSoundState(next);

    if (next) {
      playCommandSound();
    }

    return next;
  }

  function getSoundStatus(enabled) {
    const status = enabled ? "ON" : "OFF";

    return `BEYOND OS — AUDIO ENGINE
----------------------------------------
Sound Engine       : ${status}
Keyboard Sounds    : ${status}
Command Sounds     : ${status}
Error Sounds       : ${status}
Achievement Sounds : ${status}
Simulation Sounds  : ${status}
----------------------------------------
Audio Technology   : Web Audio API
Preference Storage : LOCAL
----------------------------------------
Use 'sound on' or 'sound off'
to change your audio preferences.`;
  }

  // TERMINAL SCROLLING

  useEffect(() => {
    const terminal = terminalRef.current;

    if (terminal) {
      terminal.scrollTop =
        terminal.scrollHeight;
    }
  }, [history, typedOutput, loading]);

  useEffect(() => {
    const terminal = terminalRef.current;

    if (!terminal) return;

    if (typeof ResizeObserver === "undefined") {
      return;
    }

    const observer = new ResizeObserver(() => {
      terminal.scrollTop =
        terminal.scrollHeight;
    });

    const content = terminal.querySelector(
      ".terminal-content"
    );

    if (content) {
      observer.observe(content);
    }

    return () => observer.disconnect();
  }, []);

  // ANIMATED TERMINAL OUTPUT

  useEffect(() => {
    if (!typing) return;

    let index = 0;

    const timer = setInterval(() => {
      index += 8;

      setTypedOutput(
        fullOutput.slice(0, index)
      );

      if (index >= fullOutput.length) {
        clearInterval(timer);
        setTyping(false);
      }
    }, 15);

    return () => clearInterval(timer);
  }, [typing, fullOutput]);

  function focusInput() {
    inputRef.current?.focus({
      preventScroll: true
    });
  }

  function addText(command, output) {
    setHistory(prev => [
      ...prev,
      {
        command,
        output,
        type: "text"
      }
    ]);

    setTypedOutput("");
    setFullOutput(output);

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    setTyping(
      !reduceMotion && output.length > 0
    );
  }

  function addRichOutput(command, type) {
    setHistory(prev => [
      ...prev,
      {
        command,
        type
      }
    ]);
  }

  function showError(command, message) {
    playErrorSound();
    addText(command, message);
    focusInput();
  }

  function confirmCommand(command) {
    playCommandSound();
    recordAchievement(command);
  }

  // DYNAMIC SYSTEM INFORMATION

  function getNeofetch() {
    return `
     ██████╗    BEYOND OS
     ██╔══██╗   ------------------------
     ██████╔╝   User: ${profile.name}
     ██╔══██╗   OS: BeyondOS v1.0
     ██████╔╝   Role: Software Developer
     ╚═════╝    Domain: AI & ML
                Shell: React Terminal
     ██████╗    Theme: ${themes[theme].name}
    ██╔═══██╗   Runtime: JavaScript
    ██║   ██║   Framework: React + Vite
    ██║   ██║   Audio: ${isSoundEnabled() ? "ON" : "OFF"}
    ╚██████╔╝   CRT: ${crtEnabled ? "ON" : "OFF"}
     ╚═════╝    Status: ONLINE

     GOING BEYOND IMAGINATION
`;
  }

  // LIVE GITHUB STATISTICS

  async function fetchGitHubStats() {
    const response = await fetch(
      `https://api.github.com/users/${profile.username}`
    );

    if (!response.ok) {
      throw new Error(
        "GitHub API unavailable"
      );
    }

    const data = await response.json();

    return `LIVE GITHUB STATISTICS
----------------------------------------
Username      : ${data.login}
Public Repos  : ${data.public_repos}
Followers     : ${data.followers}
Following     : ${data.following}
Public Gists  : ${data.public_gists}
Member Since  : ${new Date(
      data.created_at
    ).toLocaleDateString()}
----------------------------------------
Source: GitHub Public API`;
  }

  // COMMAND EXECUTION ENGINE

  async function executeCommand(value) {
    if (busy) return;

    const raw = value.trim();

    if (!raw) return;

    const [first, ...args] =
      raw.split(/\s+/);

    let cmd = first.toLowerCase();

    setCommandHistory(prev => [
      ...prev,
      raw
    ]);

    setHistoryIndex(-1);
    setInput("");

    // THEME COMMANDS

    if (cmd === "theme") {
      let option = args
        .join(" ")
        .toLowerCase();

      if (!option) {
        confirmCommand(cmd);

        addText(
          raw,
          getThemeDirectory(theme)
        );

        focusInput();
        return;
      }

      if (option === "reset") {
        option = "purple";
      }

      if (!isValidTheme(option)) {
        showError(
          raw,
          `Unknown theme: ${option}

Available themes:
purple, green, cyan, red

Type 'theme' for the theme directory.`
        );

        return;
      }

      const selected = onChangeTheme(option);

      confirmCommand(cmd);

      addText(
        raw,
        `[ OK ] Theme applied successfully.

----------------------------------------
Active Theme : ${themes[selected].name}
Theme Engine : ACTIVE
Matrix Color : SYNCHRONIZED
Preferences  : SAVED LOCALLY
----------------------------------------

Going Beyond Imagination.`
      );

      focusInput();
      return;
    }

    // CRT DISPLAY COMMANDS

    if (cmd === "crt") {
      const option = args
        .join(" ")
        .toLowerCase();

      let enabled = crtEnabled;

      if (option === "on") {
        enabled = onChangeCRT(true);
      } else if (option === "off") {
        enabled = onChangeCRT(false);
      } else if (option === "status") {
        // Display current settings.
      } else if (!option) {
        enabled = onChangeCRT(!crtEnabled);
      } else {
        showError(
          raw,
          "Usage: crt [on | off | status]"
        );

        return;
      }

      confirmCommand(cmd);

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      addText(
        raw,
        `BEYOND OS — DISPLAY ENGINE
----------------------------------------
CRT Preference : ${enabled ? "ON" : "OFF"}
Scanlines      : ${
          enabled && !reducedMotion
            ? "ACTIVE"
            : "DISABLED"
        }
Screen Flicker : DISABLED
Display Mode   : ${
          enabled && !reducedMotion
            ? "RETRO TERMINAL"
            : "MODERN TERMINAL"
        }
Preferences    : SAVED LOCALLY
----------------------------------------
Use 'crt on' or 'crt off'
to change display settings.`
      );

      focusInput();
      return;
    }

    // SOUND COMMANDS

    if (cmd === "sound") {
      const option = args
        .join(" ")
        .toLowerCase();

      let enabled = isSoundEnabled();

      if (option === "on") {
        enabled = changeSound(true);
      } else if (option === "off") {
        enabled = changeSound(false);
      } else if (option === "status") {
        // Display current settings.
      } else if (!option) {
        enabled = changeSound(!enabled);
      } else {
        showError(
          raw,
          "Usage: sound [on | off | status]"
        );

        return;
      }

      recordAchievement(cmd);

      addText(
        raw,
        getSoundStatus(enabled)
      );

      focusInput();
      return;
    }

    // CLEAR TERMINAL

    if (cmd === "clear") {
      confirmCommand(cmd);

      setHistory([]);
      setShowWelcome(false);
      setTypedOutput("");
      setFullOutput("");

      focusInput();
      return;
    }

    // REBOOT SYSTEM

    if (cmd === "reboot") {
      recordAchievement(cmd);
      playBootSound();

      onReboot();
      return;
    }

    // MATRIX ANIMATION

    if (cmd === "matrix") {
      confirmCommand(cmd);

      onToggleMatrix();

      addText(
        raw,
        matrixEnabled
          ? `[ OK ] Matrix engine disabled.

Background animation: OFF

Type 'matrix' to enable it again.`
          : `[ OK ] Matrix engine initialized.

Background animation: ON

Welcome back to the Matrix.`
      );

      focusInput();
      return;
    }

    // HACK SIMULATION

    if (cmd === "hack") {
      playHackSound();
      recordAchievement(cmd);

      addRichOutput(raw, "hack");

      focusInput();
      return;
    }

    // SECRET COMMANDS

    if (
      Object.prototype.hasOwnProperty.call(
        secretCommands,
        cmd
      )
    ) {
      if (cmd === "sudo") {
        playErrorSound();
      } else {
        playCommandSound();
      }

      recordAchievement(cmd);

      addText(
        raw,
        secretCommands[cmd]
      );

      focusInput();
      return;
    }

    // NEOFETCH

    if (cmd === "neofetch") {
      confirmCommand(cmd);

      addText(raw, getNeofetch());

      focusInput();
      return;
    }

    // SYSTEM STATUS

    if (cmd === "status") {
      confirmCommand(cmd);

      addText(
        raw,
        `SYSTEM STATUS
----------------------------------------
Interface       : ONLINE
Terminal Engine : ACTIVE
Portfolio       : LOADED
Matrix Engine   : ${
          matrixEnabled ? "RUNNING" : "DISABLED"
        }
Sound Engine    : ${
          isSoundEnabled() ? "ENABLED" : "DISABLED"
        }
CRT Preference  : ${
          crtEnabled ? "ENABLED" : "DISABLED"
        }
Security Demo   : AVAILABLE
Achievements    : ${
          achievementRef.current.unlocked.length
        } / 10
Environment     : WEB
Theme           : ${themes[theme].name}
Version         : 1.0.0
Access Level    : GUEST
----------------------------------------
All systems operational.`
      );

      focusInput();
      return;
    }

    // CAT COMMAND

    if (cmd === "cat") {
      const target = args
        .join(" ")
        .toLowerCase()
        .replace(/\/$/, "")
        .replace(/\.txt$/, "")
        .replace(/\.pdf$/, "")
        .replace(/\.md$/, "");

      const aliases = {
        certifications: "certs",
        readme: "readme"
      };

      if (!target) {
        showError(
          raw,
          "Usage: cat <filename>\nExample: cat about"
        );

        return;
      }

      if (target === "classified") {
        confirmCommand("cat");

        addText(
          raw,
          `CLASSIFIED DIRECTORY
----------------------------------------
Access restricted.

Hint:
Some secrets are discovered
by asking the right question.`
        );

        focusInput();
        return;
      }

      cmd = Object.prototype.hasOwnProperty.call(
        aliases,
        target
      )
        ? aliases[target]
        : target;

      if (
        !richCommands.includes(cmd) &&
        cmd !== "readme" &&
        cmd !== "achievements"
      ) {
        showError(
          raw,
          `File not found: ${target}`
        );

        return;
      }
    }

    // ACHIEVEMENT VAULT

    if (cmd === "achievements") {
      confirmCommand(cmd);

      addRichOutput(raw, "achievements");

      focusInput();
      return;
    }

    // PORTFOLIO CARDS

    if (richCommands.includes(cmd)) {
      confirmCommand(cmd);

      addRichOutput(raw, cmd);

      focusInput();
      return;
    }

    // GITHUB

    if (cmd === "github") {
      confirmCommand(cmd);

      window.open(
        profile.github,
        "_blank",
        "noopener,noreferrer"
      );

      addText(
        raw,
        "Opening GitHub profile..."
      );

      focusInput();
      return;
    }

    // LINKEDIN

    if (cmd === "linkedin") {
      confirmCommand(cmd);

      if (profile.linkedin) {
        window.open(
          profile.linkedin,
          "_blank",
          "noopener,noreferrer"
        );

        addText(
          raw,
          "Opening LinkedIn profile..."
        );
      } else {
        addText(
          raw,
          "LinkedIn profile is not configured yet."
        );
      }

      focusInput();
      return;
    }

    // GITHUB STATISTICS

    if (cmd === "stats") {
      playCommandSound();
      setLoading(true);

      try {
        const stats =
          await fetchGitHubStats();

        recordAchievement(cmd);
        addText(raw, stats);
      } catch {
        showError(
          raw,
          "Unable to fetch GitHub statistics.\nPlease try again later."
        );
      } finally {
        setLoading(false);
      }

      focusInput();
      return;
    }

    // DATE AND TIME

    if (cmd === "date") {
      confirmCommand(cmd);

      addText(
        raw,
        new Date().toLocaleString()
      );

      focusInput();
      return;
    }

    // ECHO

    if (cmd === "echo") {
      confirmCommand(cmd);

      addText(
        raw,
        args.join(" ")
      );

      focusInput();
      return;
    }

    // STANDARD COMMANDS

    if (
      Object.prototype.hasOwnProperty.call(
        commands,
        cmd
      )
    ) {
      confirmCommand(cmd);

      addText(
        raw,
        commands[cmd]
      );
    } else {
      showError(
        raw,
        `Command not found: ${cmd}
Type 'help' for available commands.`
      );
    }

    focusInput();
  }

  // KEYBOARD CONTROLS

  function handleKeyDown(e) {
    if (e.key === "ArrowUp") {
      e.preventDefault();

      if (!commandHistory.length) return;

      const nextIndex =
        historyIndex === -1
          ? commandHistory.length - 1
          : Math.max(
              0,
              historyIndex - 1
            );

      setHistoryIndex(nextIndex);
      setInput(commandHistory[nextIndex]);
      playKeySound();

      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();

      if (historyIndex === -1) return;

      const nextIndex =
        historyIndex + 1;

      if (
        nextIndex >= commandHistory.length
      ) {
        setHistoryIndex(-1);
        setInput("");
      } else {
        setHistoryIndex(nextIndex);

        setInput(
          commandHistory[nextIndex]
        );
      }

      playKeySound();
      return;
    }

    if (
      e.key === "Tab" &&
      input.trim()
    ) {
      const autocompleteOptions = [
        ...commandNames,
        "theme purple",
        "theme green",
        "theme cyan",
        "theme red",
        "theme reset",
        "sound on",
        "sound off",
        "sound status",
        "crt on",
        "crt off",
        "crt status"
      ];

      const matches =
        autocompleteOptions.filter(command =>
          command.startsWith(
            input.toLowerCase()
          )
        );

      const exactCommand =
        commandNames.find(command =>
          command === input.toLowerCase()
        );

      if (matches.length === 1) {
        e.preventDefault();
        setInput(matches[0]);
        playKeySound();
      } else if (exactCommand) {
        e.preventDefault();
        setInput(exactCommand + " ");
        playKeySound();
      }

      return;
    }

    if (
      e.ctrlKey &&
      e.key.toLowerCase() === "l"
    ) {
      e.preventDefault();

      executeCommand("clear");
      return;
    }

    if (
      !e.ctrlKey &&
      !e.metaKey &&
      !e.altKey &&
      (
        e.key.length === 1 ||
        e.key === "Backspace" ||
        e.key === "Delete"
      )
    ) {
      playKeySound();
    }
  }

  return (
    <>
      <section className="terminal">

        <div className="terminal-header">

          <div className="window-controls">
            <span className="red"></span>
            <span className="yellow"></span>
            <span className="green"></span>
          </div>

          <span className="terminal-title">
            guest@beyond-os:~
          </span>

          <span className="secure">
            ONLINE
          </span>

        </div>

        <div
          className="terminal-body"
          ref={terminalRef}
        >

          <div className="terminal-content">

            {showWelcome && (
              <>
                <div className="boot-messages">
                  <p>[ OK ] Initializing BeyondOS...</p>
                  <p>[ OK ] Loading developer profile...</p>
                  <p>[ OK ] Terminal engine initialized.</p>
                  <p>[ OK ] Portfolio modules loaded.</p>
                  <p>[ OK ] Advanced protocols loaded.</p>
                  <p>[ OK ] Achievement vault initialized.</p>
                  <p>[ OK ] Audio engine initialized.</p>
                  <p>[ OK ] Dynamic theme engine loaded.</p>
                  <p>[ OK ] Display engine initialized.</p>
                  <p>[ OK ] Access granted.</p>
                </div>

                <div className="welcome">

                  <h2>Welcome to BeyondOS</h2>

                  <p>
                    A digital universe built for curiosity,
                    creativity and innovation.
                  </p>

                  <p>
                    Type <strong>help</strong> to explore
                    available commands.
                  </p>

                  <p>
                    Try <strong>neofetch</strong> for
                    developer system information.
                  </p>

                  <p>
                    Type <strong>sound on</strong> for
                    an immersive audio experience.
                  </p>

                  <p>
                    Type <strong>theme</strong> to
                    customize your experience.
                  </p>

                  <p>
                    Unlock hidden achievements
                    as you explore.
                  </p>

                  <p>
                    Not everything is visible.
                    Some things must be discovered.
                  </p>

                </div>
              </>
            )}

            {history.map((item, index) => (
              <div
                className="command-entry"
                key={index}
              >

                <div className="executed-command">

                  <span className="prompt">
                    guest@beyond:~$
                  </span>

                  {" "}{item.command}

                </div>

                {item.type === "text" ? (
                  <pre className="command-output">

                    {index === history.length - 1 &&
                    typing
                      ? typedOutput
                      : item.output}

                  </pre>
                ) : item.type === "hack" ? (
                  <HackSequence />
                ) : item.type === "achievements" ? (
                  <AchievementVault
                    data={achievementData}
                  />
                ) : (
                  <PortfolioOutput
                    type={item.type}
                  />
                )}

              </div>
            ))}

            {loading && (
              <p className="boot-messages">
                [ ... ] Fetching GitHub statistics...
              </p>
            )}

            <form
              className="command-line"
              onSubmit={e => {
                e.preventDefault();

                executeCommand(input);
              }}
            >

              <span className="prompt">
                guest@beyond:~$
              </span>

              <input
                ref={inputRef}
                className="terminal-input"
                value={input}
                onChange={e =>
                  setInput(e.target.value)
                }
                onKeyDown={handleKeyDown}
                autoComplete="off"
                autoCapitalize="none"
                spellCheck={false}
                aria-label="Terminal command"
                placeholder="Type a command..."
              />

              <button
                type="submit"
                className="execute-button"
                disabled={busy}
                aria-label="Execute command"
              >
                ↵
              </button>

            </form>

          </div>

        </div>

        <div className="quick-commands">

          {[
            "help",
            "about",
            "skills",
            "projects",
            "certs",
            "neofetch",
            "stats",
            "resume",
            "contact",
            "github",
            "hack",
            "matrix",
            "achievements",
            "sound",
            "theme",
            "crt",
            "clear"
          ].map(cmd => (
            <button
              key={cmd}
              disabled={busy}
              onClick={() =>
                executeCommand(cmd)
              }
            >
              {cmd}
            </button>
          ))}

        </div>

        <div className="terminal-footer">

          <span>
            ● CONNECTION ACTIVE
          </span>

          <span>
            🏆 {achievementData.unlocked.length}/10
          </span>

          <div
            className="theme-controls"
            aria-label="Theme selection"
          >

            {Object.entries(themes).map(
              ([id, details]) => (
                <button
                  key={id}
                  type="button"
                  className={
                    `theme-dot ${
                      theme === id ? "active" : ""
                    }`
                  }
                  style={{
                    backgroundColor: details.accent,
                    color: details.accent
                  }}
                  title={details.name}
                  aria-label={`Activate ${details.name}`}
                  aria-pressed={theme === id}
                  onClick={() => {
                    onChangeTheme(id);
                    playCommandSound();
                  }}
                />
              )
            )}

          </div>

          <button
            type="button"
            className={
              `sound-toggle ${
                soundEnabled
                  ? "sound-active"
                  : ""
              }`
            }
            aria-label="Toggle sound effects"
            aria-pressed={soundEnabled}
            onClick={() => {
              changeSound(!isSoundEnabled());
            }}
          >

            {soundEnabled ? "🔊" : "🔇"}

            SOUND {soundEnabled ? "ON" : "OFF"}

            <span
              className="sound-indicator"
              aria-hidden="true"
            >
              <span></span>
              <span></span>
              <span></span>
              <span></span>
            </span>

          </button>

          <button
            type="button"
            className="sound-toggle"
            aria-label="Toggle CRT scanlines"
            aria-pressed={crtEnabled}
            onClick={() => {
              onChangeCRT(!crtEnabled);
              playCommandSound();
            }}
          >
            CRT {crtEnabled ? "ON" : "OFF"}
          </button>

          <span>
            UTF-8 | V1.0
          </span>

        </div>

      </section>

      <AchievementToast
        key={activeToast?.id || "empty"}
        achievement={activeToast}
      />
    </>
  );
}
