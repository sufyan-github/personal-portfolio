import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ShieldAlert, Cpu, Eye, Activity, Sparkles, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

const ThesisSpotlight: React.FC = () => {
  return (
    <section id="thesis" className="py-12 md:py-20 relative overflow-hidden bg-gradient-to-b from-background via-card/40 to-background">
      {/* Decorative subtle ambient lights */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-80 h-80 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-80 h-80 bg-accent/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8 md:mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-semibold text-primary uppercase tracking-wider mb-4">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            Undergraduate Capstone Thesis · RUET
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-display gradient-text mb-4">
            Network Intrusion Detection & Adversarial Robustness
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg">
            Engineering robust deep-learning defenses against adversarial attacks with interpretable SHAP explainability.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="max-w-5xl mx-auto"
        >
          <Card className="bg-card/70 backdrop-blur-xl border border-primary/30 shadow-2xl rounded-2xl overflow-hidden hover:border-primary/50 transition-all">
            <div className="p-6 md:p-10">
              {/* Header metadata row */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-border/60 mb-6">
                <div>
                  <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Department of CSE · RUET</span>
                  <h3 className="text-2xl md:text-3xl font-bold text-foreground mt-1">
                    CNN-BiLSTM NIDS with Adversarial Defense & XAI
                  </h3>
                  <p className="text-sm text-muted-foreground mt-2">
                    Supervisor: <span className="font-medium text-foreground">Md. Azmain Yakin Srizon</span>, Assistant Professor, Department of CSE, RUET
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="bg-primary/10 text-primary border-primary/30 px-3 py-1 text-xs">
                    Completed 2025 – 2026
                  </Badge>
                  <Badge variant="secondary" className="px-3 py-1 text-xs">
                    Degree Requirement
                  </Badge>
                </div>
              </div>

              {/* Core 3-column architecture breakdown */}
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                {/* Pillar 1 */}
                <div className="p-5 rounded-xl bg-background/60 border border-border/70 flex flex-col justify-between">
                  <div>
                    <div className="h-10 w-10 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-500 mb-3 border border-blue-500/20">
                      <Cpu className="h-5 w-5" />
                    </div>
                    <h4 className="font-semibold text-foreground text-base mb-1.5">Hybrid CNN-BiLSTM Architecture</h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Extracts spatial features from network flow packet matrices via CNN layers while BiLSTM units capture sequential temporal dependencies across communication packets.
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-border/50 text-[11px] font-mono text-primary">
                    PyTorch · Temporal & Spatial Fusion
                  </div>
                </div>

                {/* Pillar 2 */}
                <div className="p-5 rounded-xl bg-background/60 border border-border/70 flex flex-col justify-between">
                  <div>
                    <div className="h-10 w-10 rounded-lg bg-red-500/10 flex items-center justify-center text-red-500 mb-3 border border-red-500/20">
                      <ShieldAlert className="h-5 w-5" />
                    </div>
                    <h4 className="font-semibold text-foreground text-base mb-1.5">Adversarial Stress Testing</h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Benchmarked detection degradation and evasion limits using IBM ART against gradient-based adversarial attack regimes: FGSM, PGD, and Carlini & Wagner (C&W).
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-border/50 text-[11px] font-mono text-red-400">
                    FGSM · PGD · C&W · IBM ART
                  </div>
                </div>

                {/* Pillar 3 */}
                <div className="p-5 rounded-xl bg-background/60 border border-border/70 flex flex-col justify-between">
                  <div>
                    <div className="h-10 w-10 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-500 mb-3 border border-emerald-500/20">
                      <Eye className="h-5 w-5" />
                    </div>
                    <h4 className="font-semibold text-foreground text-base mb-1.5">XAI & Interactive Visualizer</h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Connected model internals to human-interpretable outputs using SHAP (SHapley Additive exPlanations) and built an interactive visualizer demo web application.
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-border/50 text-[11px] font-mono text-emerald-400">
                    SHAP · Decision Attribution · Visualizer
                  </div>
                </div>
              </div>

              {/* Research contribution bullet list */}
              <div className="space-y-2.5 mb-8 p-5 rounded-xl bg-muted/20 border border-border/50">
                <h4 className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <Activity className="h-4 w-4 text-primary" />
                  Key Research & Engineering Outcomes
                </h4>
                <ul className="grid sm:grid-cols-2 gap-3 text-xs text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-0.5">•</span>
                    <span>Quantified intrusion classification degradation under targeted perturbation budgets.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-0.5">•</span>
                    <span>Demonstrated spatial-temporal feature stability compared to vanilla baseline ML classifiers.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-0.5">•</span>
                    <span>Identified top network flow features exploited by adversarial perturbations through SHAP values.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-0.5">•</span>
                    <span>Shipped an interactive dashboard allowing security analysts to simulate perturbations live.</span>
                  </li>
                </ul>
              </div>

              {/* Footer CTA and tags */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-border/60">
                <div className="flex flex-wrap gap-2">
                  {["Deep Learning", "Network Security", "PyTorch", "Adversarial Robustness", "SHAP", "IBM ART"].map((tag) => (
                    <span key={tag} className="px-2.5 py-1 text-xs rounded-md bg-muted/60 text-muted-foreground border border-border">
                      {tag}
                    </span>
                  ))}
                </div>
                <Button asChild variant="outline" size="sm" className="glow-border">
                  <a href="https://github.com/sufyan-github" target="_blank" rel="noreferrer">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    View Research Repository
                  </a>
                </Button>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default ThesisSpotlight;
