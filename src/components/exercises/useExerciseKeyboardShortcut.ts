import { useEffect, RefObject } from "react";

interface ExerciseKeyboardShortcutProps {
  containerRef: RefObject<HTMLElement | null>;
  onSubmit?: () => void;
  onReset?: () => void;
  disabled?: boolean;
  isSubmitted?: boolean;
}

export function useExerciseKeyboardShortcut({
  containerRef,
  onSubmit,
  onReset,
  disabled = false,
  isSubmitted = false,
}: ExerciseKeyboardShortcutProps) {
  useEffect(() => {
    if (disabled) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      // 1) Ctrl + Enter or Cmd + Enter -> Submit / Check or Reset
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        if (!containerRef.current) return;

        const activeEl = document.activeElement;

        // Skip if active element is inside an edit modal or teacher configuration dialog
        if (activeEl?.tagName === "INPUT" || activeEl?.tagName === "TEXTAREA") {
          const modal = activeEl.closest(".fixed, [role='dialog']");
          if (modal) {
            return;
          }
        }

        const isInsideActiveEl = activeEl ? containerRef.current.contains(activeEl) : false;

        // Check if focus is inside another exercise container
        const allContainers = Array.from(
          document.querySelectorAll("[data-exercise-container='true']")
        );
        const focusedInAnother = allContainers.some(
          (c) => c !== containerRef.current && activeEl && c.contains(activeEl)
        );

        if (focusedInAnother) return;

        let isHovered = false;
        try {
          isHovered = containerRef.current.matches(":hover");
        } catch {
          isHovered = false;
        }

        // Execute if focus is inside or if hovered (or if it's the only exercise container)
        const isOnlyContainer = allContainers.length <= 1;

        if (isInsideActiveEl || isHovered || isOnlyContainer) {
          e.preventDefault();
          e.stopPropagation();

          if (!isSubmitted && onSubmit) {
            onSubmit();
          } else if (isSubmitted) {
            if (onReset) {
              onReset();
            } else if (onSubmit) {
              onSubmit();
            }
          }
        }
      }

      // 2) Ctrl + Shift + R or Cmd + Shift + R -> Reset
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === "R" || e.key === "r")) {
        if (!containerRef.current) return;

        const activeEl = document.activeElement;
        const isInsideActiveEl = activeEl ? containerRef.current.contains(activeEl) : false;

        let isHovered = false;
        try {
          isHovered = containerRef.current.matches(":hover");
        } catch {
          isHovered = false;
        }

        if (isInsideActiveEl || isHovered) {
          e.preventDefault();
          e.stopPropagation();
          if (onReset) {
            onReset();
          }
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown, true);
    return () => window.removeEventListener("keydown", handleKeyDown, true);
  }, [containerRef, onSubmit, onReset, disabled, isSubmitted]);
}
