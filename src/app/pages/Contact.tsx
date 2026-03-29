import { motion } from "motion/react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Instagram,
  Facebook,
} from "lucide-react";
import { useState } from "react";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    budget: "",
    timeline: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock form submission
    alert(
      "Thank you for your inquiry! Our team will contact you within 24 hours to discuss your project.",
    );
    setFormData({
      name: "",
      email: "",
      phone: "",
      projectType: "",
      budget: "",
      timeline: "",
      message: "",
    });
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Visit Our Studio",
      details: [
        "Salt Lake City, Kolkata",
        "West Bengal 700064",
        "India",
      ],
    },
    {
      icon: Phone,
      title: "Call Us",
      details: ["+91 98765 12345", "+91 98765 12346"],
    },
    {
      icon: Mail,
      title: "Email Us",
      details: [
        "hello@spaceandsoul.in",
        "projects@spaceandsoul.in",
      ],
    },
    {
      icon: Clock,
      title: "Working Hours",
      details: [
        "Mon - Sat: 10:00 AM - 6:00 PM",
        "Sunday: By Appointment",
      ],
    },
  ];

  return (
    <div className="bg-black text-white pt-24 min-h-screen">
      {/* Header */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-sm tracking-[0.3em] text-gray-400 mb-4">
              GET IN TOUCH
            </p>
            <h1 className="text-5xl md:text-7xl tracking-tight mb-6">
              Contact Us
            </h1>
            <p className="text-gray-400 text-lg">
              Let's discuss your project and create something
              beautiful together.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-20 px-6 bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: index * 0.1,
                    duration: 0.6,
                  }}
                  viewport={{ once: true }}
                  className="bg-black p-6 border border-gray-800"
                >
                  <Icon
                    className="w-8 h-8 mb-4 text-gray-400"
                    strokeWidth={1.5}
                  />
                  <h3 className="text-lg tracking-wider mb-3">
                    {info.title}
                  </h3>
                  <div className="space-y-1">
                    {info.details.map((detail, idx) => (
                      <p
                        key={idx}
                        className="text-sm text-gray-400"
                      >
                        {detail}
                      </p>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Form & Info Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl tracking-tight mb-6">
                Start Your Project
              </h2>
              <form
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm tracking-wider mb-2"
                  >
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full bg-gray-900 border border-gray-800 px-4 py-3 focus:outline-none focus:border-gray-600 transition-colors"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm tracking-wider mb-2"
                    >
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full bg-gray-900 border border-gray-800 px-4 py-3 focus:outline-none focus:border-gray-600 transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm tracking-wider mb-2"
                    >
                      Phone *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full bg-gray-900 border border-gray-800 px-4 py-3 focus:outline-none focus:border-gray-600 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="projectType"
                      className="block text-sm tracking-wider mb-2"
                    >
                      Project Type *
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleChange}
                      required
                      className="w-full bg-gray-900 border border-gray-800 px-4 py-3 focus:outline-none focus:border-gray-600 transition-colors"
                    >
                      <option value="">
                        Select project type
                      </option>
                      <option value="residential">
                        Residential Interior
                      </option>
                      <option value="commercial">
                        Commercial Space
                      </option>
                      <option value="renovation">
                        Renovation
                      </option>
                      <option value="consultation">
                        Design Consultation
                      </option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="budget"
                      className="block text-sm tracking-wider mb-2"
                    >
                      Budget Range
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full bg-gray-900 border border-gray-800 px-4 py-3 focus:outline-none focus:border-gray-600 transition-colors"
                    >
                      <option value="">
                        Select budget range
                      </option>
                      <option value="5-10">₹5-10 Lakhs</option>
                      <option value="10-25">
                        ₹10-25 Lakhs
                      </option>
                      <option value="25-50">
                        ₹25-50 Lakhs
                      </option>
                      <option value="50+">₹50+ Lakhs</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="timeline"
                    className="block text-sm tracking-wider mb-2"
                  >
                    Project Timeline
                  </label>
                  <select
                    id="timeline"
                    name="timeline"
                    value={formData.timeline}
                    onChange={handleChange}
                    className="w-full bg-gray-900 border border-gray-800 px-4 py-3 focus:outline-none focus:border-gray-600 transition-colors"
                  >
                    <option value="">Select timeline</option>
                    <option value="immediate">
                      Immediate (Within 1 month)
                    </option>
                    <option value="1-3">1-3 Months</option>
                    <option value="3-6">3-6 Months</option>
                    <option value="flexible">Flexible</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm tracking-wider mb-2"
                  >
                    Project Details
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Tell us about your project, space, and design preferences..."
                    className="w-full bg-gray-900 border border-gray-800 px-4 py-3 focus:outline-none focus:border-gray-600 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-white text-black py-3 tracking-wider hover:bg-gray-200 transition-colors"
                >
                  SUBMIT INQUIRY
                </button>
              </form>
            </motion.div>

            {/* Additional Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-3xl tracking-tight mb-6">
                  Visit Our Studio
                </h2>
                <div className="aspect-video bg-gray-900 border border-gray-800 flex items-center justify-center">
                  <div className="text-center text-gray-600">
                    <MapPin className="w-12 h-12 mx-auto mb-2" />
                    <p className="text-sm">
                      Salt Lake City, Kolkata
                    </p>
                    <p className="text-xs mt-1">
                      Map Integration Area
                    </p>
                  </div>
                </div>
                <p className="text-gray-400 text-sm mt-4">
                  Visit our studio to explore material samples,
                  discuss your project, and see our portfolio in
                  person. Appointments recommended.
                </p>
              </div>

              <div className="bg-gray-900 p-8 border border-gray-800">
                <h3 className="text-xl tracking-wider mb-4">
                  Connect With Us
                </h3>
                <p className="text-gray-400 mb-6 text-sm">
                  Follow us on social media for design
                  inspiration and project updates
                </p>
                <div className="flex gap-4">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full border border-gray-700 flex items-center justify-center hover:bg-white hover:text-black transition-all"
                  >
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full border border-gray-700 flex items-center justify-center hover:bg-white hover:text-black transition-all"
                  >
                    <Facebook className="w-5 h-5" />
                  </a>
                </div>
              </div>

              <div className="bg-gray-900 p-8 border border-gray-800">
                <h3 className="text-xl tracking-wider mb-4">
                  What to Expect
                </h3>
                <ul className="space-y-3 text-sm text-gray-400">
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 bg-gray-600 rounded-full mt-2 flex-shrink-0" />
                    <span>
                      Initial consultation to understand your
                      vision and requirements
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 bg-gray-600 rounded-full mt-2 flex-shrink-0" />
                    <span>Site visit and space assessment</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 bg-gray-600 rounded-full mt-2 flex-shrink-0" />
                    <span>
                      Detailed proposal with design concepts and
                      timeline
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 bg-gray-600 rounded-full mt-2 flex-shrink-0" />
                    <span>
                      Transparent pricing and project milestones
                    </span>
                  </li>
                </ul>
              </div>

              <div className="bg-gray-900 p-8 border border-gray-800">
                <h3 className="text-xl tracking-wider mb-4">
                  Quick Response
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Our team typically responds to all inquiries
                  within 24 hours. For urgent consultations,
                  please call us directly at{" "}
                  <span className="text-white">
                    +91 98765 12345
                  </span>
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}