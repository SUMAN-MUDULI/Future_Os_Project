// src/pages/contact.jsx
import Head from "next/head";

import Footer from "../components/Footer";
import { motion, useReducedMotion } from "framer-motion";
import { MessageSquare, Phone, Mail } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    prefer: "whatsapp",
  });

  const [errors, setErrors] = useState({});
  const shouldReduce = useReducedMotion();

  // VALIDATION
  const validate = () => {
    let err = {};

    if (!form.name.trim()) err.name = "Name is required";

    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email))
      err.email = "Valid email required";

    // phone: allow + and digits, ensure 10+ digits (rough)
    if (!form.phone.trim() || !/^[+0-9]{10,15}$/.test(form.phone))
      err.phone = "Valid 10-digit or +91 phone required";

    if (!form.message.trim()) err.message = "Message is required";

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const sendWhatsAppMessage = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const text = `Hello, I am ${form.name}.
Preferred: ${form.prefer}
Email: ${form.email}
Phone: ${form.phone}

Message:
${form.message}`;

    // Use target _blank to open WA in new tab
    window.open(
      `https://wa.me/917684953285?text=${encodeURIComponent(text)}`,
      "_blank"
    );
  };

  return (
    <>
      <Head>
        <title>Contact — FutureOS</title>
        <meta name="description" content="Reach out for support or inquiries" />
      </Head>

     

      <section className="min-h-screen pt-32 pb-20 px-6 flex justify-center bg-gradient-to-b from-white to-purple-50 dark:from-black dark:to-[#080010]">
        <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* LEFT: Support Boxes */}
          <div className="space-y-6">
            {/* WHATSAPP */}
            <motion.div
              whileHover={!shouldReduce ? { scale: 1.03 } : {}}
              className="backdrop-blur-md bg-white/25 dark:bg-white/6 p-6 rounded-2xl border border-white/20 shadow-lg"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-green-500 text-white flex items-center justify-center shadow">
                  <MessageSquare size={22} />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    WhatsApp Support
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300 text-sm">
                    Fastest replies in minutes
                  </p>
                  <a
                    href="https://wa.me/917684953285"
                    target="_blank"
                    rel="noreferrer"
                    className="text-green-600 dark:text-green-400 font-medium text-sm inline-block mt-1"
                  >
                    Chat Now →
                  </a>
                </div>
              </div>
            </motion.div>

            {/* CALL */}
            <motion.div
              whileHover={!shouldReduce ? { scale: 1.03 } : {}}
              className="backdrop-blur-md bg-white/25 dark:bg-white/6 p-6 rounded-2xl border border-white/20 shadow-lg"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-500 text-white flex items-center justify-center shadow">
                  <Phone size={22} />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Call Support
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300 text-sm">
                    Speak directly with our team
                  </p>
                  <a
                    href="tel:+917684953285"
                    className="text-blue-600 dark:text-blue-300 font-medium text-sm inline-block mt-1"
                  >
                    Call Now →
                  </a>
                </div>
              </div>
            </motion.div>

            {/* EMAIL */}
            <motion.div
              whileHover={!shouldReduce ? { scale: 1.03 } : {}}
              className="backdrop-blur-md bg-white/25 dark:bg-white/6 p-6 rounded-2xl border border-white/20 shadow-lg"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-purple-600 text-white flex items-center justify-center shadow">
                  <Mail size={22} />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Email Support
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300 text-sm">
                    Best for long detailed help
                  </p>
                  <a
                    href="mailto:support@futureos.com"
                    className="text-purple-600 dark:text-purple-400 font-medium text-sm inline-block mt-1"
                  >
                    Email Now →
                  </a>
                </div>
              </div>
            </motion.div>
          </div>

          {/* RIGHT: FORM */}
          <motion.form
            onSubmit={sendWhatsAppMessage}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass p-8 rounded-2xl shadow-xl border border-white/20"
          >
            <h2 className="text-3xl font-semibold text-gray-900 dark:text-white mb-6">
              Send us a Message
            </h2>

            {/* NAME */}
            <div className="mb-4">
              <input
                name="name"
                id="name"
                type="text"
                placeholder="Your name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="input-style"
                aria-invalid={!!errors.name}
              />
              {errors.name && <p className="error-style text-red-400">{errors.name}</p>}
            </div>

            {/* EMAIL */}
            <div className="mb-4">
              <input
                name="email"
                id="email"
                type="email"
                placeholder="Your email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="input-style"
                aria-invalid={!!errors.email}
              />
              {errors.email && <p className="error-style text-red-400">{errors.email}</p>}
            </div>

            {/* PHONE */}
            <div className="mb-4">
              <input
                name="phone"
                id="phone"
                type="tel"
                placeholder="Your phone"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="input-style"
                aria-invalid={!!errors.phone}
              />
              {errors.phone && <p className="error-style text-red-400">{errors.phone}</p>}
            </div>

            {/* PREFERENCE */}
            <div className="mb-4">
              <select
                name="prefer"
                id="prefer"
                value={form.prefer}
                onChange={(e) => setForm({ ...form, prefer: e.target.value })}
                className="input-style"
              >
                <option value="whatsapp">WhatsApp</option>
                <option value="call">Call</option>
                <option value="email">Email</option>
              </select>
            </div>

            {/* MESSAGE */}
            <div className="mb-4">
              <textarea
                name="message"
                id="message"
                placeholder="Your message"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="input-style h-28 resize-none"
              />
              {errors.message && <p className="error-style text-red-400">{errors.message}</p>}
            </div>

            {/* button */}
            <button
              type="submit"
              className="w-full sm:w-auto bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-xl"
            >
              Send via WhatsApp
            </button>
          </motion.form>
        </div>
      </section>

      <Footer />
    </>
  );
}
