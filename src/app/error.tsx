"use client"; // Error boundaries must be Client Components

import { useEffect } from "react";

export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    // Hook up an error reporting service (e.g. Sentry) here.
    console.error(error);
  }, [error]);

  return (
    <div className="status-page">
      <div className="status-copy">
        <p className="eyebrow">Something went wrong</p>
        <h1>
          We hit a <em>rough patch.</em>
        </h1>
        <p className="lead">An unexpected error occurred. You can try again, or come back in a moment.</p>
        <button className="btn btn-solid" onClick={() => retry()}>
          Try again
        </button>
      </div>
    </div>
  );
}
