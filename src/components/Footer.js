import { FaHome, FaPhone ,FaMailBulk, FaFacebook, FaLinkedin, FaInstagram, FaGithub } from "react-icons/fa"
import "./FooterStyle.css"

import React from 'react'

export default function Footer() {
  const handleClick =()=>{
    window.location.href="https://www.linkedin.com/in/suresh-v-340447244/"
  }
  const handleClick1=()=>{
    window.location.href = "https://www.instagram.com/suresh_v24/"
  }
  const handleClick2=()=>{
    window.location.href="https://github.com/Sureshv24"
  }
  return (
    <div className="footer">
      <div className="footer-container">
        <div className="left">
            <div className="location">
                <FaHome size={25} style={{color:"white",marginRight:"2rem"}}/>
                <p>187 Mullipet Road,Arni</p>
                
            </div>
            <div className="phone">
                <h4><FaPhone size={20} style={{color:"white",marginRight:"2rem"}}/>+91 6380212219</h4>
            </div>
            <div className="email">
            <h4><FaMailBulk size={20} style={{color:"white",marginRight:"2rem"}}/>sureshsuresh24062004@gmail.com</h4>
            </div>
        </div>
        <div className="right">
          <h4>About me</h4>
          <p>This is Suresh Software developer .<br/>
            I’m passionate about collaborating on fresh ideas and solving design challenges. </p>
            <div className="social">
        <FaLinkedin onClick={handleClick}size={30} style={{color:"white",marginRight:"1rem"}}/>
        <FaInstagram onClick={handleClick1}size={30} style={{color:"white",marginRight:"1rem"}}/>
        <FaGithub  onClick={handleClick2}size={30} style={{color:"white",marginRight:"1rem"}}/>
        </div>
        </div>
      </div>
    </div>
  )
}
