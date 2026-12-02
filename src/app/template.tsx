import { ViewTransition } from "react";

/**
 * Templates re-mount on every navigation, so this ViewTransition plays an
 * exit animation for the old page and an enter animation for the new one.
 * Purely visual (no DOM mutation), so it is safe for hydration.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      {children}
    </ViewTransition>
  );
}
