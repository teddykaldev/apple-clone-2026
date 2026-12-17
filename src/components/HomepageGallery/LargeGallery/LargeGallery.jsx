import "./LargeGallery.css";

import largeappletv from "../assets/Large-gallery/large-images/large-apple-tv.jpg";
import largebadmonkey from "../assets/Large-gallery/large-images/large-badmonkey.jpg";
import largecharlie from "../assets/Large-gallery/large-images/large-charlie.jpg";
import largemargos from "../assets/Large-gallery/large-images/large-margos.jpg";
import largemls from "../assets/Large-gallery/large-images/large-mls.jpg";
import largeslowhorse from "../assets/Large-gallery/large-images/large-slowhorse.jpg";
import largewidows from "../assets/Large-gallery/large-images/large-widows.jpg";

import mediumappletv from "../assets/Large-gallery/medium-images/medium-apple-tv.jpg";
import mediumbadmonkey from "../assets/Large-gallery/medium-images/medium-badmonkey.jpg";
import mediumcharlie from "../assets/Large-gallery/medium-images/medium-charlie.jpg";
import mediummargos from "../assets/Large-gallery/medium-images/medium-margos.jpg";
import meduimmls from "../assets/Large-gallery/medium-images/medium-mls.jpg";
import mediumslowhorse from "../assets/Large-gallery/medium-images/medium-slowhorse.jpg";
import mediumwidows from "../assets/Large-gallery/medium-images/medium-widows.jpg";

import smallappletv from "../assets/Large-gallery/small-images/small-apple-tv.jpg";
import smallbadmonkey from "../assets/Large-gallery/small-images/small-badmonkey.jpg";
import smallcharlie from "../assets/Large-gallery/small-images/small-amime.jpg";
import smallmargos from "../assets/Large-gallery/small-images/small-margos.jpg";
import smallmls from "../assets/Large-gallery/small-images/small-mls.jpg";
import smallslowhorse from "../assets/Large-gallery/small-images/small-slowhorse.jpg";
import smallwidows from "../assets/Large-gallery/small-images/small-widows.jpg";

import appletvlogo from "../assets/gallery-icons/apple-tv-logo.png"
import widowslogo from "../assets/gallery-icons/widows-logo.png"
import sticklogo from "../assets/gallery-icons/stick-logo.png"
import badmonkeylogo from "../assets/gallery-icons/bad-monkey.png"
import charlielogo from "../assets/gallery-icons/charlie-logo.png"
import margoslogo from "../assets/gallery-icons/margos-logo.png"
import mlslogo from "../assets/gallery-icons/mls-logo.png"
import slowhorselogo from "../assets/gallery-icons/slowhorse-logo.png"

function LargeGallery() {
    return(
        <>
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
                                        <h2 id="animation"> <span className="gallery-slide-colorfull-text">Mystery</span> </h2>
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
                                        <h2 id="animation">Comedy</h2>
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
                                        <h2 id="animation">Comedy</h2>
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
                                        <h2 id="animation">Animation</h2>
                                        <h2><sup id="dot-mark">&nbsp;.&nbsp; </sup>Happiness is the holidays!</h2>
                                    </div>
                                    <div className="gallery-slide-btn">
                                           <a href="#" id="gallery-slide-learn-btn">Stream now</a>
                                    </div>
                                 
                                </div>
                            </div>
                                  
                           </div>
                             
                        </li>
                        <li className="gallery-slide slide-fifth" id="margos-slide">
                            <div className="slide-content">
                            <section className="slide-images-container">
                                <picture>
                                    <source 
                                        media="(max-width:767px)"
                                        srcSet={smallmargos}
                                    />
                                    <source 
                                    media="(min-width:768px) and (max-width:1068px)"
                                    srcSet={mediummargos}
                                    />
                                    <img src={largemargos} alt="Margo's Drama images" />
                                </picture>
                            </section>
                            <div className="gallery-slide-content-container">
                                <div className="gallery-slide-logos">
                                    <img src={appletvlogo} alt="Apple Tv logo" />
                                    <img src={margoslogo} alt="Margo's Drama logo" />
                                </div>
                                <div className="gallery-slide-texts-and-btns">
                                    <div className="gallery-slide-text">
                                        <h2 id="animation"> <span className="gallery-slide-colorfull-text">Comedy</span> </h2>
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
                        <li className="gallery-slide slide-six" id="mls-slide">
                            <div className="slide-content">
                            <section className="slide-images-container">
                                <picture>
                                    <source 
                                        media="(max-width:767px)"
                                        srcSet={smallmls}
                                    />
                                    <source 
                                    media="(min-width:768px) and (max-width:1068px)"
                                    srcSet={meduimmls}
                                    />
                                    <img src={largemls} alt="MLS image" />
                                </picture>
                            </section>
                            <div className="gallery-slide-content-container">
                                <div className="gallery-slide-logos">
                                    <img src={mlslogo} alt="MLS logo" />
                                </div>
                                <div className="gallery-slide-texts-and-btns">
                                    <div className="gallery-slide-text" id="mls-slide-text">
                                        <h2 >Watch every club,every match,</h2>
                                        <h2>live-all season long.</h2>
                                    </div>
                                    <div className="gallery-slide-btn">
                                           <a href="#" id="gallery-slide-learn-btn">MLS on Apple Tv</a>
                                    </div>
                                 
                                </div>
                            </div>
                                  
                           </div>
        
                        </li>
                        <li className="gallery-slide slide-seven" id="slowhorse-slide">
                            <div className="slide-content">
                            <section className="slide-images-container">
                                <picture>
                                    <source 
                                        media="(max-width:767px)"
                                        srcSet={smallslowhorse}
                                    />
                                    <source 
                                    media="(min-width:768px) and (max-width:1068px)"
                                    srcSet={mediumslowhorse}
                                    />
                                    <img src={largeslowhorse} alt="MLS image" />
                                </picture>
                            </section>
                            <div className="gallery-slide-content-container">
                                <div className="gallery-slide-logos">
                                    <img src={appletvlogo} alt="Apple Tv logo" />
                                    <img src={slowhorselogo} alt="Slowhorse Drama logo" />
                                </div>
                                <div className="gallery-slide-texts-and-btns">
                                    <div className="gallery-slide-text">
                                        <h2 id="animation"> <span className="gallery-slide-colorfull-text">Thriller</span> </h2>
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
        
            </ul>
        
        </div>
        
        </>

    )

};
export default LargeGallery;