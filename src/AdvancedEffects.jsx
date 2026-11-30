
import { useEffect, useState } from "react";

export const secretCommands = {
  sudo: `ACCESS DENIED
----------------------------------------
Nice try, guest.

Administrator privileges are restricted.
Curiosity, however, is unlimited.

[ SECURITY SYSTEM ACTIVE ]`,

  secret: `CLASSIFIED FILE DISCOVERED
----------------------------------------
Security clearance: GRANTED

You found something most visitors miss.

The greatest limitation is not technology.
It is the boundary of our imagination.

Keep exploring.
Keep learning.
Keep building.

- Prashant Kumar Chaturvedi

GOING BEYOND IMAGINATION`,

  mission: `BEYOND OS — MISSION STATEMENT
----------------------------------------

01. Learn continuously.
02. Build meaningful solutions.
03. Solve real-world problems.
04. Embrace challenges.
05. Never stop exploring.

The mission is not just to write code.
The mission is to create an impact.

----------------------------------------
IMAGINATION HAS NO LIMITS.`,

  exit: `TERMINATING GUEST SESSION...
----------------------------------------
Thank you for exploring BeyondOS.

But curiosity should never terminate.

Come back anytime.

[ SESSION REMAINS ACTIVE ]`,

  unlock: `HIDDEN PROTOCOL ACTIVATED
----------------------------------------
Congratulations, Explorer!

You have discovered a hidden command.

Your curiosity is your greatest weapon.

[ SECRET PROTOCOL UNLOCKED ]`,

  coffee: `DEVELOPER FUEL SYSTEM
----------------------------------------
Coffee level     : 100%
Energy level     : 95%
Debugging mode   : ACTIVE
Sleep schedule   : UNKNOWN

Converting caffeine into code...`,

  "42": `THE ANSWER TO LIFE,
THE UNIVERSE,
AND EVERYTHING.

42.

But the real question remains...

What will you build next?`
};

const hackMessages = [
  "Initializing simulation...",
  "Creating virtual connection...",
  "Scanning fictional network...",
  "Analyzing simulated security layers...",
  "Generating virtual access token...",
  "Decrypting fictional data...",
  "Unlocking hidden portfolio module...",
  "Simulation completed successfully."
];

export function HackSequence() {
  const [step, setStep] = useState(0);

  const complete = step >= hackMessages.length;

  const progress = Math.round(
    (step / hackMessages.length) * 100
  );

  useEffect(() => {
    if (complete) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const timer = setTimeout(() => {
      setStep(prev =>
        reduceMotion ? hackMessages.length : prev + 1
      );
    }, reduceMotion ? 0 : 450);

    return () => clearTimeout(timer);
  }, [step, complete]);

  return (
    <div className="hack-container">

      <div className="hack-heading">
        ◈ BEYOND SECURITY PROTOCOL
      </div>

      <p className="hack-warning">
        VISUAL SIMULATION ONLY
      </p>

      <div className="hack-log">

        {hackMessages.slice(0, step).map(
          (message, index) => (
            <p key={index}>
              <span>[ OK ]</span> {message}
            </p>
          )
        )}

        {!complete && (
          <p className="hack-processing">
            [ ... ] Processing_
          </p>
        )}

      </div>

      <div className="hack-progress-label">
        <span>SIMULATION PROGRESS</span>
        <span>{progress}%</span>
      </div>

      <div
        className="hack-progress"
        role="progressbar"
        aria-label="Simulation progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress}
      >
        <div
          className="hack-progress-fill"
          style={{ width: `${progress}%` }}
        />
      </div>

      {complete && (
        <div className="hack-success">

          <h2>ACCESS GRANTED</h2>

          <p>
            You have successfully completed
            the BeyondOS simulation.
          </p>

          <p>
            Try another hidden command.
          </p>

        </div>
      )}

    </div>
  );
}
