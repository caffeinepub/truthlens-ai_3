import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";

function AnimatedCounter({
  target,
  suffix = "",
  prefix = "",
}: { target: number; suffix?: string; prefix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const duration = 2000;
    const start = Date.now();
    const tick = () => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(tick);
      else setCount(target);
    };
    requestAnimationFrame(tick);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export function ImpactStats() {
  const stats = [
    {
      prefix: "",
      target: 10,
      suffix: "M+",
      label: "Articles Analyzed",
      sub: "and counting",
    },
    {
      prefix: "",
      target: 98,
      suffix: ".7%",
      label: "Accuracy Rate",
      sub: "verified by auditors",
    },
    {
      prefix: "",
      target: 150,
      suffix: "+",
      label: "Fact Sources",
      sub: "globally integrated",
    },
    {
      prefix: "",
      target: 50,
      suffix: "+",
      label: "Countries",
      sub: "worldwide coverage",
    },
  ];

  return (
    <section
      className="relative py-24 px-4 sm:px-6 overflow-hidden"
      data-ocid="impact.section"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(99,102,241,0.07) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="font-display text-4xl sm:text-5xl font-black mb-4">
            Global <span className="gradient-text">Impact</span>
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            TruthLens is helping millions navigate the information age with
            confidence.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card rounded-2xl p-6 text-center border border-border hover:border-primary/30 transition-colors"
            >
              <div className="font-display text-4xl sm:text-5xl font-black gradient-text mb-2">
                <AnimatedCounter
                  target={s.target}
                  suffix={s.suffix}
                  prefix={s.prefix}
                />
              </div>
              <div className="font-semibold text-foreground text-sm mb-1">
                {s.label}
              </div>
              <div className="text-xs text-muted-foreground">{s.sub}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
