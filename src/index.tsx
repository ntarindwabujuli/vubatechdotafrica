import "index.css";

import { createRoot } from "react-dom/client";
import { MotionConfig } from "framer-motion";

import App from "@/App";
import { BrowserRouter as Router } from "react-router-dom";

const container = document.getElementById("root") as HTMLDivElement;
const root = createRoot(container);

root.render(
  <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
    <MotionConfig reducedMotion="user">
      <App />
    </MotionConfig>
  </Router>
);
