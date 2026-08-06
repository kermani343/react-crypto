import FooterComponent from "./components/ui/footer.component";
import NavbarComponent from "./components/ui/navbar.component";
import { Routes , Route } from "react-router-dom";
import Homepage from "./pages/Home.page";
import FAQPage from "./pages/FAQ.page";
import Aboutus from "./pages/Aboutus";
import Contactus from "./pages/Contactus";



function App() {
return (
  <div>
 {/*navbar*/} 
   <NavbarComponent />
  {/*wrapper*/}
<Routes>
  < Route path="/"  element={<Homepage />} />
  < Route path="/FAQ"  element={<FAQPage />} />
  < Route path="/Aboutus"  element={<Aboutus />} />
  < Route path="/Contactus"  element={<Contactus />} />
</Routes>
  {/*footer*/}
<FooterComponent/>
  
  </div>
);

}
export default App;