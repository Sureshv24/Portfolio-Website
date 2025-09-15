import "./HeroImageStyle.css"
import IntroImg from "../assets/intro-bg.jpg"
import React from 'react'
import { Link } from "react-router-dom"

export default function HeroImg() {
  const handleClick=()=>{
    window.location.href="https://github.com/Sureshv24?tab=repositories"
  }
  return (
    <div className="hero">
       <div className="mask">
        <img className="intro-img" src = {IntroImg} alt = "IntroImg"/>
       </div>
       <div className="content">
        <p>HI , I'M SURESH.</p>
        <h1>SOFTWARE DEVELOPER</h1>
        <div>
            <Link  onClick={handleClick} to = "/project" className="btn">Projects</Link>
            <Link   to = "https://drive.google.com/file/d/1hhKXIHOqcUt65Ou0EbCaDL5nXGW6Ensv/view?usp=drive_link" className="btn">Resume</Link>
        </div>
       </div>
    </div>
  )
}
