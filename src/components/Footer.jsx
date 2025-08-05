import React from "react";
import { Component } from "react";
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa6";

export default function Footer() {
  const social = [
    { ComponentIcon: FaFacebook },
    { ComponentIcon: FaInstagram },
    { ComponentIcon: FaTwitter },
  ];

  function Mainline(){
     return (
       `text-2xl font-bold mb-3 `
     )
}

  return (
    <>
      <section>
        <div className="text-center gap-y-5 grid md-grid-cols-2 items-center lg:grid-cols-3 bg-secondary p-10 text-white ">
          <div>
            <h2 className={Mainline()}>LOCATION</h2>
            <p>2215 John Daniel Drive</p>
            <p>Clark, MO 65243</p>
          </div>
          <div className="flex flex-col items-center gap-2">
            <h2 className={Mainline()}>AROUND THE WEB</h2>
            <div className=" flex justify-center gap-2 ">
              {social.map((x, index) => {
                const Icon = x.ComponentIcon;
                return (
                  <div
                    key={index}
                    className="w-8 h-8 flex justify-center items-center border-2 border-white rounded-full"
                  >
                    <Icon />
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <h2 className={Mainline()}>ABOUT FREELANCER</h2>
            <p>Freelance is a free to use, licensed Bootstrap theme created by Route</p>
          </div>
        </div>
      </section>
    </>
  );
}
