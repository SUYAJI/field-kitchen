import { createRoot } from "react-dom/client";
import { MotionConfig } from "motion/react";
import App from "./app/App.tsx";
import { applySeasonalColors } from "./app/season";
import "@fontsource/dela-gothic-one/400.css";
import "@fontsource-variable/newsreader/wght.css";
import "@fontsource-variable/newsreader/wght-italic.css";
import "@fontsource-variable/schibsted-grotesk/index.css";
import "./styles/index.css";

applySeasonalColors();

createRoot(document.getElementById("root")!).render(
  <MotionConfig reducedMotion="user">
    <App />
  </MotionConfig>,
);
