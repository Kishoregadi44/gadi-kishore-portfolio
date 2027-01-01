import { Component, lazy, Suspense, type ReactNode } from "react";
import { resumePath } from "../ResumeDownload";

const Scene = lazy(() => import("./Scene"));

function Still() {
  return (
    <a href={resumePath} download aria-label="Download resume" className="block size-full focus-visible:outline-4 focus-visible:outline-orange-600">
      <img src="/gadget.webp" alt="" className="size-full" />
    </a>
  );
}

class ModelBoundary extends Component<{ children: ReactNode }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? <Still /> : this.props.children;
  }
}

export function HeroGadget() {
  return (
    <div className="relative w-full max-w-[310px] sm:max-w-[350px] lg:max-w-[456px] aspect-[10/12] drop-shadow-[0_18px_15px_rgba(38,24,9,0.16)]">
      <ModelBoundary>
        <Suspense fallback={<Still />}>
          <Scene fallback={<Still />} />
        </Suspense>
      </ModelBoundary>
    </div>
  );
}
