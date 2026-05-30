import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dr. Rajat Gupta | Clinical Excellence in Cardiology" },
      {
        name: "description",
        content:
          "Dr. Rajat Gupta — Padma Shri awarded Interventional Cardiologist at Medanta, Gurugram. Advanced heart care driven by precision, expertise and compassion.",
      },
      { property: "og:title", content: "Dr. Rajat Gupta | Clinical Excellence in Cardiology" },
      {
        property: "og:description",
        content: "Advanced heart care driven by precision, expertise and compassion.",
      },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Landing,
});

const IMG_DOCTOR =
  "https://lh3.googleusercontent.com/aida/ADBb0ugyJ_3olDHSFd1110YhLokaX3yYg2FYj_ma5B8F29cC7KdXeA-8uKc7vvPdhVeB1bPbyN-PPPBG601eUAJdlU4ScJ1F0YqIo1ndP1H0Q-C6xfgjhDwxfoULRPbUZXIVNqhrW5BgQW62HGJV3vovADKsJWIlztjIjUpC9jgc8RHHe4FBBocxqb2TugXIKBo9ELtosytkkB1pZ4rF4IkuGwRiJ-JCGIbiCoDX-bZ_ZYWoHMMfFvgT4r6BAA";
const IMG_CLINIC =
  "https://lh3.googleusercontent.com/aida/ADBb0ujOdq-P30Uk4Axht4j2aBhWCkTf-tJtOvXeoeuwtxwH-21Dq0zf8kKzrRdQ7Ut0X2KifPVFHNhqL95yg0lr8nN_qPPKOFhX57lxjDv1wBHoeeGTDT7GYuory_PRljldi9GAUFkFGNZvsJBhkP88hP9eNZGZ2E7tv1VJWHg8GaMqVrmAamLR5aEb7JnaTUuCfTGPtYRXtLgyyrZL4-ejWzd34nemR3mvMExct63RbGQ8MIceUSqX0loqQg";
const IMG_BG =
  "https://lh3.googleusercontent.com/aida/ADBb0uhO7-VnP3zE2wf4MpAEeQyeYN_mCXr8w4lj5kYQd4nm0vZqVGYJBKXTxuMeSO-qixNFaltLlS71U59Y3PZxdpywwQFRKNw_8MMoqL4zkEs4IE3DXUDQmGSWGLG4MpaTXeugjQbXLiuyTeiKHuirWt9BG5uMur1BzhVPvjoyV_2de_8mj45R11BaxCEA1oyOKWNTyvI9htCR02jjQ5k2-NfCLOfY1GgXjkrmr8mlWCiuQFNlrRbiqPP1";

const NAV = [
  { href: "#about", label: "About" },
  { href: "#expertise", label: "Expertise" },
  { href: "#diagnostics", label: "Diagnostics" },
  { href: "#why-choose-us", label: "Heart Care" },
  { href: "#media", label: "Media" },
  { href: "#contact", label: "Contact" },
];

const SPECIALIZATIONS = [
  { icon: "cardiology", title: "Percutaneous Mitra Clip Implantation" },
  { icon: "favorite", title: "Abdominal Aortic Aneurysm (AAA)" },
  { icon: "ecg_heart", title: "Coronary Angiography, Angioplasty & Stenting" },
  { icon: "monitor_heart", title: "Balloon Mitral Valvuloplasty (BMV)" },
];

const DIAGNOSTICS = [
  {
    icon: "monitor_heart",
    title: "Advanced ECG & 2D Echo",
    desc: "High-resolution electrical and structural mapping of the heart to detect arrhythmias, structural abnormalities, and subtle functional changes.",
  },
  {
    icon: "directions_run",
    title: "Treadmill Test (TMT)",
    desc: "Comprehensive stress testing to evaluate cardiovascular performance under exertion, critical for diagnosing ischemic heart disease.",
  },
  {
    icon: "watch",
    title: "Holter & ABPM",
    desc: "Continuous 24-48 hour ambulatory monitoring to capture transient arrhythmias and real-world blood pressure fluctuations.",
  },
];

function Icon({ name, className = "" }: { name: string; className?: string }) {
  return <span className={`material-symbols-outlined ${className}`}>{name}</span>;
}

function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Toaster richColors position="top-center" />
      <Nav />
      <Hero />
      <About />
      <Expertise />
      <WhyChooseUs />
      <BookingBanner />
      <MediaPress />
      <Diagnostics />
      <Contact />
      <Footer />
    </div>
  );
}

function Nav() {
  return (
    <nav className="fixed top-0 inset-x-0 z-50 glass-panel border-b border-border">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
        <div className="text-2xl font-display font-bold text-primary tracking-tight">
          Dr. Rajat Gupta
        </div>
        <div className="hidden md:flex items-center gap-8">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-sm font-semibold uppercase tracking-wider text-muted-foreground hover:text-primary transition-colors"
            >
              {n.label}
            </a>
          ))}
        </div>
        <Button asChild className="hidden md:inline-flex bg-primary hover:bg-primary/90 text-primary-foreground rounded-sm px-6 h-11">
          <a href="#contact">Book Appointment</a>
        </Button>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <header className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden">
      <div
        className="absolute inset-0 opacity-20 pointer-events-none bg-cover bg-center"
        style={{ backgroundImage: `url(${IMG_BG})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-transparent" />
      <div className="relative max-w-[1200px] mx-auto px-6 lg:px-10 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border border-border">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Trusted Cardiologist In Jaipur
            </span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight text-foreground">
            Advanced Heart Care Driven By{" "}
            <span className="text-primary">Precision</span>, Expertise &amp; Compassion
          </h1>
          <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
            Delivering world-class cardiological solutions tailored to your unique health profile.
            Experience the pinnacle of diagnostic accuracy and personalized treatment.
          </p>
          <div className="grid grid-cols-2 gap-4 pt-2">
            {[
              { icon: "verified", label: "15+ Years Clinical Experience" },
              { icon: "medical_services", label: "Advanced Diagnostics" },
              { icon: "favorite", label: "Patient-Centric Treatment" },
              { icon: "health_and_safety", label: "Affordable Healthcare" },
            ].map((b) => (
              <div key={b.label} className="flex items-center gap-3">
                <Icon name={b.icon} className="text-primary" />
                <span className="text-sm md:text-base text-muted-foreground">{b.label}</span>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-4 pt-4">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-sm h-14 px-8 shadow-lg">
              <a href="#contact">Book Consultation</a>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-sm h-14 px-8 glass-panel">
              <a href="tel:+919958872855" className="flex items-center gap-2">
                <Icon name="call" />
                <span>Call Now</span>
              </a>
            </Button>
          </div>
        </div>

        <div className="relative h-[500px] md:h-[600px] flex items-center justify-center">
          <div className="absolute inset-0 bg-primary/5 rounded-full blur-3xl" />
          <img
            src={IMG_DOCTOR}
            alt="Dr. Rajat Gupta, Interventional Cardiologist"
            className="relative z-10 w-[80%] h-[90%] object-cover rounded-xl shadow-2xl floating"
          />
          <div className="absolute bottom-6 -left-4 md:-left-10 z-20 glass-panel p-4 rounded-lg shadow-xl floating" style={{ animationDelay: "1s" }}>
            <div className="flex items-center gap-3">
              <div className="bg-primary/10 p-2 rounded-full">
                <Icon name="monitor_heart" className="text-primary" />
              </div>
              <div>
                <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Success Rate
                </div>
                <div className="font-display text-2xl font-bold text-foreground">99.8%</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-muted">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-16 items-center">
        <div className="relative group">
          <div className="absolute -inset-4 bg-card rounded-xl -rotate-2 transition-transform group-hover:rotate-0 duration-500" />
          <div className="relative rounded-xl overflow-hidden shadow-2xl">
            <img src={IMG_CLINIC} alt="Dr. Rajat Gupta clinic" className="w-full h-auto object-cover" />
          </div>
        </div>
        <div>
          <span className="text-primary font-semibold mb-2 block">About Us</span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
            Interventional Cardiologist Committed to Your Heart Health
          </h2>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            With advanced technology and expert care, we ensure the best heart treatments for a
            healthier life. Your heart's well-being is our priority.
          </p>
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-sm h-14 px-8 shadow-lg">
            <a href="#about">Read More</a>
          </Button>
        </div>
      </div>
    </section>
  );
}

function Expertise() {
  return (
    <section id="expertise" className="py-24 bg-background text-center">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
        <span className="text-primary font-semibold block mb-2">Our Expertise</span>
        <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-12">
          Specialization and Expertise
        </h2>
        <div className="flex items-center gap-4">
          <button className="hidden md:block text-primary" aria-label="Previous">
            <Icon name="chevron_left" className="text-3xl" />
          </button>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 w-full">
            {SPECIALIZATIONS.map((s, i) => (
              <div
                key={s.title}
                className={`flex flex-col items-center p-8 rounded-xl transition-all hover:shadow-lg ${
                  i === 2 ? "bg-accent" : "bg-muted"
                }`}
              >
                <Icon name={s.icon} className="!text-6xl text-primary mb-4" />
                <h3 className="font-display text-lg font-semibold text-foreground text-center leading-snug">
                  {s.title}
                </h3>
              </div>
            ))}
          </div>
          <button className="hidden md:block text-primary" aria-label="Next">
            <Icon name="chevron_right" className="text-3xl" />
          </button>
        </div>
        <div className="flex justify-center gap-2 mt-10 mb-10">
          {Array.from({ length: 9 }).map((_, i) => (
            <div
              key={i}
              className={`w-3 h-3 rounded-full ${i === 3 ? "bg-primary" : "bg-border"}`}
            />
          ))}
        </div>
        <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-sm h-12 px-8">
          <a href="#contact">Enquire Now</a>
        </Button>
      </div>
    </section>
  );
}

function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="py-24 bg-background">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10 text-center mb-16">
        <span className="text-primary font-semibold block mb-2">Why Choose Us</span>
        <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
          We Make Treatments Easy!
        </h2>
      </div>
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-8 items-stretch">
        <div className="relative min-h-[500px] rounded-xl overflow-hidden shadow-xl">
          <img src={IMG_DOCTOR} alt="Dr. Rajat Gupta" className="absolute inset-0 w-full h-full object-cover" />
        </div>
        <div className="bg-muted p-10 lg:p-14 flex flex-col justify-center rounded-xl">
          <h3 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
            Meet Dr. Rajat Gupta
          </h3>
          <p className="text-base text-muted-foreground mb-8 leading-relaxed">
            Dr. Rajat Gupta is a globally recognized Interventional Cardiologist, renowned for his
            pioneering work in advanced cardiac procedures and his unwavering commitment to patient
            care excellence.
          </p>
          <ul className="space-y-4 mb-10">
            {[
              { icon: "verified", text: "Awarded Padma Shri by the President of India" },
              { icon: "star", text: "Pioneer in TAVI and complex cardiac interventions" },
              { icon: "history_edu", text: "Over 20 years of clinical and surgical experience" },
            ].map((item) => (
              <li key={item.text} className="flex items-start gap-3">
                <Icon name={item.icon} className="text-primary" />
                <span className="text-foreground">{item.text}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-4">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-sm h-14 px-8 shadow-lg">
              <a href="#contact">Book an Appointment</a>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-sm h-14 px-8 border-primary text-primary hover:bg-primary hover:text-primary-foreground">
              <a href="#about">Know More</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function BookingBanner() {
  return (
    <section id="reserve" className="bg-card relative overflow-hidden">
      <div className="grid lg:grid-cols-2">
        <div className="p-12 lg:p-20 flex flex-col justify-center relative">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent" />
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-6 leading-tight relative">
            Book an Appointment &amp; Prioritize Your Heart Health!
          </h2>
          <p className="text-lg mb-4 relative">
            Looking for expert heart care without long waiting times?
          </p>
          <p className="text-lg mb-8 text-muted-foreground relative">
            Simply book your appointment, visit at the scheduled time, and receive top-quality
            cardiac care with priority access.
          </p>
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-sm h-14 px-10 w-max shadow-lg relative">
            <a href="#contact">Reserve My Slot!</a>
          </Button>
        </div>
        <div className="relative min-h-[400px] lg:min-h-full p-8 flex items-center justify-center">
          <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl">
            <img src={IMG_CLINIC} alt="Clinic interior" className="absolute inset-0 w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}

function MediaPress() {
  return (
    <section id="media" className="py-24 bg-muted">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10 text-center">
        <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-12">
          Media &amp; Press
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="rounded-xl overflow-hidden shadow-lg">
            <img src={IMG_CLINIC} alt="Event coverage" className="w-full h-72 object-cover" />
          </div>
          <div className="rounded-xl overflow-hidden shadow-lg">
            <img src={IMG_DOCTOR} alt="Recognition" className="w-full h-72 object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Diagnostics() {
  return (
    <section id="diagnostics" className="py-24 md:py-32 bg-background relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-5 bg-cover bg-center"
        style={{ backgroundImage: `url(${IMG_BG})` }}
      />
      <div className="relative max-w-[1200px] mx-auto px-6 lg:px-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-6">
            State-of-the-Art Diagnostics
          </h2>
          <p className="text-lg text-muted-foreground">
            Precision is paramount. We utilize advanced imaging and monitoring technology to provide
            definitive answers and formulate targeted treatment strategies.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {DIAGNOSTICS.map((d) => (
            <div
              key={d.title}
              className="glass-panel p-8 rounded-xl border-t-2 border-t-transparent hover:border-t-primary hover:shadow-xl transition-all duration-500 group"
            >
              <Icon name={d.icon} className="!text-5xl text-primary mb-6 block" />
              <h3 className="font-display text-xl font-semibold text-foreground mb-4 group-hover:text-primary transition-colors">
                {d.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">{d.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      toast.success("Consultation request received. We'll contact you shortly.");
      (e.target as HTMLFormElement).reset();
      setSubmitting(false);
    }, 600);
  }

  return (
    <section id="contact" className="py-24 md:py-32 bg-background relative">
      <div className="max-w-4xl mx-auto px-6 lg:px-10 relative">
        <div className="glass-panel p-8 md:p-12 rounded-2xl shadow-2xl border border-border">
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
              Request a Consultation
            </h2>
            <p className="text-muted-foreground">
              Prioritize your heart health. Schedule an appointment with Dr. Gupta today.
            </p>
          </div>
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" name="name" placeholder="John Doe" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" name="phone" type="tel" placeholder="+91 98765 43210" required />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="date">Preferred Date</Label>
              <Input id="date" name="date" type="date" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="reason">Reason for Visit (Optional)</Label>
              <Textarea
                id="reason"
                name="reason"
                rows={3}
                placeholder="Briefly describe your symptoms or reason for visit..."
              />
            </div>
            <div className="pt-4 flex flex-col sm:flex-row gap-4">
              <Button
                type="submit"
                disabled={submitting}
                className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground rounded-sm h-14 shadow-lg"
              >
                {submitting ? "Sending..." : "Schedule Consultation"}
              </Button>
              <Button
                asChild
                type="button"
                className="flex-1 rounded-sm h-14 shadow-lg bg-[#25D366] hover:bg-[#128C7E] text-white"
              >
                <a
                  href="https://wa.me/919958872855"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2"
                >
                  <Icon name="chat" />
                  <span>WhatsApp Us</span>
                </a>
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="w-full">
      <div className="bg-card py-6 px-6 lg:px-10 border-y border-border">
        <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-background rounded-full flex items-center justify-center border border-border">
                <Icon name="call" className="text-primary" />
              </div>
              <div className="text-sm font-semibold text-foreground">
                <div>Contact Us</div>
                <div>+91 99588 72855,</div>
                <div>+91 97172 89363</div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-background rounded-full flex items-center justify-center border border-border">
                <Icon name="location_on" className="text-primary" />
              </div>
              <div className="text-sm font-semibold text-foreground">
                <div>Medanta- The Medicity</div>
                <div>Gurugram, Haryana</div>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm font-semibold text-foreground">Schedule an Appointment</span>
            <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-sm">
              <a href="#contact">Schedule Now</a>
            </Button>
          </div>
        </div>
      </div>

      <div className="bg-background py-16 px-6 lg:px-10">
        <div className="max-w-[1200px] mx-auto grid md:grid-cols-4 gap-12">
          <div className="space-y-6">
            <div>
              <div className="font-display text-2xl italic font-semibold text-foreground">
                Dr. Rajat Gupta
              </div>
              <div className="text-sm text-primary italic">Padma Shri</div>
              <div className="text-sm font-semibold text-foreground">
                Interventional Cardiologist
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Dr. Rajat Gupta is a leading Indian Cardiologist and Chairman of Interventional
              Cardiology at Medanta Medicity, Gurgaon, India.
            </p>
            <div className="flex gap-3">
              {["facebook", "photo_camera", "smart_display"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="w-10 h-10 bg-muted rounded-sm flex items-center justify-center text-primary hover:bg-accent transition-colors"
                  aria-label={s}
                >
                  <Icon name={s} />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              {["About Us", "Appointments", "Expertise", "Treatments", "Contact Us"].map((l) => (
                <li key={l}>
                  <a href="#" className="hover:text-primary transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-6">Services</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              {[
                "Acute MI Angioplasty",
                "Percutaneous Mitral Valve Replacement (TMVR)",
                "Percutaneous Aortic Valve Replacement (TAVI)",
                "Percutaneous Mitra Clip Implantation",
                "Abdominal Aortic Aneurysm (AAA)",
                "Carotid & Renal Angiography & Stenting (PTA)",
                "Balloon Mitral Valvuloplasty (BMV)",
                "Coronary Angiography, Angioplasty & Stenting",
              ].map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-6">Business Hours</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              {[
                "Monday : 11.00 – 09.00",
                "Tuesday : 11.00 – 09.00",
                "Wednesday : 11.00 – 09.00",
                "Thursday : 11.00 – 09.00",
                "Friday : 11.00 – 09.00",
                "Saturday : 11.00 – 09.00",
                "Sunday – Closed",
              ].map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="max-w-[1200px] mx-auto mt-12 pt-8 border-t border-border text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Dr. Rajat Gupta. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
