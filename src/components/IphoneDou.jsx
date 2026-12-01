import { useState } from "react";
import "./IphoneDou.css";
import iphonedouvideo from "../assets/videos/iphonedou.mp4"
import smalliphonedou from "../assets/images/home/small-images/small-ihonedou.jpg";
import mediumiphonedou from "../assets/images/home/medium-images/medium-iphonedou.jpg";
import largeiphonedou from "../assets/images/home/large-images/large-iphonedou.jpg";

function IphoneDou (){
 const [videoFinished,setVideoFinshed]=useState(false);

    return(
        <>
       <section className="iphonedou-container">
        {!videoFinished && (
            <video
            className="iphonedou-video"
            autoPlay
            muted
            playsInline
            onEnded={()=>{
                setVideoFinshed(true)
            }}
            >
               <source src={iphonedouvideo} type="video/mp4" />
            </video>
        )}

        {videoFinished && (
            <picture className="iphonedou-images">
                <source 
                    media="(max-width:767px)"
                    srcSet={smalliphonedou}
                />
                <source 
                    media="(max-width:1068px) and (max-height:733px)"
                    srcSet={mediumiphonedou}
                />
                <img src={largeiphonedou} alt="IphoneDou" />
            </picture>
        )}

       </section>
        </>
    )

}
export default IphoneDou;