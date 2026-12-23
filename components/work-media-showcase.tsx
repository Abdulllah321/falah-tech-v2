"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import type {
  WorkProjectGalleryItem,
  WorkProjectIntroVideo,
} from "@/data/work-projects";

export function ProjectIntroVideo({
  video,
  projectTitle,
}: {
  video: WorkProjectIntroVideo;
  projectTitle: string;
}) {
  const [posterMissing, setPosterMissing] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [videoMissing, setVideoMissing] = useState(false);

  return (
    <div className="workVideoCard">
      <div className="workVideoStage">
        {playing && video.videoSrc && !videoMissing ? (
          <video
            className="workVideoPlayer"
            src={video.videoSrc}
            poster={!posterMissing ? video.posterSrc : undefined}
            controls
            autoPlay
            playsInline
            onError={() => setVideoMissing(true)}
          />
        ) : (
          <div className="workVideoPosterWrap">
            {!posterMissing ? (
              <img
                className="workVideoPoster"
                src={video.posterSrc}
                alt={`${projectTitle} walkthrough preview`}
                onError={() => setPosterMissing(true)}
              />
            ) : (
              <div className="workMediaPlaceholder">
                <span className="workMediaBadge">Intro video &amp; poster slot</span>
                <strong>{video.title}</strong>
                <p>
                  Drop your generated image at <code>public{video.posterSrc}</code>
                  {video.videoSrc ? (
                    <>
                      {" "}
                      and video at <code>public{video.videoSrc}</code>
                    </>
                  ) : null}
                </p>
              </div>
            )}

            <button
              type="button"
              className="workVideoPlayBtn"
              aria-label={`Play ${video.title}`}
              onClick={() => setPlaying(true)}
            >
              <span className="workVideoPlayIcon" aria-hidden="true">
                <Play size={22} fill="currentColor" />
              </span>
              <span>
                <strong>Watch walkthrough</strong>
                <small>{video.duration}</small>
              </span>
            </button>
          </div>
        )}
      </div>

      {videoMissing && (
        <p className="workVideoNotice">
          Video file not added yet — place your walkthrough clip at{" "}
          <code>public{video.videoSrc}</code> and it will play here automatically.
        </p>
      )}
    </div>
  );
}

export function ProjectVisualGallery({
  items,
}: {
  items: WorkProjectGalleryItem[];
}) {
  const [missingMap, setMissingMap] = useState<Record<string, boolean>>({});

  return (
    <div className="workGalleryGrid">
      {items.map((item, idx) => {
        const isMissing = Boolean(missingMap[item.src]);

        return (
          <figure
            className={`workGalleryCard${idx === 0 ? " workGalleryCard--wide" : ""}`}
            key={item.src}
          >
            <div className="workGalleryMedia">
              {!isMissing ? (
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  onError={() =>
                    setMissingMap((prev) => ({ ...prev, [item.src]: true }))
                  }
                />
              ) : (
                <div className="workMediaPlaceholder workMediaPlaceholder--light">
                  <span className="workMediaBadge">{item.tag}</span>
                  <strong>{item.title}</strong>
                  <p>
                    Save generated image as <code>public{item.src}</code>
                  </p>
                </div>
              )}
            </div>
            <figcaption className="workGalleryCaption">
              <span className="workGalleryTag">{item.tag}</span>
              <h3>{item.title}</h3>
              <p>{item.caption}</p>
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}
