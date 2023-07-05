import "./App.css";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import Expertize from "./pages/Expertize";
import Partners from "./pages/Partners";
import Solutions from "./pages/Solutions";
import ContactUs from "./pages/ContactUs";
import SocialResponsiblities from "./pages/SocialResponsiblities";
import SocialResponsiblitiesDonation from "./pages/SocialResponsiblitiesDonation";
import SocialResponsiblitiesTechinical from "./pages/SocialResponsiblitiesTechinical";

const App = () => {
  return (
    <div className="App">
      <Routes>
        <Route path="/" Component={() => <Home />} />
        <Route path="/projects" Component={() => <Projects />} />
        <Route path="/contactUs" Component={() => <ContactUs />} />
        <Route path="/expertize" Component={() => <Expertize />} />
        <Route path="/partners" Component={() => <Partners />} />
        <Route path="/solutions" Component={() => <Solutions />} />
        <Route path="/csr" Component={() => <SocialResponsiblities />} />
        <Route path="/csrdonations" Component={() => <SocialResponsiblitiesDonation/>} />
        <Route path="/csrworkshop" Component={() => <SocialResponsiblitiesTechinical/>} />
        <Route path="*" Component={() => <h1>---Not Found--</h1>} />
      </Routes>
    </div>
  );
};

export default App;
