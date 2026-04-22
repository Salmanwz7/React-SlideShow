

import { useEffect, useRef, useState } from "react";
import "./themes.css";

export default function SlideViewer({ photos, currentIndex, theme, onNext, onPrev }) {
  /* what is useRef?
    It's like putting a name tag on an element 
    so you can access it later. 
    we use it to call requestFullscreen()*/
  const stageRef = useRef(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  /* ===============================
     FULLSCREEN STATE SYNC
  =============================== */
  useEffect(() => {
    function handleFullscreenChange() {
      setIsFullscreen(Boolean(document.fullscreenElement));
    }

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  /* ===============================
     EARLY EXIT
  =============================== */
  if (!photos.length) {
    return (
      <section>
        <h2>Stage</h2>
        <p>No photos loaded</p>
      </section>
    );
  }

  const photo = photos[currentIndex];

  /* ===============================
     FULLSCREEN TOGGLE
  =============================== */
  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      stageRef.current.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  }

  /* ===============================
     RENDER
  =============================== */
  return (
    <section>
      <h2>Stage</h2>

      <div className="stage-top-controls">
        <button onClick={toggleFullscreen}>
          {isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
        </button>
      </div>

      <div
        ref={stageRef}
        className={`stage stage-container theme-${theme} ${
          isFullscreen ? "stage-fullscreen" : "stage-normal"
        }`}
      >

        <button className="nav-arrow right" onClick={onNext}>
          ❯
        </button>

        <button className="nav-arrow left" onClick={onPrev}>
          ❮
        </button>

        {photo.type === "css" ? (
          <div
            className={`slide-media ${photo.className}`}
            role="img"
            aria-label={photo.caption}
          />
        ) : (
          <div
            className="slide-media slide-image"
            role="img"
            aria-label={photo.caption}
            style={{ backgroundImage: `url(${photo.src})` }}
          />
        )}

      </div>

      {!isFullscreen && (
        <p className="caption stage-caption">{photo.caption}</p>
      )}
    </section>
  );
}