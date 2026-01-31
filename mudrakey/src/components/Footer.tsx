import { motion } from 'framer-motion';
import { 
  Facebook,
  Instagram, 
  Linkedin, 
  ArrowUp 
} from 'lucide-react';
import logo from "@/assets/logo.png";

const footerLinks = {
  company: [
    { name: 'About Us', href: '#about' },
    { name: 'Our Services', href: '#services' },
    { name: 'Why Choose Us', href: '#' },
    { name: 'Contact', href: '#contact' },
  ],
  services: [
    { name: 'Investment Consultation', href: '#services' },
    { name: 'Risk Profiling', href: '#services' },
    { name: 'Portfolio Management', href: '#services' },
    { name: 'Investor Training', href: '#training' },
  ],
  strategies: [
    { name: 'Equity', href: '#strategies' },
    { name: 'Mutual Funds', href: '#strategies' },
    { name: 'SIP', href: '#strategies' },
    { name: 'Bonds ', href: '#strategies' },
    { name: 'Debt', href: '#strategies' },
    { name: 'IPO', href: '#strategies' },
    { name: 'Commodities', href: '#strategies' },

  ],
};

const socialLinks = [
  { icon: Facebook, href: 'https://www.facebook.com/mudrakey', label: 'Facebook' },
  { icon: Instagram, href: 'https://www.instagram.com/mudrakey.financial?igsh=NWhqYTl3czhnamNs', label: 'Instagram' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/mudrakey-financial-3b5330229?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app', label: 'LinkedIn' },
];

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gradient-to-b from-indigo-400/50 border-t border-border">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full overflow-hidden shadow-indigo">
  <img
    src={logo}
    alt="Mudrakey Logo"
    className="w-full h-full object-contain"
  />
</div>
              <div>
                <h3 className="font-serif text-xl font-bold text-gradient-gold">MudraKey</h3>
                <p className="text-xs text-indigo-900">Finance Company Consultants</p>
              </div>
            </div>
            <p className="text-muted-foreground mb-6 max-w-sm leading-relaxed">
              Your trusted partner for wealth creation through strategic investments. 
              Building financial futures since 2014.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-gold hover:text-primary-foreground transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-serif font-bold text-black mb-6">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-blue-800 hover:text-gold transition-colors text-sm"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="font-serif font-bold text-black mb-6">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-blue-800 hover:text-gold transition-colors text-sm"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Strategies Links */}
          <div>
            <h4 className="font-serif font-bold text-black mb-6">Strategies</h4>
            <ul className="space-y-3">
              {footerLinks.strategies.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-blue-800 hover:text-gold transition-colors text-sm"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground text-center md:text-left">
            © {new Date().getFullYear()} MudraKey Finance Company Consultants. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <button className="text-sm text-muted-foreground hover:text-gold transition-colors">
              Privacy Policy
            </button>
            <button className="text-sm text-muted-foreground hover:text-gold transition-colors">
              Terms of Service
            </button>
            <motion.button
              onClick={scrollToTop}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="w-10 h-10 rounded-full bg-gold flex items-center justify-center text-primary-foreground"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-5 h-5" />
            </motion.button>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-8 p-4 bg-muted/30 rounded-xl">
          <p className="text-xs text-muted-foreground text-center leading-relaxed">
            <strong>Disclaimer:</strong> Investments are subject to market risks. Past performance is not indicative of future results. 
            Please read all related documents carefully before investing. The information provided is for educational purposes only 
            and should not be considered as financial advice.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
