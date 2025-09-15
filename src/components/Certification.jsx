import React from 'react'
import virtual from "../assets/virtual.jpeg"
import queens from "../assets/queens.jpeg"
import guvi from "../assets/guvi .png"
import mongo from "../assets/mongo.png"
import js from "../assets/js.png"
import Reactjs from "../assets/Reactjs.png"
import "./HeroStyle.css";


export default function Certification() {
  return (
    <div className='work-container'>
      <h1 className='heading-c'>Certificates</h1>
      <div className='C-container'>
        <div className='C4-card'>
          <img src = {virtual}alt='image'/>
        <div className='c-details'>
          <p>Virtual Tech Services</p>
        </div>
        </div>
        <div className='C5-card'>
          <img src = {queens}alt='image'/>
        <div className='c-details'>
          <p>8 Queens Software technology Pvt Ltd</p>
        </div>
        </div>
        <div className='C-card'>
          <img src = {guvi}alt='image'/>
        <div className='c-details'>
          <p>GUVI</p>
        </div>
        </div>
        <div className='C2-card'>
        <img src = {mongo}alt='image'/>
        <div className='c-details'>
          <p>MONGODB</p>
        </div>
        </div>
        <div className='C3-card'>
          <img src = {js} alt='image'/>
          <div className='c-details'>
            <p>JAVASCRIPT</p>
          </div>
        </div>
        <div className='C6-card'>
          <img src = {Reactjs} alt='image'/>
          <div className='c-details'>
            <p>REACTJS</p>
          </div>
        </div>
      </div>
      
    </div>
  )
}
