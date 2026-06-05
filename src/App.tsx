import "./App.css";
import { Route, Routes } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import Expertize from "./pages/Expertize";
import Partners from "./pages/Partners";
import Solutions from "./pages/Solutions";
import ContactUs from "./pages/ContactUs";
import Domains from "./pages/Domains";
import SocialResponsiblities from "./pages/SocialResponsiblities";
import SocialResponsiblitiesDonation from "./pages/SocialResponsiblitiesDonation";
import SocialResponsiblitiesTechinical from "./pages/SocialResponsiblitiesTechinical";

const NotFound = () => (
  <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-ink px-6 text-center">
    <h1 className="text-7xl font-extrabold text-gradient">404</h1>
    <p className="text-lg text-slate-400">The page you're looking for doesn't exist.</p>
    <a href="/" className="btn-primary mt-2">Back home</a>
  </div>
);

const App = () => {
  return (
    <div className="App">
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contactUs" element={<ContactUs />} />
        <Route path="/expertize" element={<Expertize />} />
        <Route path="/partners" element={<Partners />} />
        <Route path="/solutions" element={<Solutions />} />
        <Route path="/domains" element={<Domains />} />
        <Route path="/csr" element={<SocialResponsiblities />} />
        <Route path="/csrdonations" element={<SocialResponsiblitiesDonation />} />
        <Route path="/csrworkshop" element={<SocialResponsiblitiesTechinical />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
};

export default App;
