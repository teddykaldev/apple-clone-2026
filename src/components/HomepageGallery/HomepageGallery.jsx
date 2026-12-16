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
import sticklogo from "./assets/gallery-icons/stick-logo.png"
import badmonkeylogo from "./assets/gallery-icons/bad-monkey.png"
import charlielogo from "./assets/gallery-icons/charlie-logo.png"


function HomepageGallery(){
  return(
   <div className="homepage-gallery-container">
        <div className="heading-container">
            <h1>Endless entertainment.</h1>
        </div>
        <div className="large-gallery-container" >
            <ul className="large-gallery-list">

                <li className="gallery-slide slide-one" id="widows-slide">
                <div className="slide-content">
                    <section className="slide-images-container">
                        <picture>
                            <source 
                                media="(max-width:767px)"
                                srcSet={smallwidows}
                            />
                            <source 
                            media="(min-width:768px) and (max-width:1068px)"
                            srcSet={mediumwidows}
                            />
                            <img src={largewidows} alt="Widows Bay image" />
                        </picture>
                    </section>
                    <div className="gallery-slide-content-container">
                        <div className="gallery-slide-logos">
                            <img src={appletvlogo} alt="Apple Tv logo" />
                            <img src={widowslogo} alt="Widows Bay logo" />
                        </div>
                        <div className="gallery-slide-texts-and-btns">
                            <div className="gallery-slide-text">
                                <h2> <span className="gallery-slide-colorfull-text">Mystery</span> </h2>
                                <h2> <sup id="dot-mark">&nbsp;.&nbsp; </sup>Nominated for 3 Golden</h2>
                                <h2>Globes <sup>&reg;</sup></h2>
                            </div>
                            <div className="gallery-slide-btn">
                                   <a href="#" id="gallery-slide-learn-btn">Stream now</a>
                            </div>
                         
                        </div>
                    </div>
                          
                </div>
                </li>


                <li className="gallery-slide slide-two" id="apple-tv-slide">
                    <div className="slide-content">
                    <section className="slide-images-container">
                        <picture>
                            <source 
                                media="(max-width:767px)"
                                srcSet={smallappletv}
                            />
                            <source 
                            media="(min-width:768px) and (max-width:1068px)"
                            srcSet={mediumappletv}
                            />
                            <img src={largeappletv} alt="Apple tv image" />
                        </picture>
                    </section>
                    <div className="gallery-slide-content-container">
                        <div className="gallery-slide-logos">
                            <img src={appletvlogo} alt="Apple tv logo" />
                            <img src={sticklogo} alt="Apple stick logo" />
                        </div>
                        <div className="gallery-slide-texts-and-btns">
                            <div className="gallery-slide-text">
                                <h2>Comedy</h2>
                                <h2><sup id="dot-mark">&nbsp;.&nbsp; </sup>New season.</h2>
                            </div>
                            <div className="gallery-slide-btn">
                                   <a href="#" id="gallery-slide-learn-btn">Stream now</a>
                            </div>
                         
                        </div>
                    </div>
                          
                </div>
                </li>


                <li className="gallery-slide slide-three" id="bad-monkey-slide">
                    <div className="slide-content">
                    <section className="slide-images-container">
                        <picture>
                            <source 
                                media="(max-width:767px)"
                                srcSet={smallbadmonkey}
                            />
                            <source 
                            media="(min-width:768px) and (max-width:1068px)"
                            srcSet={mediumbadmonkey}
                            />
                            <img src={largebadmonkey} alt="Badmonkey movie image" />
                        </picture>
                    </section>
                    <div className="gallery-slide-content-container">
                        <div className="gallery-slide-logos">
                            <img src={appletvlogo} alt="Apple Tv logo" />
                            <img src={badmonkeylogo} alt="Badmonkey movie logo" />
                        </div>
                        <div className="gallery-slide-texts-and-btns">
                            <div className="gallery-slide-text">
                                <h2>Comedy</h2>
                                <h2><sup id="dot-mark">&nbsp;.&nbsp; </sup>New season.</h2>
                            </div>
                            <div className="gallery-slide-btn">
                                   <a href="#" id="gallery-slide-learn-btn">Stream now</a>
                            </div>
                         
                        </div>
                    </div>
                          
                   </div>

                </li>


                <li className="gallery-slide slide-forth" id="charlie-slide">
                    <div className="slide-content">
                    <section className="slide-images-container">
                        <picture>
                            <source 
                                media="(max-width:767px)"
                                srcSet={smallcharlie}
                            />
                            <source 
                            media="(min-width:768px) and (max-width:1068px)"
                            srcSet={mediumcharlie}
                            />
                            <img src={largecharlie} alt="Charlie anime image" />
                        </picture>
                    </section>
                    <div className="gallery-slide-content-container">
                        <div className="gallery-slide-logos">
                            <img src={appletvlogo} alt="Apple Tv logo" />
                            <img src={charlielogo} alt="charlie anime logo" />
                        </div>
                        <div className="gallery-slide-texts-and-btns">
                            <div className="gallery-slide-text">
                                <h2>Animation</h2>
                                <h2><sup id="dot-mark">&nbsp;.&nbsp; </sup>Happiness is the holidays!</h2>
                            </div>
                            <div className="gallery-slide-btn">
                                   <a href="#" id="gallery-slide-learn-btn">Stream now</a>
                            </div>
                         
                        </div>
                    </div>
                          
                   </div>
                     
                </li>
                <li className="gallery-slide slide-fifth"></li>
                <li className="gallery-slide slide-six"></li>
                <li className="gallery-slide slide-seven"></li>

            </ul>
        </div>
        <div className="small-gallery-container">

        </div>
        <div className="gallery-pagination-container">

        </div>
   </div>
   
  )
}
export default HomepageGallery;