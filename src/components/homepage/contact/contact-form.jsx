import { useState } from "react";
import emailjs from "@emailjs/browser";
import { track } from "@vercel/analytics";
import { toast } from "react-toastify";
import { FiSend } from "react-icons/fi";
import { isValidEmail } from "@/utils/check-email";

const serviceID = "service_3q3o55o";
const templateID = "template_a4nd39h";
const publicKey = "smWX0Y1A_Us1Gu9z2";

function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast.error("Please fill in all fields.");
      return;
    }

    if (!isValidEmail(formData.email)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    setLoading(true);

    const templateParams = {
      name: formData.name,
      email: formData.email,
      message: formData.message,
      title: "New portfolio contact message",
    };

    try {
      await emailjs.send(serviceID, templateID, templateParams, {
        publicKey,
      });
      track("contact_form_submit");
      toast.success("Message sent successfully!");
      setFormData({ name: "", email: "", message: "" });
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="contact-form" noValidate>
      <div className="contact-form-row">
        <div className="contact-field">
          <label htmlFor="contact-name">Your Name</label>
          <input
            id="contact-name"
            type="text"
            name="name"
            //placeholder="Enter your name"
            autoComplete="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="contact-field">
          <label htmlFor="contact-email">Your Email</label>
          <input
            id="contact-email"
            type="email"
            name="email"
            //placeholder="Enter your email address"
            autoComplete="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <div className="contact-field">
        <label htmlFor="contact-message">Your Message</label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          //placeholder="Write your message here..."
          value={formData.message}
          onChange={handleChange}
          required
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="button button-primary contact-submit"
      >
        <span>{loading ? "Sending..." : "Send Message"}</span>
        <FiSend size={15} aria-hidden="true" />
      </button>
    </form>
  );
}

export default ContactForm;
