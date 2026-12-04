import "./Iphone18.css";
import smalliphone18 from "../assets/images/home/small-images/small-iphone18.jpg";
import mediumiphone18 from "../assets/images/home/medium-images/medium-iphone18.jpg";
import largeiphone18 from "../assets/images/home/large-images/large-iphone18.jpg";


function Iphone18(){
    return(
        <div className="iphone18-container">
            <section className="iphone18-images-container">
                <picture>
                    <source 
                       media="(max-width:959px)"
                       srcSet={smalliphone18}
                    />
                    <source 
                       media="(max-width:1068px) and (max-height:733px)"
                       srcSet={mediumiphone18}
                    />
                    <img src={largeiphone18} alt="Iphone18" />
                </picture>
            </section>
            <div className="iphone18-text">
                <h1>IPhone 18 Pro</h1>
                <h2>Pro further.</h2>
                <div className="iphone18-btns">
                    <a href="#" id="iphone18-learn-btn">Learn more</a>
                    <a href="#" id="iphone18-buy-btn">Buy</a>
                </div>
            </div>
        </div>
    )

}
export default Iphone18;