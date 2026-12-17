import "./HomepageGallery.css";
import LargeGallery from "./LargeGallery/LargeGallery";
import SmallGallery from "./SmallGallery/SmallGallery";
import GalleryPagination from "./GalleryPagination/GalleryPagination";


function HomepageGallery(){
  return(
   <div className="homepage-gallery-container">
        <div className="heading-container">
            <h1>Endless entertainment.</h1>
        </div>
        
        <LargeGallery/>
        <SmallGallery/>
        <GalleryPagination/>
   </div>
   
  )
}
export default HomepageGallery;