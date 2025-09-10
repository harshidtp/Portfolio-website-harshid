import React, { useState } from "react";

export default function PortfolioContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "", // honeypot for bots
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "idle", msg: "" });

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = "Please enter your name.";

    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.subject.trim()) newErrors.subject = "Please add a subject.";
    if (!formData.message.trim()) newErrors.message = "Tell me a bit about your project or message.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "idle", msg: "" });

    // bot guard
    if (formData.website) return;

    if (!validate()) return;

    try {
      setStatus({ type: "submitting", msg: "" });
      // Here you would POST to your API / form service
      // await fetch('/api/contact', { method: 'POST', body: JSON.stringify(formData) })

      // Simulate success
      await new Promise((r) => setTimeout(r, 600));

      setStatus({ type: "success", msg: "Thanks! Your message has been sent." });
      setFormData({ name: "", email: "", subject: "", message: "", website: "" });
    } catch (err) {
      setStatus({ type: "error", msg: "Something went wrong. Please try again." });
    }
  };

  return (
    <section id="contact" className="min-h-screen w-full bg-gradient-to-b from-white to-gray-100 dark:from-gray-950 dark:to-gray-900 py-16 px-6 flex items-center justify-center">
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Card */}
        <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur rounded-2xl shadow-2xl ring-1 ring-gray-200/60 dark:ring-gray-800 p-8">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-2">Let’s work together</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-8">Have a project in mind, a role to fill, or just want to say hi? Drop a line and I’ll get back to you.</p>

          {status.type === "success" && (
            <div className="mb-6 rounded-xl border border-green-200 dark:border-green-900 bg-green-50 dark:bg-green-950/40 px-4 py-3 text-sm text-green-800 dark:text-green-200">
              {status.msg}
            </div>
          )}
          {status.type === "error" && (
            <div className="mb-6 rounded-xl border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/40 px-4 py-3 text-sm text-red-800 dark:text-red-200">
              {status.msg}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            {/* Honeypot */}
            <input
              type="text"
              name="website"
              value={formData.website}
              onChange={handleChange}
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
            />

            {/* Name */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Name
              </label>
              <input
                id="name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your full name"
                required
                aria-invalid={!!errors.name}
                className={`mt-2 w-full rounded-xl border px-4 py-3 text-base bg-white dark:bg-gray-950 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 ${
                  errors.name ? "border-red-400" : "border-gray-300 dark:border-gray-800"
                }`}
              />
              {errors.name && <p className="mt-2 text-sm text-red-600">{errors.name}</p>}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Email
              </label>
              <input
                id="email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
                aria-invalid={!!errors.email}
                className={`mt-2 w-full rounded-xl border px-4 py-3 text-base bg-white dark:bg-gray-950 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 ${
                  errors.email ? "border-red-400" : "border-gray-300 dark:border-gray-800"
                }`}
              />
              {errors.email && <p className="mt-2 text-sm text-red-600">{errors.email}</p>}
            </div>

            {/* Subject */}
            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Subject
              </label>
              <input
                id="subject"
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="What’s this about?"
                required
                aria-invalid={!!errors.subject}
                className={`mt-2 w-full rounded-xl border px-4 py-3 text-base bg-white dark:bg-gray-950 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 ${
                  errors.subject ? "border-red-400" : "border-gray-300 dark:border-gray-800"
                }`}
              />
              {errors.subject && <p className="mt-2 text-sm text-red-600">{errors.subject}</p>}
            </div>

            {/* Message */}
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={6}
                placeholder="Write your message here..."
                required
                aria-invalid={!!errors.message}
                className={`mt-2 w-full rounded-xl border px-4 py-3 text-base bg-white dark:bg-gray-950 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 ${
                  errors.message ? "border-red-400" : "border-gray-300 dark:border-gray-800"
                }`}
              />
              {errors.message && <p className="mt-2 text-sm text-red-600">{errors.message}</p>}
            </div>

            {/* Submit */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={status.type === "submitting"}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gray-900 text-white dark:bg-white dark:text-gray-900 px-6 py-4 text-base font-semibold shadow-lg hover:shadow-xl transition active:scale-[.98] disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status.type === "submitting" ? (
                  <>
                    <svg className="h-5 w-5 animate-spin" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
                    </svg>
                    Sending...
                  </>
                ) : (
                  <>Send Message</>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Sidebar */}
        <aside className="bg-white/60 dark:bg-gray-900/60 backdrop-blur rounded-2xl shadow-xl ring-1 ring-gray-200/60 dark:ring-gray-800 p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center text-white text-2xl font-bold">
                P
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Harshid Thazheparamban</h3>
                <p className="text-gray-600 dark:text-gray-300">Front‑End Developer</p>
              </div>
            </div>

            <p className="text-gray-700/90 dark:text-gray-300 leading-relaxed mb-6">
              I design and build clean, accessible, and fast web experiences. Open to freelance projects and full‑time roles.
            </p>

            <ul className="space-y-3 text-gray-700 dark:text-gray-300">
              <li className="flex items-center gap-3"><span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gray-100 dark:bg-gray-800">📧</span><a className="hover:underline" href="mailto:harshidtp@gmail.com">harshidtp@gmail.com</a></li>
              <li className="flex items-center gap-3"><span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gray-100 dark:bg-gray-800">🌍</span><span>Based in Greece</span></li>
              <li className="flex items-center gap-3"><span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gray-100 dark:bg-gray-800">🗓️</span><span>Responds within 1–2 days</span></li>
            </ul>
          </div>

          <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-3">
            <a href="https://github.com/harshidtp" className="rounded-xl border border-gray-200 dark:border-gray-800 px-4 py-3 text-center text-sm font-medium text-gray-800 dark:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-800">GitHub</a>
            <a href="https://www.linkedin.com/in/harshidtp/" className="rounded-xl border border-gray-200 dark:border-gray-800 px-4 py-3 text-center text-sm font-medium text-gray-800 dark:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-800">LinkedIn</a>
            <a href="https://www.youtube.com/@mozixdesigns" className="rounded-xl border border-gray-200 dark:border-gray-800 px-4 py-3 text-center text-sm font-medium text-gray-800 dark:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-800">Youtube</a>
          </div>
        </aside>
      </div>
    </section>
  );
}