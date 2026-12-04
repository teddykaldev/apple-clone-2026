import "./Imac.css";
import smallimac from "../assets/images/home/small-images/small-imac.jpg";
import mediumimac from "../assets/images/home/medium-images/medium-imac.jpg";
import largeimac from "../assets/images/home/large-images/large-imac.jpg";


function Imac(){
    return(
        <div className="imac-container">
            <section className="imac-images-container">
                <picture>
                    <source 
                       media="(max-width:959px)"
                       srcSet={smallimac}
                    />
                    <source 
                       media="(max-width:1068px) and (max-height:733px)"
                       srcSet={mediumimac}
                    />
                    <img src={largeimac} alt="Imac" />
                </picture>
            </section>
            <div className="imac-text">
                <h1>iMac</h1>
                <h2> A<span className="imac-colorfull-text">IIIIII</span> that. </h2>
                <h2>And a brand-new chip.</h2>
                <div className="imac-btns">
                    <a href="#" id="imac-learn-btn">Learn more</a>
                    <a href="#" id="imac-buy-btn">Buy</a>
                </div>
            </div>
        </div>
    )

}
export default Imac;