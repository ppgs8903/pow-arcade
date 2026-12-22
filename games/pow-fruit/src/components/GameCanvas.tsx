import { useEffect, useRef } from "react";
import { GameEngine } from "../game/engine";
import { W, H } from "../game/constants";
import type { Snapshot } from "../game/types";
import { createPlatform } from "@pow-arcade/platform";
import { SAVE_KEY } from "../game/storage";

interface Props {
  onSnapshot: (s: Snapshot) => void;
  engineRef: React.MutableRefObject<GameEngine | null>;
}

/** Owns the canvas + engine lifecycle; forwards pointer input in game coords. */
export function GameCanvas({ onSnapshot, engineRef }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const snapshotRef = useRef(onSnapshot);
  snapshotRef.current = onSnapshot;

  useEffect(() => {
    const canvas = canvasRef.current!;
    let engine: GameEngine | null = null;
    let cancelled = false;
    void createPlatform({ saveKey: SAVE_KEY }).then((platform) => {
      if (cancelled) return;
      engine = new GameEngine(canvas, platform, (s) => snapshotRef.current(s));
      engineRef.current = engine;
      void engine.init();
    });
    return () => {
      cancelled = true;
      engine?.destroy();
      engineRef.current = null;
    };
  }, [engineRef]);

  const toLocal = (e: React.PointerEvent) => {
    const r = canvasRef.current!.getBoundingClientRect();
    return {
      x: ((e.clientX - r.left) / r.width) * W,
      y: ((e.clientY - r.top) / r.height) * H,
    };
  };

  return (
    <canvas
      ref={canvasRef}
      width={W}
      height={H}
      className="game-canvas"
      onContextMenu={(e) => e.preventDefault()}
      onPointerDown={(e) => {
        e.preventDefault();
        // Keep receiving move/up even if the finger slides off the canvas
        // edge mid-drag or mid-hold (common on phones).
        try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* older browsers */ }
        const { x, y } = toLocal(e);
        engineRef.current?.pointerDown(x, y, e.pointerId);
      }}
      onPointerMove={(e) => {
        const { x, y } = toLocal(e);
        engineRef.current?.pointerMove(x, y, e.pointerId);
      }}
      onPointerUp={(e) => engineRef.current?.pointerUp(e.pointerId)}
      onPointerCancel={(e) => engineRef.current?.pointerUp(e.pointerId)}
    />
  );
}
