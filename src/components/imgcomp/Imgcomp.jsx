import React from "react";
import { useState } from 'react';
import { FaPlus } from "react-icons/fa";
import Imgmodal from "../imgmodal/Imgmodal";

export default function Imgcomp({ img }) {
       const [isopen, setIsopen] = useState(false)
           function changeOpen(){
           setIsopen(!isopen)
           }
  return (
    <>
      <div onClick={changeOpen} className="w-full relative group">
        <img src={img} alt="" className="rounded-xl" />
        <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 cursor-pointer  rounded-xl absolute bg-main/80 text-4xl text-white inset-0 flex items-center justify-center">
          <FaPlus />
        </div>
      </div>
      {isopen&& <Imgmodal img={img} setIsopen={setIsopen}/>}
    </>
  );
}
