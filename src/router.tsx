import { createRouter } from "@tanstack/react-router";
import { AppErrorComponent } from "@/lib/error-component";
import { previewPathRewrite } from "@/lib/preview-path-prefix";
import { routeTree } from "./routeTree.gen";

function pagesBase() {
  const raw = import.meta.env.BASE_URL ?? "/";
  const trimmed = raw.endsWith("/") ? raw.slice(0, -1) : raw;
  return trimmed === "" || trimmed === "/" ? undefined : trimmed;
}

export function getRouter() {
  return createRouter({
    routeTree,
    basepath: pagesBase(),
    rewrite: previewPathRewrite(),
    defaultErrorComponent: AppErrorComponent,
  });
}