import { useState } from "react";
import "./Navbar.css";

import { HiMiniBars3 } from "react-icons/hi2";
import { HiBars3BottomRight } from "react-icons/hi2";
import { IoClose } from "react-icons/io5";
import { Link } from "react-router-dom";


export default function Navbar() {
  let [bars, setBars] = useState(false);
  return (
    <div className="Navbar">
      <div className="logo">
        <h1>KOPPEE</h1>
      </div>
      <nav>
        <span className="bars" onClick={() => setBars(!bars)}>
          {bars ?<HiBars3BottomRight /> :<HiMiniBars3 />  }
        </span>
        <ul className={bars ? "active" : ""}>
            <span onClick={() => setBars(!bars)} className="closeIcon"><IoClose/></span>
          <Link to='/'><li onClick={()=>setBars(false)}>Home</li></Link>
          <Link to='/about'><li onClick={()=>setBars(false)}>About</li></Link>
          <Link to='/service'><li onClick={()=>setBars(false)}>Service</li></Link>
          <Link to='/menu'><li onClick={()=>setBars(false)}>Menu</li></Link>
          <Link to='/contact'><li onClick={()=>setBars(false)}>Contact</li></Link>
        </ul>
      </nav>
    </div>
  );
}
