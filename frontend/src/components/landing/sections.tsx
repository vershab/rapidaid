"use client";

import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/motion";
import { Card, CardContent } from "@/components/ui/card";
import {
  Zap, Navigation, Brain, Shield, BarChart3, Users,
  Siren, Building2, Truck, Radio, Clock, Heart,
} from "lucide-react";

const features = [
  { icon: Siren, title: "One-Tap SOS", desc: "Instant emergency alerts with AI severity assessment and automatic dispatch." },
  { icon: Navigation, title: "Live GPS Tracking", desc: "Real-time ambulance tracking with optimized routes and traffic avoidance." },
  { icon: Brain, title: "AI Triage", desc: "Machine learning predicts severity and recommends the best hospital in seconds." },
  { icon: Shield, title: "Green Corridor", desc: "Police-coordinated traffic clearance for uninterrupted emergency passage." },
  { icon: BarChart3, title: "Analytics Dashboard", desc: "Enterprise-grade insights for response times, demand forecasting, and hotspots." },
  { icon: Users, title: "Multi-Stakeholder", desc: "Unified platform for patients, drivers, hospitals, police, and administrators." },
];

const steps = [
  { step: "01", title: "Patient Triggers SOS", desc: "One tap sends location, symptoms, and medical history to the system.", icon: Heart },
  { step: "02", title: "AI Assesses Severity", desc: "AI engine analyzes symptoms and assigns priority level instantly.", icon: Brain },
  { step: "03", title: "Ambulance Dispatched", desc: "Nearest available driver receives alert with optimized route.", icon: Truck },
  { step: "04", title: "Hospital Prepared", desc: "Receiving hospital gets patient info and prepares resources.", icon: Building2 },
  { step: "05", title: "Green Corridor Active", desc: "Police clear traffic routes for fastest possible transit.", icon: Radio },
  { step: "06", title: "Patient Arrives", desc: "Seamless handoff with full medical history and triage data.", icon: Clock },
];

const testimonials = [
  { name: "Dr. Sarah Chen", role: "Emergency Director, Metro General", quote: "RapidAid reduced our door-to-treatment time by 40%. The AI triage alone has been transformative." },
  { name: "Raj Patel", role: "Ambulance Driver, 8 years", quote: "The real-time navigation and hospital bed availability features save precious minutes every shift." },
  { name: "Commissioner James Wright", role: "City Traffic Police", quote: "Green corridor coordination through RapidAid has made emergency response smoother than ever." },
];

const faqs = [
  { q: "How fast is the emergency response?", a: "Our AI-powered dispatch system achieves an average response time of under 45 seconds from SOS trigger to ambulance dispatch." },
  { q: "Is my medical data secure?", a: "Yes. RapidAid uses end-to-end encryption and is HIPAA-compliant. Your data is never shared without consent." },
  { q: "Which cities is RapidAid available in?", a: "RapidAid is currently deployed in 50+ cities across India, with rapid expansion planned." },
  { q: "How does the AI triage work?", a: "Our ML models analyze symptoms, vital signs, and medical history to predict severity and recommend optimal care pathways." },
  { q: "Can hospitals integrate with existing systems?", a: "Yes. RapidAid offers API integrations with major EMR/EHR systems for seamless data flow." },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn className="text-center mb-16">
          <p className="text-sm font-medium text-primary mb-2">Platform Features</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Built for Life-Critical Moments</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Every feature is designed to shave seconds off response times when every moment counts.
          </p>
        </FadeIn>

        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <StaggerItem key={f.title}>
              <Card className="group hover:shadow-lg hover:border-primary/30 transition-all duration-300 h-full">
                <CardContent className="p-6">
                  <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <f.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
                  <p className="text-sm text-muted-foreground">{f.desc}</p>
                </CardContent>
              </Card>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn className="text-center mb-16">
          <p className="text-sm font-medium text-primary mb-2">Emergency Process</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">How RapidAid Works</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            From SOS to hospital arrival — a seamless, AI-orchestrated emergency response pipeline.
          </p>
        </FadeIn>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((s, i) => (
            <FadeIn key={s.step} delay={i * 0.1}>
              <div className="glass-card rounded-xl p-6 relative">
                <span className="text-4xl font-bold text-primary/10 absolute top-4 right-4">{s.step}</span>
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <s.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AIFeaturesSection() {
  return (
    <section id="ai" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <FadeIn>
            <p className="text-sm font-medium text-primary mb-2">AI-Powered Intelligence</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Smart Emergency Response</h2>
            <div className="space-y-4">
              {[
                { title: "Severity Prediction", desc: "ML models analyze symptoms with 94% accuracy" },
                { title: "Hospital Recommendation", desc: "AI selects optimal facility based on specialty and capacity" },
                { title: "Demand Forecasting", desc: "Predict emergency hotspots before they happen" },
                { title: "ETA Optimization", desc: "Dynamic routing with real-time traffic intelligence" },
              ].map((item) => (
                <div key={item.title} className="flex gap-3">
                  <div className="h-2 w-2 rounded-full bg-medical mt-2 shrink-0" />
                  <div>
                    <p className="font-medium">{item.title}</p>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="glass-card rounded-2xl p-8 gradient-hero">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Severity Accuracy", value: "94%" },
                  { label: "Response Improvement", value: "40%" },
                  { label: "Hospitals Connected", value: "500+" },
                  { label: "Daily Emergencies", value: "2.4K" },
                ].map((s) => (
                  <div key={s.label} className="glass rounded-xl p-4 text-center">
                    <p className="text-2xl font-bold text-white">{s.value}</p>
                    <p className="text-xs text-white/60 mt-1">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

export function TestimonialsSection() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Trusted by Emergency Professionals</h2>
        </FadeIn>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <FadeIn key={t.name} delay={i * 0.1}>
              <Card className="h-full">
                <CardContent className="p-6">
                  <p className="text-sm text-muted-foreground mb-4 italic">&ldquo;{t.quote}&rdquo;</p>
                  <div>
                    <p className="font-semibold text-sm">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </CardContent>
              </Card>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FAQSection() {
  return (
    <section id="faq" className="py-24 bg-background">
      <div className="max-w-3xl mx-auto px-6">
        <FadeIn className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
        </FadeIn>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <FadeIn key={faq.q} delay={i * 0.05}>
              <details className="glass-card rounded-xl group">
                <summary className="p-5 cursor-pointer font-medium flex items-center justify-between">
                  {faq.q}
                  <Zap className="h-4 w-4 text-primary shrink-0 ml-4 group-open:rotate-180 transition-transform" />
                </summary>
                <div className="px-5 pb-5 text-sm text-muted-foreground">{faq.a}</div>
              </details>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <section id="contact" className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <FadeIn>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Transform Emergency Response?</h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Join hospitals, ambulance services, and municipalities already using RapidAid.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="mailto:contact@rapidaid.com" className="text-primary hover:underline">contact@rapidaid.com</a>
            <span className="text-muted-foreground">|</span>
            <a href="tel:+9118001234567" className="text-primary hover:underline">1-800-RAPID-AID</a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

export function LandingFooter() {
  return (
    <footer className="border-t border-border py-16 bg-card">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="h-8 w-8 rounded-lg gradient-emergency flex items-center justify-center">
                <Siren className="h-3.5 w-3.5 text-white" />
              </div>
              <span className="font-bold">RapidAid</span>
            </div>
            <p className="text-sm text-muted-foreground">Every Second Can Save a Life</p>
          </div>
          {[
            { title: "Product", links: ["Features", "AI Engine", "Integrations", "Pricing"] },
            { title: "Company", links: ["About", "Careers", "Blog", "Press"] },
            { title: "Legal", links: ["Privacy", "Terms", "HIPAA", "Security"] },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="font-semibold text-sm mb-4">{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} RapidAid. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
