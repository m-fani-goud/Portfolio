import { useState } from "react";
import axios from "axios";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const submit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "https://portfolio-lot6.onrender.com/api/contact",
        form,
        {
          headers: {
            "Content-Type": "application/json"
          }
        }
      );

      alert(response.data.message || "Message sent successfully!");
      setForm({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("Contact form error:", error);
      alert(
        error.response?.data?.message ||
        "Server error. Please try again later."
      );
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-box">
        <h2>Contact Me</h2>

        {/* Visible Email */}
        <p
          style={{
            textAlign: "center",
            marginBottom: "15px",
            color: "#aaa",
            fontSize: "14px"
          }}
        >
          📧 mfanigoud@gmail.com
        </p>

        {/* Contact Form */}
        <form onSubmit={submit}>
          <input
            type="text"
            placeholder="Your Name"
            required
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />

          <input
            type="email"
            placeholder="Email Address"
            required
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />

          <textarea
            rows="4"
            placeholder="Your Message"
            required
            value={form.message}
            onChange={(e) =>
              setForm({ ...form, message: e.target.value })
            }
          />

          <button type="submit">Send Message</button>
        </form>

        <p style={{ textAlign: "center", marginTop: "10px", color: "#777" }}>
          I usually reply within 24 hours
        </p>
      </div>
    </section>
  );
}
