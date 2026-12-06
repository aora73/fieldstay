import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider, createRouter } from "@tanstack/react-router";
import { getRouter } from "./router";
import "./styles.css";

// GitHub Pages is served under /fieldstay/
const basepath = "/fieldstay";

const router = getRouter();
// Force basepath for static Pages deploy
if ("basepath" in router) {
  (router as any).basepath = basepath;
}

const rootEl = document.getElementById("root");
if (rootEl) {
  createRoot(rootEl).render(
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>,
  );
}
