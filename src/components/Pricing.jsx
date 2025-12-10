import { motion } from "framer-motion";
import Button from "./ui/Button";

export default function Pricing() {
  const plans = [
    {
      title: "Starter",
      price: "₹499",
      perks: ["Core Features", "Basic Support"],
      highlight: false,
    },
    {
      title: "Pro",
      price: "₹1499",
      perks: ["All Starter Features", "Future Studio", "AI Tools", "Priority Support"],
      highlight: true,
    },
    {
      title: "Enterprise",
      price: "Contact Us",
      perks: ["Custom Solutions", "Team Training", "24/7 Support"],
      highlight: false,
    },
  ];

  return (
    <section id="pricing" className="py-28 relative">
      {/* glow */}
      <div className="absolute inset-0 flex justify-center pointer-events-none">
        <div className="w-[650px] h-[650px] bg-blue-500/15 blur-[200px] rounded-full"></div>
      </div>

      <div className="max-w-6xl mx-auto px-6 text-center relative z-10">
        <h2 className="text-4xl font-bold text-main mb-14">Pricing</h2>

        <div className="grid md:grid-cols-3 gap-10">
          {plans.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className={`p-8 rounded-3xl backdrop-blur-xl border shadow-xl
                ${p.highlight 
                  ? "bg-gradient-to-br from-purple-600/15 to-blue-500/15 border-white/20" 
                  : "bg-white/6 border-white/10"}
              `}
            >
              <h3 className="text-2xl font-semibold text-main">{p.title}</h3>
              <div className="text-4xl font-bold text-main mt-4">{p.price}</div>

              <ul className="mt-6 text-main/70 text-sm space-y-2">
                {p.perks.map((perk, idx) => (
                  <li key={idx}>• {perk}</li>
                ))}
              </ul>

              <Button
                variant={p.highlight ? "primary" : "outline"}
                className="w-full mt-8"
              >
                {p.highlight ? "Get Pro" : "Choose"}
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
