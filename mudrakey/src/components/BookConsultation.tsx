import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Calendar, Send, CheckCircle } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { useToast } from "@/hooks/use-toast";

const BookConsultation = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-120px" });
  const { toast } = useToast();

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    age: "",
    gender: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    setIsSubmitted(true);
    toast({
      title: "Consultation Booked",
      description: "Our team will contact you within 24 hours.",
    });

    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: "", email: "", phone: "", age: "", gender: "" });
    }, 3000);
  };

  return (
    <section
      id="book"
      className="relative py-24 bg-gradient-to-b from-gold/10 via-white to-indigo/10 overflow-hidden"
    >
      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        <div className="max-w-4xl mx-auto">
          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <p className="text-gold font-medium mb-4 tracking-widest uppercase">
              Get Started
            </p>

            <h2 className="text-4xl md:text-5xl font-serif font-bold text-indigo-900 mb-6">
              Book Your <span className="text-gold">Consultation</span>
            </h2>

            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Take the first step towards financial clarity with a free,
              personalized consultation.
            </p>
          </motion.div>

          {/* Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-white border border-indigo/20 rounded-2xl p-8 md:p-12 shadow-sm">
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-14"
                >
                  <div className="w-20 h-20 rounded-full bg-green-500/15 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-10 h-10 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-indigo-900 mb-2">
                    Thank You!
                  </h3>
                  <p className="text-slate-600">
                    Your consultation request has been received. We’ll connect
                    with you shortly.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label className="text-indigo-900">
                        Full Name *
                      </Label>
                      <Input
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        required
                        placeholder="Your full name"
                        className="mt-2 bg-indigo/5 border-indigo/20 focus:border-gold"
                      />
                    </div>

                    <div>
                      <Label className="text-indigo-900">
                        Email Address *
                      </Label>
                      <Input
                        type="email"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        required
                        placeholder="you@example.com"
                        className="mt-2 bg-indigo/5 border-indigo/20 focus:border-gold"
                      />
                    </div>

                    <div>
                      <Label className="text-indigo-900">
                        Phone Number *
                      </Label>
                      <Input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        required
                        placeholder="+91 XXXXX XXXXX"
                        className="mt-2 bg-indigo/5 border-indigo/20 focus:border-gold"
                      />
                    </div>

                    <div>
                      <Label className="text-indigo-900">
                        Age *
                      </Label>
                      <Input
                        type="number"
                        value={formData.age}
                        onChange={(e) =>
                          setFormData({ ...formData, age: e.target.value })
                        }
                        required
                        min="18"
                        max="100"
                        placeholder="Your age"
                        className="mt-2 bg-indigo/5 border-indigo/20 focus:border-gold"
                      />
                    </div>
                  </div>

                  <div>
                    <Label className="text-indigo-900">
                      Gender *
                    </Label>
                    <Select
                      onValueChange={(value) =>
                        setFormData({ ...formData, gender: value })
                      }
                      required
                    >
                      <SelectTrigger className="mt-2 bg-indigo/5 border-indigo/20 focus:border-gold">
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                      <SelectContent className="bg-white border-indigo/20">
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                        <SelectItem value="prefer-not">Prefer not to say</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Button variant="gold" size="xl" className="w-full">
                    <Calendar className="w-5 h-5" />
                    Book Free Consultation
                    <Send className="w-5 h-5" />
                  </Button>

                  <p className="text-center text-sm text-slate-500">
                    Your information is 100% confidential. No spam. No pressure.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BookConsultation;
