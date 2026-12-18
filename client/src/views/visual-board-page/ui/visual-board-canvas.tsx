"use client";

import { useEffect, useRef, useState } from "react";
import { Excalidraw } from "@excalidraw/excalidraw";
import type { ExcalidrawImperativeAPI } from "@excalidraw/excalidraw/types";
import "@excalidraw/excalidraw/index.css";
import { useTheme } from "next-themes";
import { useParams } from "next/navigation";
import { useUpdateVisualBoard, useVisualBoard } from "@/entity/visual-board";
import { socket } from "@/shared/api/websockets";
import { queryClient } from "@/shared/lib/query-client";

export const VisualBoardCanvas = () => {
  const { resolvedTheme } = useTheme();
  const { companyId } = useParams<{ companyId: string }>();
  const {
    data: visualBoard,
    isLoading,
    isError,
  } = useVisualBoard(companyId, Boolean(companyId));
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

  useEffect(() => {
    if (!excalidrawAPI || !visualBoard?.data) return;

    const { elements, files } = visualBoard.data;

    excalidrawAPI.updateScene({
      elements,
      appState: {
        viewBackgroundColor,
      },
    });

    if (files) {
      excalidrawAPI.addFiles(Object.values(files));
    }
  }, [excalidrawAPI, visualBoard?.data, viewBackgroundColor]);

  //WEBSOCKETS
  useEffect(() => {
    socket.emit("join-visual-board", companyId);
  }, [companyId]);

  useEffect(() => {
    socket.on("visual-board-updated", () => {
      queryClient.invalidateQueries({
        queryKey: ["visual-board", companyId],
      });
    });

    return () => {
      socket.off("visual-board-updated");
    };
  }, [companyId]);

  if (isLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        Loading board...
      </div>
    );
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
        UIOptions={{
          tools: {
            image: false,
          },
        }}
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
