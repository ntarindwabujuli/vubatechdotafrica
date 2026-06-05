import CsrLayout from "@/components/CsrLayout";

import responsiblityBg from "@/assets/images/Responsibities/technical/IMAGE.png";
import layer1 from "../assets/images/Responsibities/IMAGE-1.png";
import layer2 from "../assets/images/Responsibities/IMAGE-10.png";
import layer3 from "../assets/images/Responsibities/cyber.png";
import whyImage from "../assets/images/Responsibities/technical/IMAGE-1.png";
import image1 from "../assets/images/Responsibities/technical/IMAGE-2.png";
import image2 from "../assets/images/Responsibities/technical/IMAGE-3.png";
import image3 from "../assets/images/Responsibities/technical/IMAGE-4.png";
import image4 from "../assets/images/Responsibities/technical/IMAGE-5.png";
import image5 from "../assets/images/Responsibities/technical/IMAGE-6.png";
import image6 from "../assets/images/Responsibities/technical/IMAGE-7.png";

const SocialResponsiblitiesTechinical = () => {
  const layers = [
    { title: "Donation Equipment", image: layer1, link: "/csrdonations" },
    { title: "Technical Workshop", image: layer2, link: "/csrworkshop" },
    { title: "Rwanda Cyber Security", image: layer3, link: "/csr" },
  ];

  const whyParagraphs = [
    "At Vubatech, we understand the importance of fostering innovation and nurturing the next generation of technology enthusiasts. As part of our commitment to promoting technological literacy and skills development, we are proud to organize and sponsor technical workshops in various communities.",
    "Our technical workshops are designed to provide hands-on learning experiences and expose participants to the latest advancements in technology. These workshops cover a wide range of topics, including coding, robotics, artificial intelligence, cybersecurity, and more. By equipping participants with practical skills and knowledge, we aim to empower them to become active contributors in the digital age. Through our workshops, participants engage with industry experts and experienced professionals who share their expertise and insights — enhancing technical skills while inspiring creativity and critical thinking.",
  ];

  const whereParagraphs = [
    "We believe in the power of collaboration and strive to create an inclusive environment where participants can network and learn from one another. By fostering a sense of community, we aim to build a support network for future innovators, enabling them to connect, share ideas, and collaborate on projects that can drive positive change.",
    "Our technical workshops are open to students, educators, and anyone with a passion for technology. We actively seek partnerships with educational institutions, community organizations, and corporate entities to ensure the workshops reach a wide audience and make a lasting impact.",
  ];

  return (
    <CsrLayout
      heroBg={responsiblityBg}
      layers={layers}
      whyParagraphs={whyParagraphs}
      whyImage={whyImage}
      whereParagraphs={whereParagraphs}
      gallery={[image1, image2, image3, image4, image5, image6]}
    />
  );
};

export default SocialResponsiblitiesTechinical;
