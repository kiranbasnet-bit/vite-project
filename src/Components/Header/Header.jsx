import React from "react";
import headerCSS from './../Header/Header.module.css'

import heroImg from './../../assets/hero.png'

function Header () {
    return(
        <section id="home">
            <div className={headerCSS.headerwrapper}>
            <div className={headerCSS.headerContainer}>
                <img src={heroImg} alt="Hero-img" />
                <h1>Hello 👋 , I am <span>Kiran Basnet</span> </h1>
                <p>Welcome to my portfolio. I am <strong>Front End React Developer Based in Nepal </strong> <br />Over 1 year of Internship Experience</p>

                <div className={headerCSS.social}>
                    <a href="https://www.facebook.com/basnetkira44" target="_blank" rel="noopener noreferrer"><i className="ri-facebook-line"></i></a>
                    <a href="https://www.instagram.com/kira.bindaas/?hl=en" target="_blank" rel="noopener noreferrer"><i className="ri-instagram-line"></i></a>
                    <a href="https://x.com/" target="_blank" rel="noopener noreferrer"><i className="ri-twitter-x-line"></i></a>
                    <a href="https://github.com/kiranbasnet-bit" target="_blank" rel="noopener noreferrer"><i className="ri-github-line"></i></a>
                    <a href="https://www.linkedin.com/in/basnet-kiran/" target="_blank" rel="noopener noreferrer"><i className="ri-linkedin-line"></i></a>
                </div>

                <button>Download CV

                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>
        </div>
        </section>
    )
}

export default Header