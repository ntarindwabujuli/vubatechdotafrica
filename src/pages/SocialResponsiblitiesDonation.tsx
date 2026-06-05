import CsrLayout from "@/components/CsrLayout";

import responsiblityBg from "@/assets/images/Responsibities/donation/bg.png";
import layer1 from "../assets/images/Responsibities/IMAGE-11.png";
import layer2 from "../assets/images/Responsibities/IMAGE-2.png";
import layer3 from "../assets/images/Responsibities/cyber.png";
import whyImage from "../assets/images/Responsibities/donation/IMAGE-4.png";
import image1 from "../assets/images/Responsibities/donation/IMAGE.png";
import image2 from "../assets/images/Responsibities/donation/IMAGE-1.png";
import image3 from "../assets/images/Responsibities/donation/IMAGE-2.png";
import image4 from "../assets/images/Responsibities/donation/IMAGE-3.png";
import image5 from "../assets/images/Responsibities/donation/IMAGE-4.png";
import image6 from "../assets/images/Responsibities/donation/IMAGE-5.png";

const SocialResponsiblitiesDonation = () => {
  const layers = [
    { title: "Donation Equipment", image: layer1, link: "/csrdonations" },
    { title: "Technical Workshop", image: layer2, link: "/csrworkshop" },
    { title: "Rwanda Cyber Security", image: layer3, link: "/csr" },
  ];

  const whyParagraphs = [
    "Laptops Donation by Vubatech to Nungamuwa Damsen Central College. At Vubatech, we believe in empowering individuals and communities through the power of technology. As part of our ongoing commitment to corporate social responsibility, we are delighted to announce our recent initiative to donate laptops to Nungamuwa Damsen Central College. Education is the key to unlocking opportunities and shaping a brighter future. However, access to technology and digital resources remains a challenge for many students, especially in underserved communities. Recognizing this need, Vubatech has partnered with Nungamuwa Damsen Central College to bridge the digital divide and provide students with the tools they need to thrive in the digital age.",
    "Through our laptop donation program, we aim to equip students at Nungamuwa Damsen Central College with the necessary tools to enhance their learning experiences. These laptops will enable students to access online educational resources, conduct research, develop digital skills, and explore new horizons. By providing these essential devices, we hope to empower students and foster a passion for learning in a technology-driven world.",
  ];

  const whereParagraphs = [
    "We would like to extend our gratitude to the administration and staff of Nungamuwa Damsen Central College for their collaboration and support throughout this initiative. Their commitment to education and the welfare of their students aligns perfectly with our mission to make a positive impact on society. We also want to express our sincere appreciation to our valued customers and partners whose continued support enables us to carry out such meaningful initiatives.",
    "At Vubatech, we firmly believe in the transformative power of education and technology. We are committed to supporting educational institutions and empowering students to realize their full potential. Through initiatives like the laptop donation to Nungamuwa Damsen Central College, we aim to create a more inclusive and equitable society where every individual has an equal opportunity to succeed. Together, we can make a lasting impact and shape a brighter future for generations to come.",
  ];

  return (
    <CsrLayout
      heroBg={responsiblityBg}
      layers={layers}
      whyHeading="Donation"
      whyParagraphs={whyParagraphs}
      whyImage={whyImage}
      whereParagraphs={whereParagraphs}
      gallery={[image1, image2, image3, image4, image5, image6]}
    />
  );
};

export default SocialResponsiblitiesDonation;
