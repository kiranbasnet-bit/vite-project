import React, { useState } from 'react'
import contactCSS from './Contact.module.css'

const Contact = () => {
  const [fname, setFname] = useState("")
  const [lname, setLname] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log("The form is submitted")
    console.log("First Name:", fname) 
    console.log("Last Name:", lname) 
    console.log("Email Address:", email) 
    console.log("Message:", message)
  }

  return (
    <section id="contact">
      <div className={contactCSS.contactSection}>
        {/* Form */}
        <div className={contactCSS.formWrapper}>
          <form onSubmit={handleSubmit} className={contactCSS.contactForm}>
            <h2>Contact Me</h2>

            <div className={contactCSS.nameRow}>
              <div className={contactCSS.inputGroup}>
                <label htmlFor="fname">First Name</label>
                <input 
                  type="text" 
                  id="fname" 
                  value={fname}
                  onChange={(e) => setFname(e.target.value)} 
                />
              </div>

              <div className={contactCSS.inputGroup}>
                <label htmlFor="lname">Last Name</label>
                <input 
                  type="text" 
                  id="lname" 
                  value={lname}
                  onChange={(e) => setLname(e.target.value)} 
                />
              </div>
            </div>

            <div className={contactCSS.inputGroup}>
              <label htmlFor="email">Email Address</label>
              <input 
                type="email" 
                id="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)} 
              />
            </div>

            <div className={contactCSS.inputGroup}>
              <label htmlFor="message">Message</label>
              <textarea 
                id="message" 
                rows="4"
                value={message}
                onChange={(e) => setMessage(e.target.value)} 
              />
            </div>

            <button type="submit" className={contactCSS.submitBtn}>
              Send Message
            </button>
          </form>
        </div>

        {/* Contact Info */}
        <div className={contactCSS.infoWrapper}>
          <h3>Contact Info</h3>
          <p>Tanani Chowk-27, Kathmandu</p>
          <p>+977 9849873946</p>
          <p>+977 9843032204</p>
          <p>kirabira122@gmail.com</p>
        </div>
      </div>
    </section>
  )
}

export default Contact
