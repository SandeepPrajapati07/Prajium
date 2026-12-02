import Link from "next/link";
import Scene from "@/components/shared/scene";
import MotionRuntime from "@/components/animations/motion-runtime";

export default function NotFound() {
  return (
    <div className="status-page">
      <div className="status-scene">
        <Scene id="nf" sunX={800} sunY={560} decorative />
      </div>
      <div className="status-copy">
        <p className="eyebrow">Error 404</p>
        <h1>
          This trail <em>doesn&apos;t exist.</em>
        </h1>
        <p className="lead">The page you&apos;re looking for has moved or never existed.</p>
        <Link className="btn btn-solid" href="/">
          Back to home <span aria-hidden="true">→</span>
        </Link>
      </div>
      <MotionRuntime />
    </div>
  );
}
