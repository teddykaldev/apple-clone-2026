import { useState, useEffect, useRef } from "react";
import "./IphoneDou.css";

import iphonedouvideo from "../assets/videos/iphonedou.mp4";

import smalliphonedou from "../assets/images/home/small-images/small-ihonedou.jpg";
import mediumiphonedou from "../assets/images/home/medium-images/medium-iphonedou.jpg";
import largeiphonedou from "../assets/images/home/large-images/large-iphonedou.jpg";

function IphoneDou() {
  const [videoFinished, setVideoFinished] = useState(false);

  const sectionref = useRef(null);
  const videoref = useRef(null);

  useEffect(() => {
    const section = sectionref.current;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const video = videoref.current;

        if (!video) return;

        if (entry.isIntersecting) {

          setVideoFinished(false);
          video.currentTime = 0;
          video.play().catch((error) => {
            console.log("Video playback failed:", error);
          });

        } else {
          video.pause();
        }
      },
      {
        threshold: 0.3,
      }
    );

    if (section) {
      observer.observe(section);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section
      className="iphonedou-container"
      ref={sectionref}
    >
      <video
        ref={videoref}
        className="iphonedou-video"
        muted
        playsInline
        preload="metadata"
        hidden={videoFinished}
        onEnded={() => {
          setVideoFinished(true);
        }}
        onError={() => {
          setVideoFinished(true);
        }}
      >
        <source
          src={iphonedouvideo}
          type="video/mp4"
        />
      </video>

      {videoFinished && (
        <picture className="iphonedou-images">
          <source
            media="(max-width: 767px)"
            srcSet={smalliphonedou}
          />
          <source
            media="(max-width: 1068px) and (max-height: 733px)"
            srcSet={mediumiphonedou}
          />
          <img
            src={largeiphonedou}
            alt="iPhone Dou"
          />
        </picture>
      )}

      <div className="iphonedou-text">
        <h1>iPhone Dou</h1>
        <h2>Hello,hello</h2>
        <div className="iphonedou-btns">
          <a href="#" id="iphonedou-learn-btn">
            Learn more
          </a>
          <a href="#" id="iphonedou-buy-btn">
            Buy
          </a>
        </div>
      </div>

    </section>
  );
}

export default IphoneDou;