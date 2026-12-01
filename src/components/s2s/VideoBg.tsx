import { HOME_BG_VIDEO } from "@/lib/gang-data";
import { useSiteMedia } from "./site-media";

/** Full-bleed looping local video background (audio controlled by SiteMusic). */
export function VideoBg() {
  const { setVideoNode } = useSiteMedia();

  return (
    <div className="video-bg" aria-hidden="true">
      <video
        ref={setVideoNode}
        src={HOME_BG_VIDEO}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        disablePictureInPicture
        controls={false}
      />
    </div>
  );
}
