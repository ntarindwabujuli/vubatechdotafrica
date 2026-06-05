import CsrLayout from "@/components/CsrLayout";

import responsiblityBg from "@/assets/images/Responsibities/IMAGE.png";
import layer1 from "../assets/images/Responsibities/IMAGE-1.png";
import layer2 from "../assets/images/Responsibities/IMAGE-2.png";
import layer3 from "../assets/images/Responsibities/IMAGE-12.png";
import whyImage from "../assets/images/Responsibities/IMAGE-3.png";
import image1 from "../assets/images/Responsibities/IMAGE-4.png";
import image2 from "../assets/images/Responsibities/IMAGE-5.png";
import image3 from "../assets/images/Responsibities/IMAGE-6.png";
import image4 from "../assets/images/Responsibities/IMAGE-7.png";
import image5 from "../assets/images/Responsibities/IMAGE-8.png";
import image6 from "../assets/images/Responsibities/IMAGE-9.png";

const SocialResponsiblities = () => {
  const layers = [
    { title: "Donation Equipment", image: layer1, link: "/csrdonations" },
    { title: "Technical Workshop", image: layer2, link: "/csrworkshop" },
    { title: "Rwanda Cyber Security", image: layer3, link: "/csr" },
  ];

  const whyParagraphs = [
    "With technology becoming increasingly pervasive, it is disconcerting that only a minority of individuals possess the knowledge to protect themselves against cyber-attacks. Research conducted in 2022 reveals that a staggering 90% of businesses operating in Africa lack adequate protection against such threats.",
    "As a result, South African companies suffer losses of $570 million annually, Nigerian companies lose $500 million, and Kenyan companies lose $36 million due to inadequate cyber security measures. During a recent training session held on June 8, 2023, for IT staff working in banks and financial institutions in collaboration with Vuba Technologies, Srimal Shamida, the Managing Director of Vuba Tech in Rwanda, emphasized the critical importance of protecting sensitive banking information.",
  ];

  const whereParagraphs = [
    'Shamida asserts that by training their employees, banks can effectively mitigate cyber risks and fortify their security measures. "We have observed that some IT managers are unfamiliar with the latest techniques for preventing cyber-attacks or lack awareness of how they manifest. Our aim is to alleviate these concerns for our clients, enabling them to operate confidently and adopt secure technology practices," stated Shamida. He further explained, "There are individuals with academic degrees but limited technological skills. Therefore, we are equipping them with practical skills to enhance their expertise in this field." Cyber security expert Abel Lawrence emphasized the need for continuous education to ensure a comprehensive understanding of the latest technologies.',
    '"Hackers frequently target large corporations that house vital information. Therefore, these institutions must implement advanced protective measures," emphasized Lawrence. The specialized security system utilized in this training program is known as Palo Alto, which participants believe will significantly enhance the operational efficiency of their respective companies. Research indicates that 60% of small businesses are forced to shut down within six months after experiencing a cyber-attack. The biannual training sessions offered by Vuba Technologies empower employees of partnering companies to adapt to the latest technological advancements, enabling them to effectively counter cyber threats.',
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

export default SocialResponsiblities;
