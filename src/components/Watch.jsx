import "./Watch.css";
import smallWatch from "../assets/images/home/small-images/small-watch.jpg";
import mediumWatch from "../assets/images/home/medium-images/medium-watch.jpg";
import largeWatch from "../assets/images/home/large-images/large-watch.jpg";

import smallwatchicon from "../assets/images/icons/small-icons/small-watch-icon.png";
import mediumwatchicon from "../assets/images/icons/medium-icons/medium-watch-icon.png";
import largewatchicon from "../assets/images/icons/large-icons/large-watch-icon.png";


function Watch(){
    return(
        <div className="watch-container">

            
            <section className="watch-images-container">
                <picture>
                    <source 
                       media="(max-width:959px)"
                       srcSet={smallWatch}
                    />
                    <source 
                       media="(max-width:1068px) and (max-height:733px)"
                       srcSet={mediumWatch}
                    />
                    <img src={largeWatch} alt="Watch" />
                </picture>
            </section>
            <div className="watch-text-and-icon-container">
                <div className="watch-icon-container">
                    <picture>
                        <source
                            media="(max-width:959px)"
                            srcSet={smallwatchicon}
                        />
                        <source 
                            media="(max-width:1068px) and (max-height:733px)"
                            srcSet={mediumwatchicon}
                        />
                        <img src={largewatchicon} alt="Watch Series Icon" />
                    </picture>
                </div>
                <div className="watch-text">
                    <h2>The most accurate heart rate</h2> 
                    <h2>sensing in a wearable.<sup>1</sup></h2>
                    <div className="watch-btns">
                        <a href="#" id="watch-learn-btn">Learn more</a>
                        <a href="#" id="watch-buy-btn">Buy</a>
                    </div>  
                </div>
            </div>
        </div>
    )

}
export default Watch;