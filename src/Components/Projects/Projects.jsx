import React from "react";
import projectsCSS from "./Projects.module.css";

const Projects = () => {
  const projects = [
    {
      title: "ForgeX",
      status: "COMPLETED",
      description:
        "Collaborative platform built during my college project, focusing on frontend development and seamless user experience.",
      tags: ["React", "Frontend", "Team Project"],
      link: "https://forgexdev.me",
    },
    {
      title: "iSmart Garden",
      status: "COMPLETED",
      description:
        "IoT-based smart garden system built using Arduino and sensors, enabling automatic plant monitoring and control.",
      tags: ["Arduino", "IoT", "Tinkercad"],
      link: "https://www.tinkercad.com/things/hOsiEEKxTF7-ismart-garden",
    },
    {
      title: "MedHub",
      status: "COMPLETED",
      description:
        "Simple medicine hub web app designed for easy tracking of medicine availability and health reminders.",
      tags: ["JavaScript", "GitHub", "Web App"],
      link: "https://github.com/kiranbasnet-bit/supersimple-medhub",
    },
  ];

  return (
    <section id="projects">
      <div className={projectsCSS.projectsWrapper}>
      <h2 className={projectsCSS.heading}>Projects</h2>
      <div className={projectsCSS.projectsGrid}>
        {projects.map((project, index) => (
          <div key={index} className={projectsCSS.card}>
            <div className={projectsCSS.cardHeader}>
              <h3>{project.title}</h3>
              <span className={projectsCSS.status}>{project.status}</span>
            </div>
            <p className={projectsCSS.description}>{project.description}</p>
            <div className={projectsCSS.tags}>
              {project.tags.map((tag, i) => (
                <span key={i} className={projectsCSS.tag}>
                  {tag}
                </span>
              ))}
            </div>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className={projectsCSS.projectBtn}
            >
              View Project ↗
            </a>
          </div>
        ))}
      </div>
    </div>
    </section>
  );
};

export default Projects;
