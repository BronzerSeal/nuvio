"use client";

import { useEffect, useState } from "react";
import { Excalidraw } from "@excalidraw/excalidraw";
import type { ExcalidrawImperativeAPI } from "@excalidraw/excalidraw/types";
import "@excalidraw/excalidraw/index.css";
import { useTheme } from "next-themes";

export const VisualBoardCanvas = () => {
  const { resolvedTheme } = useTheme();
  const [excalidrawAPI, setExcalidrawAPI] =
    useState<ExcalidrawImperativeAPI | null>(null);
  const isDark = resolvedTheme === "dark";
  const viewBackgroundColor = isDark ? "#524c44" : "#f5f2e9";

  useEffect(() => {
    excalidrawAPI?.updateScene({
      appState: { viewBackgroundColor },
    });
  }, [excalidrawAPI, viewBackgroundColor]);

  return (
    <div className="h-full w-full">
      <Excalidraw
        theme={isDark ? "dark" : "light"}
        excalidrawAPI={setExcalidrawAPI}
        initialData={{
          appState: {
            viewBackgroundColor,
          },
        }}
      />
    </div>
  );
};
