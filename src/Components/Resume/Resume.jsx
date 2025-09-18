import React from 'react'
import resumeCSS from './Resume.module.css'
import profile from './../../assets/img.png'

const Resume = () => {
  return (
    <div className={resumeCSS.resumeWrapper} id="resume">
      
      {/* Profile Image */}
      <div className={resumeCSS.imgWrap}>
        <img 
          src={profile} 
          alt="Profile"
          className={`${resumeCSS.profileImg} ${resumeCSS.fadeIn}`}
        />
      </div>

      {/* Resume Sections */}
      <section className={resumeCSS.resumeSection}>
        
        {/* Work Experience */}
        <div className={`${resumeCSS.sectionBlock} ${resumeCSS.slideUp}`}>
          <h2>Work Experience</h2>
          <div className={resumeCSS.edu}>
            <div className={resumeCSS.eduItem}>
              <div className={resumeCSS.left}>
                <h3>NCC Cadet Trainee</h3>
                <p>Hatthikhor, Nawalparasi</p>
              </div>
              <div className={resumeCSS.right}>Sept 2023 - Feb 2024</div>
            </div>

            <div className={resumeCSS.eduItem}>
              <div className={resumeCSS.left}>
                <h3>Scout</h3>
                <p>Annapurna Secondary School</p>
              </div>
              <div className={resumeCSS.right}>Mar 2016 - Jan 2017</div>
            </div>
          </div>
        </div>

        {/* Education */}
        <div className={`${resumeCSS.sectionBlock} ${resumeCSS.slideUp}`}>
          <h2>Education</h2>
          <div className={resumeCSS.edu}>
            <div className={resumeCSS.eduItem}>
              <div className={resumeCSS.left}>
                <h3>Secondary Education Examination</h3>
                <p>Annapurna Secondary School</p>
              </div>
              <div className={resumeCSS.right}>Jan 2011 - Mar 2022</div>
            </div>

            <div className={resumeCSS.eduItem}>
              <div className={resumeCSS.left}>
                <h3>Higher Secondary (+2 Science)</h3>
                <p>Annapurna Secondary School</p>
              </div>
              <div className={resumeCSS.right}>Sept 2022 - Apr 2024</div>
            </div>

            <div className={resumeCSS.eduItem}>
              <div className={resumeCSS.left}>
                <h3>Bachelor 1st Year in AI</h3>
                <p>Sunway College</p>
              </div>
              <div className={resumeCSS.right}>Nov 2024 - Sept 2025</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Resume
