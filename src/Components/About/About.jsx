import React from 'react'
import aboutCSS from './../About/About.module.css'

import aboutImg from './../../assets/about-bg.png'

function About() {
  return (
   <section id="about">
    <div className={`${aboutCSS.AboutWrapper} section`}>
        <div className={aboutCSS.aboutContainer}>
            <h2>
                About Me
            </h2>

            <p>I am Kiran React Javascript Web Developer</p>

            <div className={aboutCSS.skills}>
                <h3>My Skills</h3>

                <p> As a Student here are my current skills </p>

                <div className={aboutCSS.skillwrapper}>
                    <div className={aboutCSS.skill}>
                        <h3>React JS</h3>
                        <div className={aboutCSS.line}></div>
                    </div>
                    <div className={aboutCSS.skill}><h3>HTML</h3>
                        <div className={aboutCSS.line}></div></div>
                    <div className={aboutCSS.skill}><h3>CSS</h3>
                        <div className={aboutCSS.line}></div></div>
                    <div className={aboutCSS.skill}><h3>Python</h3>
                        <div className={aboutCSS.line}></div></div>
                    <div className={aboutCSS.skill}><h3>Javascript</h3>
                        <div className={aboutCSS.line}></div></div>
                    <div className={aboutCSS.skill}><h3>Figma</h3>
                        <div className={aboutCSS.line}></div></div>
                </div>
            </div>
        </div>

        <div className={aboutCSS.AboutImg}>
            <img src={aboutImg} alt="" />
            <div className={aboutCSS.Exp}>
                <h2><span>1+</span> Of Experience</h2>
            </div>
        </div>
   </div>
   </section>
  )
}

export default About