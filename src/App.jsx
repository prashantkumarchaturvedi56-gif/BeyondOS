
import { useState, useCallback, useEffect } from "react";

import MatrixRain from "./MatrixRain";
import Terminal from "./Terminal";
import BootScreen from "./BootScreen";

import {
  loadTheme,
  applyTheme,
  loadCRT,
  applyCRT
} from "./ThemeEngine";

import "./App.css";
import "./Advanced.css";
import "./Themes.css";

function App() {
  const [booting, setBooting] = useState(
    () => !window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
  );

  const [session, setSession] = useState(0);

  const [matrixEnabled, setMatrixEnabled] =
    useState(true);

  const [theme, setTheme] =
    useState(loadTheme);

  const [crtEnabled, setCRTEnabled] =
    useState(loadCRT);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  useEffect(() => {
    applyCRT(crtEnabled);
  }, [crtEnabled]);

  const finishBoot = useCallback(() => {
    setBooting(false);
  }, []);

  const rebootSystem = useCallback(() => {
    setSession(prev => prev + 1);

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    setBooting(!reduceMotion);
  }, []);

  const toggleMatrix = useCallback(() => {
    setMatrixEnabled(prev => !prev);
  }, []);

  const changeTheme = useCallback(value => {
    const selected = applyTheme(value);

    setTheme(selected);

    return selected;
  }, []);

  const changeCRT = useCallback(value => {
    const enabled = applyCRT(value);

    setCRTEnabled(enabled);

    return enabled;
  }, []);

  return (
    <>
      {crtEnabled && (
        <div
          className="crt-overlay"
          aria-hidden="true"
        />
      )}

      {booting ? (
        <BootScreen onComplete={finishBoot} />
      ) : (
        <>
          {matrixEnabled && (
            <MatrixRain theme={theme} />
          )}

          <main className="portfolio portfolio-enter">

            <header className="hero">

              <div className="system-label">
                ● SYSTEM ONLINE
              </div>

              <h1>BEYOND OS</h1>

              <p className="tagline">
                GOING BEYOND IMAGINATION
              </p>

              <p className="version">
                Developer Operating System v1.0
              </p>

            </header>

            <Terminal
              key={session}
              matrixEnabled={matrixEnabled}
              onToggleMatrix={toggleMatrix}
              onReboot={rebootSystem}
              theme={theme}
              onChangeTheme={changeTheme}
              crtEnabled={crtEnabled}
              onChangeCRT={changeCRT}
            />

            <footer className="footer">
              DESIGNED TO GO BEYOND LIMITS
            </footer>

          </main>
        </>
      )}
    </>
  );
}

export default App;
