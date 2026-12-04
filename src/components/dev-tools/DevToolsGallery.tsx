"use client";

import { useRef, useState } from "react";
import DevToolCard from "./DevToolCard";
import DevToolModal from "./DevToolModal";
import { devTools, type DevTool } from "./devTools";
import styles from "./DevToolsGallery.module.css";

export default function DevToolsGallery() {
  const [selectedTool, setSelectedTool] = useState<DevTool | null>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);

  return (
    <>
      <div className={styles.grid}>
        {devTools.map((tool) => (
          <DevToolCard
            key={tool.id}
            tool={tool}
            onSelect={(button) => {
              openerRef.current = button;
              setSelectedTool(tool);
            }}
          />
        ))}
      </div>
      <DevToolModal
        tool={selectedTool}
        onClose={() => {
          setSelectedTool(null);
          openerRef.current?.focus({ preventScroll: true });
        }}
      />
    </>
  );
}
