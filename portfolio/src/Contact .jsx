import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Send, Mail, MapPin } from "lucide-react";

const Contact = ({ theme, currentTheme }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // prevent crash if theme not loaded
  if (!currentTheme) return null;

  useEffect(() => {
    document.body.className = theme;
    document.body.style.transition =
      "background-color 0.3s ease, color 0.3s ease";
  }, [theme]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !email || !message) {
      alert("Please fill all fields");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      const data = await res.json();
      alert(data.message);

      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      alert("Failed to send message");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="relative py-24 overflow-hidden">
      {theme === "dark" && (
        <div
          className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 blur-[120px] rounded-full"
          style={{ backgroundColor: `${currentTheme.accent}20` }}
        />
      )}

      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-start">

          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="w-full lg:w-3/5 border p-8 md:p-12 rounded-[2rem] shadow-2xl"
            style={{
              backgroundColor: currentTheme.card,
              borderColor:
                theme === "dark" ? "#374151" : currentTheme.border,
            }}
          >
            <h2 className="text-3xl font-bold mb-2">
              Send a{" "}
              <span style={{ color: currentTheme.accent }}>
                Message
              </span>
            </h2>

            <p
              className="mb-8"
              style={{ color: currentTheme.secondaryText }}
            >
              Have a specific inquiry or just want to say hi?
            </p>

            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid md:grid-cols-2 gap-6">
                <input
                  type="text"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl px-5 py-4 focus:outline-none"
                  style={{
                    backgroundColor:
                      theme === "dark" ? "#0B0F1A" : "#F3F4F6",
                    border: `1px solid ${currentTheme.border}`,
                    color: currentTheme.text,
                  }}
                />

                <input
                  type="email"
                  placeholder="john@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl px-5 py-4 focus:outline-none"
                  style={{
                    backgroundColor:
                      theme === "dark" ? "#0B0F1A" : "#F3F4F6",
                    border: `1px solid ${currentTheme.border}`,
                    color: currentTheme.text,
                  }}
                />
              </div>

              <textarea
                rows="5"
                placeholder="Tell me about your project..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full rounded-xl px-5 py-4 resize-none focus:outline-none"
                style={{
                  backgroundColor:
                    theme === "dark" ? "#0B0F1A" : "#F3F4F6",
                  border: `1px solid ${currentTheme.border}`,
                  color: currentTheme.text,
                }}
              />

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={loading}
                className="w-full font-bold py-4 rounded-xl flex items-center justify-center gap-2"
                style={{
                  backgroundColor: currentTheme.accent,
                  color: "#fff",
                }}
              >
                {loading ? "Sending..." : "Send Message"}
                <Send size={18} />
              </motion.button>
            </form>
          </motion.div>

          {/* RIGHT */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="w-full lg:w-2/5 space-y-10"
          >
            <h2 className="text-4xl font-bold">
              Let's build something <br />
              <span style={{ color: currentTheme.accent }}>
                amazing together.
              </span>
            </h2>

            <div className="space-y-6">
              <div className="flex items-center gap-5">
                <Mail size={24} style={{ color: currentTheme.accent }} />
                <p className="text-lg">sarulathav05@gmail.com</p>
              </div>

              <div className="flex items-center gap-5">
                <MapPin size={24} style={{ color: currentTheme.accent }} />
                <p className="text-lg">Tamil Nadu, India</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
