import { Mark } from "@/components/shared/logo";
import { siteConfig } from "@/config/site";

/** Fixed, decorative layers driven by the motion runtime. */
export default function PageOverlays() {
  return (
    <>
      <div className="preloader" aria-hidden="true">
        <div className="pl-inner">
          <Mark className="mark pl-mark" />
          <div className="pl-word">{siteConfig.name}</div>
          <div className="pl-count">
            <span>0</span>%
          </div>
        </div>
      </div>
      <div className="progress" aria-hidden="true" />
      <div className="cursor" aria-hidden="true">
        <span className="cursor-label" />
      </div>
      <div className="toast" role="status" aria-live="polite" />
    </>
  );
}
