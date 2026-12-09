import { useState, useEffect, useRef } from "react";
import "./Upgrade.css";

import Upgradevideo from "../assets/videos/upgrade.mp4";

import smallUpgrade from "../assets/images/home/small-images/small-upgrade.jpg";
import mediumUpgrade from "../assets/images/home/medium-images/medium-upgrade.jpg";
import largeUpgrade from "../assets/images/home/large-images/large-upgrade.jpg";

import smallUpgradeIcon from "../assets/images/icons/small-icons/small-upgrade-icon.png";
import mediumUpgradeIcon from "../assets/images/icons/medium-icons/medium-upgrade-icon.png";
import largeUpgradeIcon from "../assets/images/icons/large-icons/large-upgrade-icon.png";

function Upgrade() {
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
      className="upgrade-container"
      ref={sectionref}
    >
      <video
        ref={videoref}
        className="upgrade-video"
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
          src={Upgradevideo}
          type="video/mp4"
        />
      </video>

      {videoFinished && (
        <picture className="upgrade-images">
          <source
            media="(max-width: 767px)"
            srcSet={smallUpgrade}
          />
          <source
            media="(max-width: 1068px) and (max-height: 733px)"
            srcSet={mediumUpgrade}
          />
          <img
            src={largeUpgrade}
            alt="iPhone Dou"
          />
        </picture>
      )}

            <div className="upgrade-text-and-icon-container">
                <div className="upgrade-icon-container">
                    <picture>
                        <source
                            media="(max-width:959px)"
                            srcSet={smallUpgradeIcon}
                        />
                        <source 
                            media="(max-width:1068px) and (max-height:733px)"
                            srcSet={mediumUpgradeIcon}
                        />
                        <img src={largeUpgradeIcon} alt="upgrade Series Icon" />
                    </picture>
                </div>
                <div className="upgrade-text">
                    <h2>Love it.Lease it.Upgrade it.<sup>2</sup></h2> 
                    <div className="upgrade-btns">
                        <a href="#" id="upgrade-learn-btn">Learn more</a>
                    </div>  
                </div>
            </div>

    </section>
  );
}

export default Upgrade;