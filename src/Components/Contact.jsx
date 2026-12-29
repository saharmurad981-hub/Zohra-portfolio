
import { useState } from "react";
import { motion } from "motion/react";
import emailjs from "@emailjs/browser";

import {
  Mail,
  Phone,
  MapPin,
  Send,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  LoaderCircle,
} from "lucide-react";

// EmailJS Configuration
const SERVICE_ID = "service_laj516e";
const TEMPLATE_ID = "template_rmb94qa";
const PUBLIC_KEY = "ZgFA-0xl8goUePuwy";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setStatus({
      type: "",
      message: "",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSending) return;

    setIsSending(true);

    setStatus({
      type: "",
      message: "",
    });

    try {
      const templateParams = {
        from_name: form.name.trim(),
        from_email: form.email.trim(),
        reply_to: form.email.trim(),
        message: form.message.trim(),
      };

      const response = await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        templateParams,
        {
          publicKey: PUBLIC_KEY,
        }
      );

      console.log("EmailJS success:", response);

      setStatus({
        type: "success",
        message:
          "Your message has been sent successfully! Thank you for contacting me. I'll get back to you soon.",
      });

      setForm({
        name: "",
        email: "",
        message: "",
      });

    } catch (error) {
      console.error("EmailJS error:", error);

      setStatus({
        type: "error",
        message:
          error?.text ||
          error?.message ||
          "Unable to send your message. Please try again.",
      });

    } finally {
      setIsSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative bg-[#fbf8f4] text-[#171514] px-6 md:px-12 lg:px-20 py-24 md:py-28"
    >
      <div className="max-w-[1440px] mx-auto">

        {/* SECTION LABEL */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[oklch(88.5%_0.062_18.334)]/30 text-xs font-semibold">
            <Sparkles size={14} />
            06 / Get In Touch
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* CONTACT INFORMATION */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              Let's Create
              <br />
              Something{" "}
              <span className="text-[oklch(88.5%_0.062_18.334)]">
                Great.
              </span>
            </h2>

            <p className="mt-6 text-[#77716d] text-sm md:text-base leading-8 max-w-md">
              Have a project in mind or an opportunity to discuss?
              I'd love to hear from you.
            </p>

            <div className="mt-10 space-y-6">

              {/* EMAIL */}
              <a
                href="mailto:zuhra.ahmadzai1@gmail.com"
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 rounded-xl bg-[oklch(88.5%_0.062_18.334)]/35 flex items-center justify-center group-hover:bg-[oklch(88.5%_0.062_18.334)] transition-colors">
                  <Mail size={20} />
                </div>

                <div>
                  <span className="block text-xs text-[#99918a]">
                    Email Address
                  </span>

                  <span className="text-sm font-semibold break-all group-hover:text-[#b7837d] transition-colors">
                    zuhra.ahmadzai1@gmail.com
                  </span>
                </div>
              </a>

              {/* PHONE */}
              <a
                href="tel:+93749295655"
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 rounded-xl bg-[oklch(88.5%_0.062_18.334)]/35 flex items-center justify-center group-hover:bg-[oklch(88.5%_0.062_18.334)] transition-colors">
                  <Phone size={20} />
                </div>

                <div>
                  <span className="block text-xs text-[#99918a]">
                    Phone Number
                  </span>

                  <span className="text-sm font-semibold">
                    +93 749 295 655
                  </span>
                </div>
              </a>

              {/* LOCATION */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[oklch(88.5%_0.062_18.334)]/35 flex items-center justify-center">
                  <MapPin size={20} />
                </div>

                <div>
                  <span className="block text-xs text-[#99918a]">
                    Location
                  </span>

                  <span className="text-sm font-semibold">
                    Kabul, Afghanistan
                  </span>
                </div>
              </div>

            </div>
          </motion.div>

          {/* CONTACT FORM */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="bg-white rounded-[25px] p-7 md:p-10 border border-black/5 shadow-[0_15px_50px_rgba(0,0,0,0.05)]"
          >

            <div className="mb-8">
              <h3 className="text-2xl font-bold">
                Send a Message
              </h3>

              <p className="text-[#99918a] text-xs mt-2">
                Fill in the details below to get in touch.
              </p>
            </div>

            <div className="space-y-6">

              {/* NAME */}
              <div>
                <label className="block text-xs font-semibold mb-2">
                  Your Name *
                </label>

                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  required
                  maxLength={100}
                  value={form.name}
                  onChange={handleChange}
                  disabled={isSending}
                  className="w-full bg-[#fbf8f4] border border-black/10 rounded-xl px-4 py-4 text-sm outline-none focus:border-[oklch(88.5%_0.062_18.334)] focus:ring-2 focus:ring-[oklch(88.5%_0.062_18.334)]/20 transition-all placeholder:text-[#aaa19a] disabled:opacity-60"
                />
              </div>

              {/* EMAIL */}
              <div>
                <label className="block text-xs font-semibold mb-2">
                  Your Email *
                </label>

                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  required
                  maxLength={150}
                  value={form.email}
                  onChange={handleChange}
                  disabled={isSending}
                  className="w-full bg-[#fbf8f4] border border-black/10 rounded-xl px-4 py-4 text-sm outline-none focus:border-[oklch(88.5%_0.062_18.334)] focus:ring-2 focus:ring-[oklch(88.5%_0.062_18.334)]/20 transition-all placeholder:text-[#aaa19a] disabled:opacity-60"
                />
              </div>

              {/* MESSAGE */}
              <div>
                <label className="block text-xs font-semibold mb-2">
                  Your Message *
                </label>

                <textarea
                  name="message"
                  placeholder="Tell me about your project..."
                  rows={5}
                  required
                  maxLength={5000}
                  value={form.message}
                  onChange={handleChange}
                  disabled={isSending}
                  className="w-full bg-[#fbf8f4] border border-black/10 rounded-xl px-4 py-4 text-sm outline-none focus:border-[oklch(88.5%_0.062_18.334)] focus:ring-2 focus:ring-[oklch(88.5%_0.062_18.334)]/20 transition-all resize-y placeholder:text-[#aaa19a] disabled:opacity-60"
                />
              </div>

              {/* SUCCESS MESSAGE */}
              {status.type === "success" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-start gap-3 p-4 rounded-xl bg-green-50 border border-green-200 text-green-700"
                  role="status"
                >
                  <CheckCircle2
                    size={20}
                    className="shrink-0 mt-0.5"
                  />

                  <div>
                    <p className="text-sm font-semibold">
                      Message Sent Successfully!
                    </p>

                    <p className="text-xs mt-1 leading-5">
                      {status.message}
                    </p>
                  </div>
                </motion.div>
              )}

              {/* ERROR MESSAGE */}
              {status.type === "error" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-start gap-3 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700"
                  role="alert"
                >
                  <AlertCircle
                    size={20}
                    className="shrink-0 mt-0.5"
                  />

                  <div>
                    <p className="text-sm font-semibold">
                      Message Not Sent!
                    </p>

                    <p className="text-xs mt-1 leading-5">
                      {status.message}
                    </p>
                  </div>
                </motion.div>
              )}

              {/* SUBMIT BUTTON */}
              <motion.button
                type="submit"
                disabled={isSending}
                whileHover={!isSending ? { scale: 1.02 } : {}}
                whileTap={!isSending ? { scale: 0.97 } : {}}
                className="w-full flex items-center justify-center gap-3 bg-[#171514] text-white py-4 rounded-full text-sm font-semibold hover:bg-[oklch(88.5%_0.062_18.334)] hover:text-[#171514] transition-colors duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSending ? (
                  <>
                    Sending...
                    <LoaderCircle
                      size={17}
                      className="animate-spin"
                    />
                  </>
                ) : (
                  <>
                    Send Message
                    <Send size={16} />
                  </>
                )}
              </motion.button>

            </div>
          </motion.form>

        </div>
      </div>
    </section>
  );
}
