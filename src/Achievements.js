
const STORAGE_KEY = "beyondos-achievements-v1";

export const achievements = [
  {
    id: "first-contact",
    name: "First Contact",
    icon: "💻",
    description: "Execute your first command."
  },
  {
    id: "identity-hunter",
    name: "Identity Hunter",
    icon: "👤",
    description: "Discover the developer identity."
  },
  {
    id: "project-explorer",
    name: "Project Explorer",
    icon: "📂",
    description: "Explore the project directory."
  },
  {
    id: "tech-enthusiast",
    name: "Tech Enthusiast",
    icon: "⚙️",
    description: "Explore the technology arsenal."
  },
  {
    id: "credential-hunter",
    name: "Credential Hunter",
    icon: "🏅",
    description: "Visit the certification vault."
  },
  {
    id: "system-intruder",
    name: "System Intruder",
    icon: "🛡️",
    description: "Launch the hacking simulation."
  },
  {
    id: "secret-hunter",
    name: "Secret Hunter",
    icon: "🔑",
    description: "Discover the secret command."
  },
  {
    id: "matrix-walker",
    name: "Matrix Walker",
    icon: "🟢",
    description: "Toggle the Matrix engine."
  },
  {
    id: "curious-explorer",
    name: "Curious Explorer",
    icon: "🧭",
    description: "Discover five hidden commands."
  },
  {
    id: "beyond-master",
    name: "Beyond Master",
    icon: "👑",
    description: "Unlock all other achievements."
  }
];

const hiddenCommands = [
  "secret",
  "sudo",
  "unlock",
  "coffee",
  "42"
];

const commandAchievements = {
  about: "identity-hunter",
  whoami: "identity-hunter",
  projects: "project-explorer",
  skills: "tech-enthusiast",
  certs: "credential-hunter",
  hack: "system-intruder",
  secret: "secret-hunter",
  matrix: "matrix-walker"
};

export function loadAchievements() {
  try {
    const saved = JSON.parse(
      localStorage.getItem(STORAGE_KEY)
    );

    const validIds = achievements.map(
      achievement => achievement.id
    );

    return {
      unlocked: Array.isArray(saved?.unlocked)
        ? [...new Set(saved.unlocked)].filter(
            id => validIds.includes(id)
          )
        : [],

      discovered: Array.isArray(saved?.discovered)
        ? [...new Set(saved.discovered)].filter(
            command => hiddenCommands.includes(command)
          )
        : []
    };
  } catch {
    return {
      unlocked: [],
      discovered: []
    };
  }
}

export function saveAchievements(data) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(data)
    );
  } catch {
    // Portfolio remains usable if storage is unavailable.
  }
}

export function trackAchievement(command, previous) {
  const unlocked = new Set(previous.unlocked);
  const discovered = new Set(previous.discovered);

  const newlyUnlocked = [];

  function unlock(id) {
    if (!unlocked.has(id)) {
      unlocked.add(id);

      const achievement = achievements.find(
        item => item.id === id
      );

      if (achievement) {
        newlyUnlocked.push(achievement);
      }
    }
  }

  // First successful command.
  unlock("first-contact");

  // Command-specific achievements.
  if (
    Object.prototype.hasOwnProperty.call(
      commandAchievements,
      command
    )
  ) {
    unlock(commandAchievements[command]);
  }

  // Track unique hidden commands.
  if (hiddenCommands.includes(command)) {
    discovered.add(command);
  }

  if (discovered.size >= 5) {
    unlock("curious-explorer");
  }

  // Unlock the final achievement.
  const allOthersUnlocked = achievements
    .filter(item => item.id !== "beyond-master")
    .every(item => unlocked.has(item.id));

  if (allOthersUnlocked) {
    unlock("beyond-master");
  }

  return {
    data: {
      unlocked: [...unlocked],
      discovered: [...discovered]
    },
    newlyUnlocked
  };
}
