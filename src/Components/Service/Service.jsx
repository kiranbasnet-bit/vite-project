import React from 'react'
import serviceCSS from './../Service/Service.module.css'
import Tilt from 'react-parallax-tilt'

function Service () {
  return (
    <section id="service"><div className={`${serviceCSS.ServiceWrapper} section`}>
        <h2>What I Do</h2>
        <p className={serviceCSS.pera}>I am currently a student performing some projects. I am familiar with Front End Development using React Js, Javascript, HTML, CSS and sometimes with Jinja HTML too whereas I am Figma Pro and an intermediate on Python.</p>
    
        <div className={serviceCSS.ServiceCards}>
            <Tilt
                tiltMaxAngleX={10} 
                tiltMaxAngleY={10} 
                scale={1.05} 
                transitionSpeed={250}
                glareEnable={true}
                glareMaxOpacity={0.3}>
                <div className={serviceCSS.ServiceCard}>
                <i className="ri-database-line"></i>
                <h3>Web Development</h3>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam iure consequatur beatae eligendi, nostrum harum aut qui ullam? Debitis, incidunt!</p>
                <h4>Learn More<i className="ri-arrow-right-line"></i></h4>
                </div>
            </Tilt>
            <Tilt
                tiltMaxAngleX={10} 
                tiltMaxAngleY={10} 
                scale={1.05} 
                transitionSpeed={250}
                glareEnable={true}
                glareMaxOpacity={0.3}
            >
            <div className={serviceCSS.ServiceCard}>
                <i className="ri-pantone-line"></i>
                <h3>UI / UX Design</h3>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam iure consequatur beatae eligendi, nostrum harum aut qui ullam? Debitis, incidunt!</p>
                <h4>Learn More<i className="ri-arrow-right-line"></i></h4>
            </div>
            </Tilt>
            <Tilt
                tiltMaxAngleX={10} 
                tiltMaxAngleY={10} 
                scale={1.05} 
                transitionSpeed={250}
                glareEnable={true}
                glareMaxOpacity={0.3}
            ><div className={serviceCSS.ServiceCard}>
                <i className="ri-smartphone-line"></i>
                <h3>App Developer</h3>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam iure consequatur beatae eligendi, nostrum harum aut qui ullam? Debitis, incidunt!</p>
                <h4>Learn More <i className="ri-arrow-right-line"></i></h4>
            </div>
            </Tilt>
        </div>
    
    </div>
    </section>

)
}

export default Service