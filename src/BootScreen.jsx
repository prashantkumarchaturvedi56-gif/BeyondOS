
import { useEffect, useState } from "react";

const bootMessages = [
  "Initializing virtual kernel...",
  "Loading developer identity...",
  "Mounting project directory...",
  "Loading technology arsenal...",
  "Initializing Matrix engine...",
  "Loading certification vault...",
  "Establishing guest session...",
  "All systems operational."
];

export default function BootScreen({ onComplete }) {
  const [step, setStep] = useState(0);

  const progress = Math.round(
    (step / bootMessages.length) * 100
  );

  const complete = step === bootMessages.length;

  useEffect(() => {
    if (complete) {
      const timeout = setTimeout(onComplete, 1000);

      return () => clearTimeout(timeout);
    }

    const timeout = setTimeout(() => {
      setStep(prev => prev + 1);
    }, 350);

    return () => clearTimeout(timeout);
  }, [step, complete, onComplete]);

  return (
    <div className="boot-screen">

      <div className="boot-scanlines"></div>

      <div className="boot-container">

        <div className="bios-label">
          BEYOND SYSTEMS // BIOS v1.0
        </div>

        <h1 className="boot-logo">
          BEYOND OS
        </h1>

        <p className="boot-subtitle">
          GOING BEYOND IMAGINATION
        </p>

        <div className="boot-divider"></div>

        <div className="boot-log">

          {bootMessages.slice(0, step).map(
            (message, index) => (
              <div
                className="boot-log-line"
                key={index}
              >
                <span className="boot-ok">
                  [ OK ]
                </span>

                <span>{message}</span>
              </div>
            )
          )}

          {!complete && (
            <div className="boot-pending">
              [ ... ] Processing
              <span className="boot-blink">_</span>
            </div>
          )}

        </div>

        <div className="boot-progress-info">
          <span>SYSTEM INITIALIZATION</span>
          <span>{progress}%</span>
        </div>

        <div
          className="boot-progress-track"
          role="progressbar"
          aria-label="System initialization"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
        >
          <div
            className="boot-progress-fill"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        {complete ? (
          <div className="access-granted">
            ACCESS GRANTED
          </div>
        ) : (
          <p className="boot-status">
            PLEASE WAIT — LOADING SYSTEM MODULES
          </p>
        )}

        <button
          className="skip-boot"
          onClick={onComplete}
        >
          SKIP INITIALIZATION →
        </button>

      </div>

      <div className="boot-copyright">
        BEYOND OS // DEVELOPER EDITION
      </div>

    </div>
  );
}
