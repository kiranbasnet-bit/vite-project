import React from "react";
import testimonialCSS from "./Testimonial.module.css";

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "UI/UX Designer",
    feedback:
      "Working with Kiran was a great experience. His React and JavaScript skills are amazing, and he delivered everything on time with top quality.",
    img: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    id: 2,
    name: "Michael Lee",
    role: "Full Stack Developer",
    feedback:
      "A true professional with excellent problem-solving skills. He transformed our ideas into a working solution quickly and efficiently.",
    img: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: 3,
    name: "Priya Sharma",
    role: "Project Manager",
    feedback:
      "Kiran is very detail-oriented and creative. He made sure our project was smooth and easy to manage. Highly recommended!",
    img: "https://randomuser.me/api/portraits/women/68.jpg",
  },
];

function Testimonial() {
  return (
    <section id="testimonial">
        <div className={`${testimonialCSS.testimonialWrapper} section`}>
      <h2 className={testimonialCSS.heading}>What People Say</h2>
      <div className={testimonialCSS.cards}>
        {testimonials.map((t) => (
          <div key={t.id} className={testimonialCSS.card}>
            <img src={t.img} alt={t.name} className={testimonialCSS.avatar} />
            <p className={testimonialCSS.feedback}>"{t.feedback}"</p>
            <h3>{t.name}</h3>
            <span>{t.role}</span>
          </div>
        ))}
      </div>
    </div>
    </section>
  );
}

export default Testimonial;
