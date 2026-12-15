import "./HomepageGallery.css";
import largeappletv from "../HomepageGallery/assets/Large-gallery/large-images/large-apple-tv.jpg";
import largebadmonkey from "../HomepageGallery/assets/Large-gallery/large-images/large-badmonkey.jpg";
import largecharlie from "../HomepageGallery/assets/Large-gallery/large-images/large-charlie.jpg";
import largemargos from "../HomepageGallery/assets/Large-gallery/large-images/large-margos.jpg";
import largemls from "../HomepageGallery/assets/Large-gallery/large-images/large-mls.jpg";
import largeslowhorse from "../HomepageGallery/assets/Large-gallery/large-images/large-slowhorse.jpg";
import largewidows from "../HomepageGallery/assets/Large-gallery/large-images/large-widows.jpg";

import mediumappletv from "../HomepageGallery/assets/Large-gallery/medium-images/medium-apple-tv.jpg";
import mediumbadmonkey from "../HomepageGallery/assets/Large-gallery/medium-images/medium-badmonkey.jpg";
import mediumcharlie from "../HomepageGallery/assets/Large-gallery/medium-images/medium-charlie.jpg";
import mediummargos from "../HomepageGallery/assets/Large-gallery/medium-images/medium-margos.jpg";
import meduimmls from "../HomepageGallery/assets/Large-gallery/medium-images/medium-mls.jpg";
import mediumslowhorse from "../HomepageGallery/assets/Large-gallery/medium-images/medium-slowhorse.jpg";
import mediumwidows from "../HomepageGallery/assets/Large-gallery/medium-images/medium-widows.jpg";

import smallappletv from "../HomepageGallery/assets/Large-gallery/small-images/small-apple-tv.jpg";
import smallbadmonkey from "../HomepageGallery/assets/Large-gallery/small-images/small-badmonkey.jpg";
import smallcharlie from "../HomepageGallery/assets/Large-gallery/small-images/small-amime.jpg";
import smallmargos from "../HomepageGallery/assets/Large-gallery/small-images/small-margos.jpg";
import smallmls from "../HomepageGallery/assets/Large-gallery/small-images/small-mls.jpg";
import smallslowhorse from "../HomepageGallery/assets/Large-gallery/small-images/small-slowhorse.jpg";
import smallwidows from "../HomepageGallery/assets/Large-gallery/small-images/small-widows.jpg";

import largeanime from "../HomepageGallery/assets/Small-gallery/large-images/large-anime.jpg";
import largearcade from "../HomepageGallery/assets/Small-gallery/large-images/large-arcade.jpg";
import largefitness from "../HomepageGallery/assets/Small-gallery/large-images/large-fitness.jpg";
import largefitness22 from "../HomepageGallery/assets/Small-gallery/large-images/large-fitness22.jpg";
import largemusic from "../HomepageGallery/assets/Small-gallery/large-images/large-music.jpg";
import largemusic22 from "../HomepageGallery/assets/Small-gallery/large-images/large-music22.jpg";
import largemusic33 from "../HomepageGallery/assets/Small-gallery/large-images/large-music33.jpg";
import largenfl from "../HomepageGallery/assets/Small-gallery/large-images/large-nfl.jpg";

import smallanime from "../HomepageGallery/assets/Small-gallery/small-images/small-anime.jpg";
import smallarcade from "../HomepageGallery/assets/Small-gallery/small-images/small-arcade.jpg";
import smallfitness from "../HomepageGallery/assets/Small-gallery/small-images/small-fitness.jpg";
import smallfitness22 from "../HomepageGallery/assets/Small-gallery/small-images/small-fitness22.jpg";
import smallmusic from "../HomepageGallery/assets/Small-gallery/small-images/small-music.jpg";
import smallmusic22 from "../HomepageGallery/assets/Small-gallery/small-images/small-music22.jpg";
import smallmusic33 from "../HomepageGallery/assets/Small-gallery/small-images/small-music33.jpg";
import smallnfl from "../HomepageGallery/assets/Small-gallery/small-images/small-nfl.jpg";

import appletvlogo from "./assets/gallery-icons/apple-tv-logo.png"
import widowslogo from "./assets/gallery-icons/widows-logo.png"

function HomepageGallery(){
  return(
   <div className="homepage-gallery-container">
    <div className="heading-container">
        <h1>Endless entertainment.</h1>
    </div>
    <div className="large-gallery-container">
        <ul className="large-gallery-list">

            <li className="gallery-slide slide-one">
                <div className="slide-content">
                    <section className="slide-images-container">
                        <picture>
                            <source 
                                media="(max-width:768px)"
                                srcSet={smallwidows}
                            />
                            <source 
                            media="(max-width:1068px) and (max-height:733px)"
                            srcSet={mediumwidows}
                            />
                            <img src={largewidows} alt="Widows Bay image" />
                        </picture>
                    </section>
                    <div className="imac-text">
                        <h1><img src={appletvlogo} alt="Apple Tv logo" /></h1>
                        <img src={widowslogo} alt="Widows Bay logo" />
                       
                        <div className="imac-btns">
                            <h2> <span className="imac-colorfull-text">Mystery</span> </h2>
                            <h2>Nominated for 3 Golden</h2>
                            <h2>Globes <sup>&reg;</sup></h2>
                            <a href="#" id="imac-learn-btn">Stream now</a>
                        </div>
                    </div>
                          
                </div>
            </li>
            <li className="gallery-slide"></li>
            <li className="gallery-slide"></li>
            <li className="gallery-slide"></li>
            <li className="gallery-slide"></li>
            <li className="gallery-slide"></li>
            <li className="gallery-slide"></li>

        </ul>
    </div>
   </div>
  )
}
export default HomepageGallery;