import { useState } from "react";
import emailjs from "@emailjs/browser";
import { toast } from "react-toastify";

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

    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Please fill in all fields.");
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
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div>
        <label className="block text-white mb-1">Your Name:</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="w-full rounded-md bg-[#11152c] border border-[#1f223c] text-white px-4 py-2 outline-none focus:border-violet-500"
        />
      </div>

      <div>
        <label className="block text-white mb-1">Your Email:</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className="w-full rounded-md bg-[#11152c] border border-[#1f223c] text-white px-4 py-2 outline-none focus:border-violet-500"
        />
      </div>

      <div>
        <label className="block text-white mb-1">Your Message:</label>
        <textarea
          name="message"
          rows={5}
          value={formData.message}
          onChange={handleChange}
          className="w-full rounded-md bg-[#11152c] border border-[#1f223c] text-white px-4 py-2 outline-none focus:border-violet-500 resize-y"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="rounded-full bg-gradient-to-r from-pink-500 to-violet-500 text-white font-semibold px-6 py-3 hover:opacity-90 transition-opacity disabled:opacity-50"
      >
        {loading ? "Sending..." : "SEND MESSAGE"}
      </button>
    </form>
  );
}

export default ContactForm;