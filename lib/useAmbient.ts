"use client";

import { useCallback, useEffect, useRef } from "react";
import { createAmbientEngine, type AmbientEngine, type SoundStyle } from "./ambient";

/** `unlock()` must be called from a click/tap handler (browsers block audio otherwise). */
export function useAmbient({ on, style, room }: { on: boolean; style: SoundStyle; room: number }) {
  const engine = useRef<AmbientEngine | null>(null);

  const unlock = useCallback(() => {
    engine.current ??= createAmbientEngine();
    engine.current?.resume();
  }, []);

  useEffect(() => {
    engine.current?.apply(on, style);
  }, [on, style]);

  useEffect(() => {
    engine.current?.chord(room);
  }, [room]);

  useEffect(
    () => () => {
      engine.current?.destroy();
      engine.current = null;
    },
    [],
  );

  return { unlock };
}
