"use client";

import { useEffect, useRef, useState } from "react";
import { Excalidraw } from "@excalidraw/excalidraw";
import type { ExcalidrawImperativeAPI } from "@excalidraw/excalidraw/types";
import "@excalidraw/excalidraw/index.css";
import { useTheme } from "next-themes";
import { useParams } from "next/navigation";
import { useUpdateVisualBoard, useVisualBoard } from "@/entity/visual-board";

export const VisualBoardCanvas = () => {
  const { resolvedTheme } = useTheme();
  const { companyId } = useParams<{ companyId: string }>();
  const { data: visualBoard, isLoading, isError } = useVisualBoard(
    companyId,
    Boolean(companyId),
  );
  const { mutate: saveVisualBoard } = useUpdateVisualBoard();
  const saveTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [excalidrawAPI, setExcalidrawAPI] =
    useState<ExcalidrawImperativeAPI | null>(null);
  const isDark = resolvedTheme === "dark";
  const viewBackgroundColor = isDark ? "#f8f9fa" : "#fffce8";

  useEffect(() => {
    excalidrawAPI?.updateScene({
      appState: { viewBackgroundColor },
    });
  }, [excalidrawAPI, viewBackgroundColor]);

  useEffect(() => {
    return () => {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }
    };
  }, []);

  if (isLoading) {
    return <div className="flex h-full items-center justify-center">Loading board...</div>;
  }

  if (isError || !visualBoard) {
    return (
      <div className="flex h-full items-center justify-center">
        Visual board not found
      </div>
    );
  }

  return (
    <div className="h-full w-full">
      <Excalidraw
        theme={isDark ? "dark" : "light"}
        excalidrawAPI={setExcalidrawAPI}
        initialData={{
          ...visualBoard.data,
          appState: {
            ...visualBoard.data.appState,
            viewBackgroundColor,
          },
        }}
        onChange={(elements, appState, files) => {
          if (saveTimeoutRef.current) {
            clearTimeout(saveTimeoutRef.current);
          }

          const data = {
            elements,
            appState: {
              viewBackgroundColor: appState.viewBackgroundColor,
              theme: appState.theme,
            },
            files,
          };

          saveTimeoutRef.current = setTimeout(() => {
            saveVisualBoard({ companyId, data });
          }, 500);
        }}
      />
    </div>
  );
};
