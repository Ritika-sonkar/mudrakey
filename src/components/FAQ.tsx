import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Is MudraKey Finance a paid consulting company?",
    answer: "Yes, MudraKey Finance is a paid investment consulting and training firm. We charge a consultation fee for our personalized advisory services. Our fee structure is transparent and discussed upfront before any engagement.",
  },
  {
    question: "Is this company safe and legitimate?",
    answer: "Yes, MudraKey Finance is a legitimate investment consulting firm based in Pune. We are a registered business providing educational and advisory services. We never handle your money directly - we guide you to make informed decisions.",
  },
  {
    question: "Who should consider investing through your guidance?",
    answer: "Our services are ideal for individuals who are new to investing, want structured guidance, lack time to research investments, or want to improve their investment knowledge. We cater to both beginners and those looking to optimize their existing portfolios.",
  },
  {
    question: "Are returns guaranteed?",
    answer: "No, we do NOT guarantee any returns. Investment in securities markets is subject to market risks. Past performance is not indicative of future results. We provide guidance and education to help you make informed decisions, but all investments carry risk.",
  },
  {
    question: "What types of investments do you advise on?",
    answer: "We provide guidance on various investment options including Equity, Debt instruments, SIPs, Mutual Funds, Bonds, IPOs, and Commodities. The specific recommendations depend on your risk profile, goals, and investment horizon.",
  },
  {
    question: "How is your consultation different from online platforms?",
    answer: "We offer personalized, one-on-one offline consultations. Unlike automated platforms, we take time to understand your unique situation, explain concepts in simple terms, and provide ongoing support. You get a dedicated consultant who knows your financial journey.",
  },
];

const FAQSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="faq"
      className="relative py-24 bg-gradient-to-b from-indigo/10 via-white to-gold/10 overflow-hidden"
    >
      <div className="container mx-auto px-4" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
           <h1 className="font-serif text-xl font-bold text-gradient-gold">FAQ</h1>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6">
            Frequently Asked{" "}
            <span className="text-gradient-primary">Questions</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Find answers to common questions about our services and investment consultation.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card rounded-xl border border-border px-6 data-[state=open]:shadow-md transition-shadow"
              >
                <AccordionTrigger className="text-left font-medium text-foreground hover:text-primary py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;
