import React from "react";
import src1 from "../assets/seashore.png";
import src2 from "../assets/solar.png";
import src3 from "../assets/E-learning.png";
import "./Projectpage.css";

export default function ProjectPage() {
  // ✅ Array of projects for easy scalability
  const projects = [
    {
      title: "Restaurant Website",
      image: src1,
      link: "https://github.com/Sureshv24/Project_X",
    
    },
    {
      title: "Solar Energy prdiction",
      image: src2,
      link: "https://github.com/Sureshv24/Solar-Energy-prediction",
     
    },
    {
      title: "E-Learning Platform",
      image: src3,
      link: "https://github.com/Sureshv24/E-Learning_NM?tab=readme-ov-file",
     
    },
    
  ];

  return (
    <div className="project-page">
      <h1 className="title">My Projects</h1>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <img
              src={project.image}
              alt={project.title}
              className="project-img"
            />
            <h2>{project.title}</h2>
            <div className="buttons">
              <a href={project.link} target="_blank" rel="noopener noreferrer">
                <button className="btn github-btn">GitHub</button>
              </a>
           </div>
          </div>
        ))}
      </div>
    </div>
  );
}
