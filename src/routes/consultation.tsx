import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/consultation")({
  head: () => ({
    meta: [
      { title: "Request a Consultation | Dr. Rajat Gupta" },
      {
        name: "description",
        content:
          "Schedule a cardiology consultation with Dr. Rajat Gupta — Padma Shri awarded Interventional Cardiologist at Medanta, Gurugram.",
      },
      { property: "og:title", content: "Request a Consultation | Dr. Rajat Gupta" },
      {
        property: "og:description",
        content: "Book an appointment for advanced, precision heart care.",
      },
    ],
  }),
  component: ConsultationPage,
});

function Icon({ name, className = "" }: { name: string; className?: string }) {
  return <span className={`material-symbols-outlined ${className}`}>{name}</span>;
}

function ConsultationPage() {
  const navigate = useNavigate();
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
    <div className="min-h-screen bg-background text-foreground animate-page-in">
      <Toaster richColors position="top-center" />
      <header className="border-b border-border bg-card/60 backdrop-blur">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
          <Link
            to="/"
            className="text-2xl font-display font-bold text-primary tracking-tight hover-lift inline-block"
          >
            Dr. Rajat Gupta
          </Link>
          <Button
            variant="ghost"
            onClick={() => navigate({ to: "/" })}
            className="rounded-sm"
          >
            <Icon name="arrow_back" className="mr-2" />
            Back to Home
          </Button>
        </div>
      </header>

      <section className="py-16 md:py-24 relative">
        <div className="max-w-4xl mx-auto px-6 lg:px-10">
          <div className="glass-panel p-8 md:p-12 rounded-2xl shadow-2xl border border-border reveal-scale">
            <div className="text-center mb-10">
              <span className="text-primary font-semibold mb-3 block uppercase tracking-wider text-sm">
                Appointment
              </span>
              <h1 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
                Request a Consultation
              </h1>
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
                  className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground rounded-sm h-14 shadow-lg btn-shine"
                >
                  {submitting ? "Sending..." : "Schedule Consultation"}
                </Button>
                <Button
                  asChild
                  type="button"
                  className="flex-1 rounded-sm h-14 shadow-lg bg-[#25D366] hover:bg-[#128C7E] text-white btn-shine"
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
    </div>
  );
}
