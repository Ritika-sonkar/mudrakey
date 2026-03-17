import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-120px" });

  return (
      
    <section
      id="contact"
      className="relative py-24 bg-gradient-to-b from-gold/10 via-white to-indigo/10 overflow-hidden"
    >
      <div className="container mx-auto px-4" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
           <h1 className="font-serif text-2xl font-bold text-gradient-gold">Contact Us</h1>

          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6">
            Get In{" "}
            <span className="text-gradient-primary">Touch</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Visit our office or reach out to us. We're here to help you start your investment journey.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Address Card */}
            <div className="bg-card rounded-2xl border border-border p-6 flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-accent-foreground" />
              </div>
              <div>
                <h3 className="font-semibold text-lg text-foreground mb-1">Office Address</h3>
                <p className="text-muted-foreground">
                  Office No. 325, Sterling Centre,<br />
                  MG Road, Pune – 411001<br />
                  Maharashtra, India
                </p>
              </div>
            </div>

            {/* Phone Card */}
            <div className="bg-card rounded-2xl border border-border p-6 flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-accent flex items-center justify-center flex-shrink-0">
                <Phone className="w-6 h-6 text-accent-foreground" />
              </div>
              <div>
                <h3 className="font-semibold text-lg text-foreground mb-1">Phone Number</h3>
                <a href="tel:8948765433" className="text-muted-foreground hover:text-primary transition-colors">
                  +91 8888882645
                </a>
              </div>
            </div>

            {/* Email Card */}
            <div className="bg-card rounded-2xl border border-border p-6 flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center flex-shrink-0">
                <Mail className="w-6 h-6 text-accent-foreground" />
              </div>
              <div>
                <h3 className="font-semibold text-lg text-foreground mb-1">Email Address</h3>
                <a href="mailto:kaushal.yadav1998@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">
                  kaushal.yadav1998@gmail.com
                </a>
              </div>
            </div>

            {/* Hours Card */}
            <div className="bg-card rounded-2xl border border-border p-6 flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-accent flex items-center justify-center flex-shrink-0">
                <Clock className="w-6 h-6 text-accent-foreground" />
              </div>
              <div>
                <h3 className="font-semibold text-lg text-foreground mb-1">Office Hours</h3>
                <p className="text-muted-foreground">
                  Monday - Friday: 9:00 AM - 6:00 PM<br />
                  Saturday & Sunday: Closed
                </p>
              </div>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="rounded-2xl overflow-hidden border border-border shadow-lg h-[400px] lg:h-full min-h-[400px]"
          >
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.2536315989487!2d73.87656597497567!3d18.51734608257827!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c08f4a3d7b7b%3A0x8a0b0b0b0b0b0b0b!2sMG%20Road%2C%20Pune%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="MudraKey Finance Office Location"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
