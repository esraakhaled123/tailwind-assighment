import {
  Navbar,
  NavbarBrand,
  NavbarCollapse,
  NavbarLink,
  NavbarToggle,
} from "flowbite-react";
import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
const links =[
  {to:'about' ,
     name: "about"
  },
 {to:'portfolio' ,
     name: "portfolio"
  },
  {to:'contact' ,
     name: "contact"
  }
]


export default function Mainnavbar() {
  const [isScrolled, setIsScrolled] = useState(false);
useEffect(() => {
  function changeScroll() {
    if (window.scrollY >= 100) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  }

  window.addEventListener("scroll", changeScroll);

 
  return () => {
    window.removeEventListener("scroll", changeScroll);
  };
}, []);

  return (
    <Navbar  className= {`bg-secondary z-50 fixed w-full top-0 transition-all sm:px-0 px-0 duration-500  uppercase ${!isScrolled && `py-5`} `}>
      <NavbarBrand as={Link} to="/">
        
        <span className="self-center whitespace-nowrap md:text-2xl font-bold text-white px-[20px] py-[10px]">
         start framework
        </span>
      </NavbarBrand>
      <NavbarToggle />
      <NavbarCollapse className="md:*:items-center ">
     {links.map((x, index) => {
  return (
    <NavbarLink
      key={index}
      as={NavLink}
      to={x.to}
      className="text-white font-bold text-lg md:hover:text-gray-100 hover:bg-transparent "
    >
      {x.name}
    </NavbarLink>
  );
})}

       
      </NavbarCollapse>
    </Navbar>
  );
}
