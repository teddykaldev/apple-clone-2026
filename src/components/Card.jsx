import "./Card.css";
import smallCard from "../assets/images/home/small-images/small-card.jpg";
import mediumCard from "../assets/images/home/medium-images/medium-card.jpg";
import largeCard from "../assets/images/home/large-images/large-card.jpg";

import smallCardicon from "../assets/images/icons/small-icons/small-card-icon.png";
import mediumCardicon from "../assets/images/icons/medium-icons/medium-card-icon.png";
import largeCardicon from "../assets/images/icons/large-icons/large-card-icon.png";


function Card(){
    return(
        <div className="card-container">

            
            <section className="card-images-container">
                <picture>
                    <source 
                       media="(max-width:959px)"
                       srcSet={smallCard}
                    />
                    <source 
                       media="(max-width:1068px) and (max-height:733px)"
                       srcSet={mediumCard}
                    />
                    <img src={largeCard} alt="Card" />
                </picture>
            </section>
            <div className="card-text-and-icon-container">
                <div className="card-icon-container">
                    <picture>
                        <source
                            media="(max-width:959px)"
                            srcSet={smallCardicon}
                        />
                        <source 
                            media="(max-width:1068px) and (max-height:733px)"
                            srcSet={mediumCardicon}
                        />
                        <img src={largeCardicon} alt="Card Series Icon" />
                    </picture>
                </div>
                <div className="card-text">
                    <h2>Get up to 3% Daily Cash back</h2> 
                    <h2>with every purchase.</h2>
                    <div className="card-btns">
                        <a href="#" id="Card-learn-btn">Learn more</a>
                        <a href="#" id="Card-apply-btn">Apply now</a>
                    </div>  
                </div>
            </div>
        </div>
    )

}
export default Card;