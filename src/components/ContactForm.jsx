import { useState } from "react";
import { motion } from "framer-motion";
import Input from "./UI/Input";
import Button from "./ui/Button";
/**
 * ContactForm.jsx
 * Glassmorphism contact form with:
 * - Real validation
 * - WhatsApp auto-message redirect
 * - Apple-style minimal UI
 * - Error hints + success feedback
 */

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    prefer: "whatsapp",
  });

  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  // Validation function
  const validate = () => {
    let e = {};

    if (!form.name.trim()) e.name = "Please enter your full name.";
    if (!form.email.trim()) e.email = "Email is required.";
    else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email))
      e.email = "Enter a valid email address.";

    if (!form.phone.trim()) e.phone = "Phone number required.";
    else if (!/^(?:\+91)?[0-9]{10}$/.test(form.phone))
      e.phone = "Enter a valid 10-digit number or +91 format.";

    if (!form.message.trim()) e.message = "Write a short message.";

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  // Submit handler
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const WA_NUMBER = "917684953285";

    const msg = `
Future OS Contact Form
-----------------------
Name: ${form.name}
Email: ${form.email}
Phone: ${form.phone}
Preferred Contact: ${form.prefer}
Message:
${form.message}
    `.trim();

    const link = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;

    // Redirect to WhatsApp
    window.open(link, "_blank");
    setSent(true);

    // Reset form
    setForm({
      name: "",
      email: "",
      phone: "",
      message: "",
      prefer: "whatsapp",
    });

    setTimeout(() => setSent(false), 3000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: true }}
      className="
        glass p-8 rounded-3xl shadow-soft
        max-w-xl mx-auto text-main
 backdrop-blur-2xl
      "
    >
      <h2 className="text-3xl font-semibold mb-6">Send us a Message</h2>

      <form onSubmit={handleSubmit} className="space-y-6">

        {/* NAME */}
        <div>
          <Input
            id="fullName"
            name="fullName"
            type="text"
            placeholder="Full Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className={`
              w-full px-4 py-3 rounded-xl bg-white/20 backdrop-blur-md
              border ${errors.name ? "border-red-400" : "border-white/30"}
              text-white placeholder-white/60
              focus:ring-2 focus:ring-purple-300 outline-none
            `}
          />
          {errors.name && <p className="text-red-300 text-sm mt-1">{errors.name}</p>}
        </div>

        {/* EMAIL */}
        <div>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="Email Address"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className={`
              w-full px-4 py-3 rounded-xl bg-white/20 backdrop-blur-md
              border ${errors.email ? "border-red-400" : "border-white/30"}
              text-white placeholder-white/60
              focus:ring-2 focus:ring-purple-300 outline-none
            `}
          />
          {errors.email && <p className="text-red-300 text-sm mt-1">{errors.email}</p>}
        </div>

        {/* PHONE */}
        <div>
          <Input
            id="phone"
            name="phone"
            type="tel"
            placeholder="Phone Number (+91 or 10 digits)"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className={`
              w-full px-4 py-3 rounded-xl bg-white/20 backdrop-blur-md
              border ${errors.phone ? "border-red-400" : "border-white/30"}
              text-white placeholder-white/60
              focus:ring-2 focus:ring-purple-300 outline-none
            `}
          />
          {errors.phone && <p className="text-red-300 text-sm mt-1">{errors.phone}</p>}
        </div>

        {/* PREFERRED CONTACT */}
        <div>
          <select
            id="prefer"
            name="prefer"
            value={form.prefer}
            onChange={(e) => setForm({ ...form, prefer: e.target.value })}
            className="
              w-full px-4 py-3 rounded-xl bg-white/20 backdrop-blur-md
              border border-white/30 text-white appearance-none
              focus:ring-2 focus:ring-purple-300 outline-none
            "
          >
            <option value="whatsapp" className="text-black">WhatsApp</option>
            <option value="call" className="text-black">Call</option>
            <option value="email" className="text-black">Email</option>
          </select>
        </div>

        {/* MESSAGE */}
        <div>
          <textarea
            id="message"
            name="message"
            rows="5"
            placeholder="Write your message..."
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className={`
              w-full px-4 py-3 rounded-xl bg-white/20 backdrop-blur-md
              border ${errors.message ? "border-red-400" : "border-white/30"}
              text-white placeholder-white/60 resize-none
              focus:ring-2 focus:ring-purple-300 outline-none
            `}
          ></textarea>
          {errors.message && (
            <p className="text-red-300 text-sm mt-1">{errors.message}</p>
          )}
        </div>

        {/* BUTTON */}
        <Button
          type="submit"
          className="
            w-full py-3 rounded-xl glass text-white text-lg font-medium
            hover:bg-white/20 active:scale-95 transition shadow-soft
          "
        >
          Send Message
        </Button>
      </form>

      {/* SUCCESS TOAST */}
      {sent && (
        <div className="mt-4 text-green-300 text-center fade-in">
          ✓ Message sent successfully! Opening WhatsApp...
        </div>
      )}
    </motion.div>
  );
}
