import React from "react";
import numbersGradient from "../assets/images/numbers-gradient.png";

import airtel from "../assets/images/clinets/Airtel-Logo.png";
import maicc from "../assets/images/clinets/maicc-logo-black.png";
import urwegoLogo from "../assets/images/clinets/Urwego_full-color.png";
import ungukaLogo from "../assets/images/clinets/ungukabank_logo.png";

import ngaliLogo from "../assets/images/clinets/download-removebg-preview (3).png";
import celebz from "../assets/images/clinets/CELEBZ-removebg-preview.png";
import cur from "../assets/images/clinets/cur-removebg-preview.png";
import fedaLogo from "../assets/images/clinets/FEDA-logo.png";

import akilah from "../assets/images/clinets/akilah-removebg-preview.png";
import locus from "../assets/images/clinets/LD-logo-removebg-preview.png";
import kbLogo from "../assets/images/clinets/KB.png";
import rpeca from "../assets/images/clinets/rpeca-removebg-preview.png";

import mayFair from "../assets/images/clinets/MAYFAIR.png";
import rinex from "../assets/images/clinets/rinex.png";
import ricta from "../assets/images/clinets/ricta.png";
import bankofafrica from "../assets/images/clinets/bankofafrica-removebg-preview.png";
type Props = {};

const Clients = (props: Props) => {
  return (
    <div className="w-full bg-black">
        <div
            className="w-full py-8 block justify-center lg:block"
            style={{
                border: "1px solid",
                borderImageSource:
                  "linear-gradient(98.24deg,#6DDCFF 0%, #7F60F9 100%)",
            }}
            >
                <div className="my-2 w-full h-1/3 flex justify-center"> 
                    <p className="text-xl text-white font-semibold block pb-4">Our Clients</p>
                </div>

                <div className="lg:p-4 lgw-full h-1/3 lg:flex lg:justify-center">               
                    <div className="bg-white lg:w-3/12 mx-5 my-5 w-10/12 lg:justify-center rounded-xl lg:mx-10">
                        <div className="flex justify-center">
                            <img src={airtel} alt="Description of the image" className="h-20"/>
                        </div>
                    </div>

                    <div className="bg-white lg:w-3/12 mx-5 my-5 w-10/12 lg:justify-center rounded-xl lg:mx-10">
                        <div className="flex justify-center pt-2">
                            <img src={maicc} alt="Description of the image" className="w-26 h-16"/>
                        </div>
                    </div>

                    <div className="bg-white lg:w-3/12 mx-5 my-5 w-10/12 lg:justify-center rounded-xl lg:mx-10">
                        <div className="flex justify-center pt-2">
                            <img src={urwegoLogo} alt="Description of the image" className="w-26 h-16"/>
                        </div>
                    </div>

                    <div className="bg-white lg:w-3/12 mx-5 my-5 w-10/12 lg:justify-center rounded-xl lg:mx-10">
                        <div className="flex justify-center py-6">
                            <img src={ungukaLogo} alt="Description of the image" className="h-10"/>
                        </div>
                    </div>
                </div>

                <div className="flex justify-center my-6">
                    <div className="line w-11/12 border-[.5px] border-gray-600"></div>
                </div>

                <div className="lg:p-4 lgw-full h-1/3 lg:flex lg:justify-center">               
                    <div className="bg-white lg:w-3/12 mx-5 my-5 w-10/12 lg:justify-center rounded-xl lg:mx-10">
                        <div className="pl-16">
                            <img src={ngaliLogo} alt="Description of the image" className="h-20"/>
                        </div>
                    </div>

                    <div className="bg-white lg:w-3/12 mx-5 my-5 w-10/12 lg:justify-center rounded-xl lg:mx-10">
                        <div className="flex justify-center">
                            <img src={celebz} alt="Description of the image" className="h-24 w-32"/>
                        </div>
                    </div>

                    <div className="bg-white lg:w-3/12 mx-5 my-5 w-10/12 lg:justify-center rounded-xl lg:mx-10">
                        <div className="flex justify-center pt-2">
                            <img src={cur} alt="Description of the image" className="w-26 h-20"/>
                        </div>
                    </div>

                    <div className="bg-white lg:w-3/12 mx-5 my-5 w-10/12 lg:justify-center rounded-xl lg:mx-10">
                        <div className="flex justify-center pt-1">
                            <img src={fedaLogo} alt="Description of the image" className="h-20"/>
                        </div>
                    </div>
                </div>

                <div className="flex justify-center my-6">
                    <div className="line w-11/12 border-[.5px] border-gray-600"></div>
                </div>              

                <div className="lg:p-4 lgw-full h-1/3 lg:flex lg:justify-center">               
                    <div className="bg-white lg:w-3/12 mx-5 my-5 w-10/12 lg:justify-center rounded-xl lg:mx-10">
                        <div className="flex justify-center pt-3">
                            <img src={akilah} alt="Description of the image" className="h-16"/>
                        </div>
                    </div>

                    <div className="bg-white lg:w-3/12 mx-5 my-5 w-10/12 lg:justify-center rounded-xl lg:mx-10">
                        <div className="flex justify-center pt-1">
                            <img src={locus} alt="Description of the image" className="h-20"/>
                        </div>
                    </div>

                    <div className="bg-white lg:w-3/12 mx-5 my-5 w-10/12 lg:justify-center rounded-xl lg:mx-10">
                        <div className="flex justify-center">
                            <img src={kbLogo} alt="Description of the image" className="h-20"/>
                        </div>
                    </div>

                    <div className="bg-white lg:w-3/12 mx-5 my-5 w-10/12 lg:justify-center rounded-xl lg:mx-10">
                        <div className="flex justify-center py-1">
                            <img src={rpeca} alt="Description of the image" className="h-16"/>
                        </div>
                    </div>
                </div>

                <div className="flex justify-center my-6">
                    <div className="line w-11/12 border-[.5px] border-gray-600"></div>
                </div>

                <div className="lg:p-4 lgw-full h-1/3 lg:flex lg:justify-center">               
                    <div className="bg-white lg:w-3/12 mx-5 my-5 w-10/12 lg:justify-center rounded-xl lg:mx-10">
                        <div className="flex justify-center py-1">
                            <img src={mayFair} alt="Description of the image" className="h-16"/>
                        </div>
                    </div>

                    <div className="bg-white lg:w-3/12 mx-5 my-5 w-10/12 lg:justify-center rounded-xl lg:mx-10">
                        <div className="flex justify-center pt-3">
                            <img src={rinex} alt="Description of the image" className="w-36 h-16"/>
                        </div>
                    </div>

                    <div className="bg-white lg:w-3/12 mx-5 my-5 w-10/12 lg:justify-center rounded-xl lg:mx-10">
                        <div className="flex justify-center py-3">
                            <img src={ricta} alt="Description of the image" className="w-26 h-16"/>
                        </div>
                    </div>

                    <div className="bg-white lg:w-3/12 mx-5 my-5 w-10/12 lg:justify-center rounded-xl lg:mx-10">
                        <div className="flex justify-center pt-4">
                            <img src={bankofafrica} alt="Description of the image" className="w-26 h-16"/>
                        </div>
                    </div>
                </div>
            </div>
    </div>
  );
};

export default Clients;