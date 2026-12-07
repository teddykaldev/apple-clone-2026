import "./Ipad.css";
import smallIpad from "../assets/images/home/small-images/small-ipad.jpg";
import mediumIpad from "../assets/images/home/medium-images/medium-ipad.jpg";
import largeIpad from "../assets/images/home/large-images/large-ipad.jpg";


function Ipad(){
    return(
        <div className="ipad-container">
            <section className="ipad-images-container">
                <picture>
                    <source 
                       media="(max-width:959px)"
                       srcSet={smallIpad}
                    />
                    <source 
                       media="(max-width:1068px) and (max-height:733px)"
                       srcSet={mediumIpad}
                    />
                    <img src={largeIpad} alt="Ipad" />
                </picture>
            </section>
            <div className="ipad-text">
                <h1>iPad <span className="ipad-colorfull-text">mini</span></h1>
                <h2>More than a littel awesome.</h2>
                <div className="ipad-btns">
                    <a href="#" id="ipad-learn-btns">Learn more</a>
                    <a href="#" id="ipad-buy-btn">Buy</a>
                </div>
            </div>
        </div>
    )

}
export default Ipad;