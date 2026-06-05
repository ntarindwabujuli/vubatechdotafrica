import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import Welcome from "../components/Welcome";
import AboutUs from "../components/AboutUs";
import DeliveredProjects from "@/components/DeliveredProjects";
import NumbersStory from "@/components/NumbersStory";
import GetInTouch from "@/components/GetInTouch";
import Partners from "@/components/Partners";
import LearnMore from "@/components/LearnMore";
import Clients from "@/components/Clients";
import ScrollProgress from "@/components/ScrollProgress";

const Home = () => {
  return (
    <div className="homePage">
      <ScrollProgress />
      <NavBar />
      <Welcome />
      <AboutUs />
      <DeliveredProjects />
      <NumbersStory />
      <GetInTouch />
      <Partners />
      <LearnMore />
      <Clients />
      <Footer />
    </div>
  );
};

export default Home;
