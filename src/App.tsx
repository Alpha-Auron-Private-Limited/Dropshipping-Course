import { useEffect } from "react";
import academyApp from "./original/app.js?raw";
import "./original/base.css";
import "./original/theme.css";

let started = false;

export default function App() {
  // The academy site is a self-contained bundle: run it once, after its mount node exists.
  useEffect(() => {
    if (started) return;
    started = true;
    const script = document.createElement("script");
    script.type = "module";
    script.textContent = academyApp;
    document.body.appendChild(script);
  }, []);

  return <div id="aaa-root" />;
}
