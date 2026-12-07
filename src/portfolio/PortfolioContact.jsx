import React, { useState } from "react";

export const PortfolioContact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [feedbackMessage, setFeedbackMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    if (feedbackMessage) setFeedbackMessage("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      setFeedbackMessage("Please fill in all fields.");
      return;
    }

    const subject = encodeURIComponent(
      `Contact Form Submission from ${formData.name}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
        `Email: ${formData.email}\n\n` +
        `Message:\n${formData.message}`
    );
    const mailtoLink = `mailto:john.cheung75@gmail.com?subject=${subject}&body=${body}`;

    try {
      const link = document.createElement("a");
      link.href = mailtoLink;
      link.style.display = "none";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setTimeout(() => {
        window.location.href = mailtoLink;
      }, 100);

      setFeedbackMessage(
        "Opening your email client... If it doesn't open, please contact me directly at john.cheung75@gmail.com"
      );

      setTimeout(() => {
        setFormData({ name: "", email: "", message: "" });
        setFeedbackMessage("");
      }, 5000);
    } catch (error) {
      console.error("Failed to open email client:", error);
      setFeedbackMessage(
        "Unable to open email client. Please contact me directly at john.cheung75@gmail.com"
      );
    }
  };

  return (
    <section id="contact" className="mc-contact">
      <div className="mc-container">
        <div className="mc-contact-panel">
          <div className="mc-contact-info">
            <span className="mc-section-eyebrow">Get In Touch</span>
            <h2 className="mc-section-heading">Let&apos;s Work Together</h2>
            <p className="mc-contact-description">
              I&apos;m always interested in new opportunities and exciting
              projects. Whether you have a question or just want to say hi,
              I&apos;ll try my best to get back to you!
            </p>
            <div className="mc-contact-links">
              <a
                href="mailto:john.cheung75@gmail.com"
                className="mc-contact-link"
                onClick={(e) => {
                  e.preventDefault();
                  window.location.href = "mailto:john.cheung75@gmail.com";
                }}
              >
                <span className="mc-contact-link-label">
                  <span className="mc-contact-link-kicker">Email</span>
                  <span className="mc-contact-link-text">Contact Me</span>
                </span>
                <span className="mc-contact-arrow">↗</span>
              </a>
              <a
                href="/John_Cheung_Resume.pdf?v=20260721"
                className="mc-contact-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="mc-contact-link-label">
                  <span className="mc-contact-link-kicker">PDF</span>
                  <span className="mc-contact-link-text">View Resume</span>
                </span>
                <span className="mc-contact-arrow">↗</span>
              </a>
            </div>
          </div>

          <form className="mc-contact-form" onSubmit={handleSubmit}>
            <div className="mc-form-group">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="mc-form-group">
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="mc-form-group">
              <textarea
                name="message"
                placeholder="Your Message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>
            <button type="submit" className="mc-btn-primary mc-submit-btn">
              Send Message →
            </button>
            {feedbackMessage && (
              <div className="mc-form-feedback">{feedbackMessage}</div>
            )}
          </form>
        </div>

        <footer className="mc-footer">
          <p>
            &copy; {new Date().getFullYear()} John Cheung. All rights reserved.
          </p>
          <a
            href="#hero"
            className="mc-back-top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            Back to top ↑
          </a>
        </footer>
      </div>
    </section>
  );
};
