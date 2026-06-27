import { Outlet } from "@tanstack/react-router";
import * as React from "react";
import { useTheme } from "@glaze/core/hooks";

export function RootView() {
  useTheme();

  return (
    <div className="h-full relative">
      <Outlet />
    </div>
  );
}
