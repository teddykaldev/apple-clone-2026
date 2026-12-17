import './App.css'
import Navbar from './components/Navbar'
import Mackbookpro from './components/Mackbookpro'
import Mackbook from './components/Mackbook'
import IphoneDou from './components/IphoneDou'
import ImacandIphon18Container from './components/ImacandIphon18Container'
import IpadandWatchContainer from './components/IpadandWatchContainer'
import UpgradeandCardContainer from './components/UpgradeandCardContainer'
import HomepageGallery from './components/HomepageGallery/HomepageGallery'
import LargeGallery from './components/HomepageGallery/LargeGallery/LargeGallery'

function App() {
  
 return (
    <>
   <Navbar/>
   <Mackbookpro/>
   <Mackbook/>
   <IphoneDou/>
   <ImacandIphon18Container/>
   <IpadandWatchContainer/>
   <UpgradeandCardContainer/>
   <HomepageGallery/>
   {/* <LargeGallery/> */}
    </>
  )
}

export default App
