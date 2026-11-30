
import { profile } from "./PortfolioData";

export const commands = {
  help: `BEYOND OS — COMMAND DIRECTORY
----------------------------------------

PORTFOLIO COMMANDS
  about         Developer identity
  skills        Technology arsenal
  projects      Interactive project directory
  certs         Certification vault
  resume        View resume
  contact       Communication channels

SOCIAL COMMANDS
  github        Open GitHub profile
  linkedin      Open LinkedIn profile
  stats         Live public GitHub statistics

SYSTEM COMMANDS
  whoami        Developer identity
  neofetch      Developer system information
  ls            List portfolio directories
  cat           Read portfolio information
  date          Current date and time
  echo          Print a message
  status        System status
  clear         Clear terminal

ADVANCED COMMANDS
  hack          Launch visual simulation
  matrix        Toggle Matrix animation
  mission       Developer philosophy
  reboot        Restart BeyondOS
  exit          End exploration
  achievements  View achievement vault

AUDIO COMMANDS
  sound         Toggle sound engine
  sound on      Enable sound
  sound off     Disable sound
  sound status  Display audio settings

THEME COMMANDS
  theme         Display available themes
  theme purple  Cyber Purple
  theme green   Matrix Green
  theme cyan    Cyber Cyan
  theme red     Red Alert
  theme reset   Restore default theme

DISPLAY COMMANDS
  crt           Toggle CRT scanlines
  crt on        Enable scanlines
  crt off       Disable scanlines
  crt status    Display CRT settings

----------------------------------------
KEYBOARD SHORTCUTS
  TAB           Autocomplete
  UP / DOWN     Command history
  CTRL + L      Clear terminal

SYSTEM HINT:
Not every command is documented.
Curiosity unlocks hidden possibilities.

Discover all 10 achievements to become
a BEYOND MASTER.`,

  whoami: `${profile.name}
${profile.role}
${profile.motto}`,

  ls: `PORTFOLIO DIRECTORY
----------------------------------------
📁 about/
📁 projects/
📁 skills/
📁 certifications/
📁 contact/
🏆 achievements/
📄 resume.pdf
📄 README.md
🔒 classified/
----------------------------------------
Try: cat about

Some files require curiosity,
not administrator privileges.`,

  readme: `WELCOME TO BEYOND OS
----------------------------------------

An interactive developer portfolio
inspired by command-line interfaces.

Built using React, Vite and JavaScript.

FEATURES:
  Interactive terminal
  Developer portfolio
  Cinematic boot sequence
  Matrix animation
  Hidden commands
  Achievement system
  Optional sound effects
  Four dynamic themes
  CRT display effects

Explore. Discover. Innovate.

Going Beyond Imagination.`
};

export const richCommands = [
  "about",
  "projects",
  "skills",
  "certs",
  "contact",
  "resume"
];

export const commandNames = [
  ...Object.keys(commands),
  ...richCommands,
  "neofetch",
  "github",
  "linkedin",
  "stats",
  "cat",
  "date",
  "echo",
  "status",
  "clear",
  "hack",
  "matrix",
  "mission",
  "reboot",
  "exit",
  "achievements",
  "sound",
  "theme",
  "crt"
];
