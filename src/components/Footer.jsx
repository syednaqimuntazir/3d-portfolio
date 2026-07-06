import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaEnvelope, FaWhatsapp, FaArrowUp } from "react-icons/fa";

const Footer = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const socialLinks = [
    {
      name: "Email",
      icon: <FaEnvelope size={20} />,
      link: "https://mail.google.com/mail/?view=cm&to=vipnaqiofficial@gmail.com",
      color: "hover:text-[#ea4335] hover:border-[#ea4335] hover:shadow-[0_0_15px_rgba(234,67,53,0.5)]",
    },
  ];

  return (
    <>
      <motion.footer
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
        className="w-full bg-[#050816] border-t border-white/5 py-8 mt-20 relative z-10"
      >
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Copyright Information */}
          <div className="text-center md:text-left">
            <p className="text-white text-[16px] font-medium">
              &copy; 2026 <span className="text-[#915eff]">Syed Naqi Muntazir</span>. All rights reserved.
            </p>
            <p className="text-secondary text-[12px] mt-1">
              Built with React, Three.js, and Tailwind CSS.
            </p>
          </div>

          {/* Social Icons */}
          <div className="flex gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.link}
                target={social.link.startsWith("mailto:") ? undefined : "_blank"}
                rel={social.link.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                className={`text-secondary p-3 rounded-full border border-secondary/20 bg-[#151030] transition-all duration-300 ${social.color}`}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </motion.footer>

      {/* Floating Buttons */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
        {/* Back to Top Button */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0.5, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.5, y: 20 }}
              transition={{ duration: 0.3 }}
              onClick={scrollToTop}
              className="bg-[#151030] text-white p-4 rounded-full shadow-lg border border-[#915eff]/30 hover:border-[#915eff] hover:shadow-[0_0_15px_rgba(145,94,255,0.4)] transition-all duration-300 cursor-pointer"
              aria-label="Back to top"
            >
              <FaArrowUp size={20} />
            </motion.button>
          )}
        </AnimatePresence>

        {/* WhatsApp Button with continuous subtle pulse */}
        <motion.a
          href="https://wa.me/923140709845"
          target="_blank"
          rel="noopener noreferrer"
          animate={{
            scale: [1, 1.08, 1],
            boxShadow: [
              "0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06)",
              "0 0 20px rgba(37, 211, 102, 0.6)",
              "0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06)",
            ],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:bg-[#128C7E] transition-all duration-300 cursor-pointer"
          aria-label="Chat on WhatsApp"
        >
          <FaWhatsapp size={20} />
        </motion.a>
      </div>
    </>
  );
};

export default Footer;
