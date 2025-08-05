import React from "react";
import Header from "../components/header/Header";


export default function About() {
  return (
    <>
      <section className="bg-main h-screen text-white uppercase flex justify-center container mx-auto   items-center">
        <div>
          <div className=" text-center ">
         
          <Header title={'about component'} bg={'bg-white'}/>
        </div>
        <div className="grid md:grid-cols-2 gap-5 mt-5 ">
          <div>
            <p className="text-pretty">
              Freelancer is a free bootstrap theme created by Route. The
              download includes the complete source files including HTML, CSS,
              and JavaScript as well as optional SASS stylesheets for easy
              customization.
            </p>
          </div>
          <div>
            <p className="text-pretty">
              Freelancer is a free bootstrap theme created by Route. The
              download includes the complete source files including HTML, CSS,
              and JavaScript as well as optional SASS stylesheets for easy
              customization.
            </p>
          </div>
        </div>
        </div>
      </section>
    </>
  );
}