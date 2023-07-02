import "index.css";

import { createRoot } from "react-dom/client";

import App from "@/App";
import { BrowserRouter as Router } from "react-router-dom";

const container = document.getElementById("root") as HTMLDivElement;
const root = createRoot(container);

root.render(
  <Router>
    <App />
  </Router>
);
