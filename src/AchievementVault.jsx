
import { achievements } from "./Achievements";

export default function AchievementVault({ data }) {
  const total = achievements.length;
  const unlockedCount = data.unlocked.length;

  const progress = Math.round(
    (unlockedCount / total) * 100
  );

  return (
    <div className="achievement-vault">

      <div className="vault-heading">

        <h2>🏆 ACHIEVEMENT VAULT</h2>

        <span>
          {unlockedCount} / {total} UNLOCKED
        </span>

      </div>

      <p className="vault-description">
        Explore. Discover. Unlock.
        Every interaction brings new possibilities.
      </p>

      <div className="vault-progress-info">
        <span>EXPLORATION PROGRESS</span>
        <span>{progress}%</span>
      </div>

      <div
        className="vault-progress-track"
        role="progressbar"
        aria-label="Achievement progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress}
      >
        <div
          className="vault-progress-fill"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="achievement-grid">

        {achievements.map(achievement => {
          const unlocked = data.unlocked.includes(
            achievement.id
          );

          return (
            <article
              key={achievement.id}
              className={
                `achievement-card ${
                  unlocked
                    ? "achievement-unlocked"
                    : "achievement-locked"
                }`
              }
            >

              <div className="achievement-icon">
                {unlocked ? achievement.icon : "🔒"}
              </div>

              <div className="achievement-details">

                <h3>{achievement.name}</h3>

                <p>{achievement.description}</p>

                <span className="achievement-status">
                  {unlocked ? "UNLOCKED" : "LOCKED"}
                </span>

              </div>

            </article>
          );
        })}

      </div>

      {progress === 100 && (
        <div className="master-message">

          <h2>👑 BEYOND MASTER</h2>

          <p>
            You have discovered every achievement.
          </p>

          <p>
            Imagination has no limits.
          </p>

        </div>
      )}

    </div>
  );
}

export function AchievementToast({ achievement }) {
  if (!achievement) return null;

  return (
    <div
      className="achievement-toast"
      role="status"
    >

      <div className="toast-icon">
        {achievement.icon}
      </div>

      <div className="toast-details">

        <span>ACHIEVEMENT UNLOCKED</span>

        <h3>{achievement.name}</h3>

        <p>{achievement.description}</p>

      </div>

    </div>
  );
}
