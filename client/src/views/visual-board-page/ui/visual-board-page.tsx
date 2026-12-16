"use client";

import dynamic from "next/dynamic";

const VisualBoardCanvas = dynamic(
  () => import("./visual-board-canvas").then((mod) => mod.VisualBoardCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full items-center justify-center">
        Loading board...
      </div>
    ),
  },
);

const VisualBoardPage = () => {
  return (
    <div style={{ width: "100%", height: "calc(100vh - 51px)" }}>
      <VisualBoardCanvas />
    </div>
  );
};

export default VisualBoardPage;
