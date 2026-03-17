import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { MapPin, Users, Clock, Handshake } from 'lucide-react';

const features = [
  {
    icon: MapPin,
    title: 'Pune Based',
    description: 'Proudly serving clients from our headquarter.',
  },
  {
    icon: Users,
    title: 'Personal Interaction',
    description: 'Face-to-face consultations for deeper understanding of your needs',
  },
  {
    icon: Clock,
    title: 'Experienced Team',
    description: '5+ years of combined experience in financial markets',
  },
  {
    icon: Handshake,
    title: 'Offline Consultation',
    description: 'Personal Investment Advice, Offline & One-to-One interaction.',
  },
];

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 relative overflow-hidden">
  
  {/* BACKGROUND */}
  <div className="absolute inset-0 bg-gradient-to-b from-white via-indigo/10 to-gold/10" />

  {/* CONTENT */}
  <div className="container mx-auto px-4 relative z-10" ref={ref}>
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1.6, ease: "easeOut" }}
      className="text-center mb-16"
    >
      <p className="text-gold font-medium mb-4 tracking-wider uppercase">
        About Us
      </p>

      <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
        Who We <span className="text-gradient-gold">Are</span>
      </h2>

      <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
        MudraKey Financial Consultant is a trusted investment consultation firm based in Pune,
        dedicated to helping individuals and families build wealth through strategic,
        risk-managed investments.
      </p>
    </motion.div>

    {/* CARDS */}
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
      {features.map((feature, index) => (
        <motion.div
  key={index}
  initial={{ opacity: 0, y: 20 }}
  animate={isInView ? { opacity: 1, y: 0 } : {}}
  transition={{
    duration: 0.8,
    ease: "easeOut",
    delay: index * 0.08
  }}
  className="group"
>

          <div
            className="
              h-full
              rounded-2xl p-8
              bg-gradient-to-br
              from-indigo-0
              via-white
              to-indigo-0
              border border-indigo-200/60
              hover:border-gold/50
              transition-all duration-300
              hover:shadow-gold
            "
          >
            <div
              className="
                w-14 h-14 rounded-xl
                bg-gold
                flex items-center justify-center
                mb-6
                group-hover:scale-110
                transition-transform duration-300
              "
            >
              <feature.icon className="w-7 h-7 text-primary-foreground" />
            </div>

            <h3 className="text-xl font-serif font-bold mb-3 text-indigo-950">
              {feature.title}
            </h3>

            <p className="text-indigo-800 leading-relaxed">
              {feature.description}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
</section>
  );
};

export default AboutSection;