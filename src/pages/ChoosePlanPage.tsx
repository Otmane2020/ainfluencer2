import { useEffect, useState } from "react";
import { useNavigate } from "@/lib/router-compat";
import { motion } from "framer-motion";
import { CreditCard, LogOut, Lock, RefreshCw, Sparkles, Zap } from "lucide-react";
import { PricingPacks } from "@/components/PricingPacks";
import { useSubscription } from "@/hooks/useSubscription";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { SEOHead } from "@/components/seo/SEOHead";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const SHOWCASE = [
  { src: "/showcase/kling-product.png", alt: "AI generated product visual of a packaged product" },
  { src: "/showcase/kling-jewelry.png", alt: "AI generated jewelry product visual" },
  { src: "/showcase/kling-cinematic.png", alt: "Cinematic AI product motion frame" },
  { src: "/showcase/kling-lifestyle.png", alt: "Lifestyle AI product visual" },
];

const REASSURANCE = [
  { icon: Lock, label: "Secure payment", detail: "Card, Apple Pay and Google Pay" },
  { icon: Zap, label: "Instant access", detail: "Studio unlocks right after payment" },
  { icon: RefreshCw, label: "Cancel anytime", detail: "Manage or stop in one click" },
  { icon: CreditCard, label: "No hidden fees", detail: "Credit cost shown before each render" },
];

const FAQ = [
  {
    q: "What can I create with my credits?",
    a: "Product motion clips, product visuals and AI voiceovers. Every generation shows its exact credit cost before you confirm, so nothing is spent by surprise.",
  },
  {
    q: "Can I change or cancel my plan later?",
    a: "Yes. You can upgrade, downgrade or cancel at any moment from your settings. Your plan stays active until the end of the period you already paid for.",
  },
  {
    q: "What happens right after I pay?",
    a: "Your credits are added immediately and the studio opens. You can upload a product photo and create your first clip within a minute.",
  },
  {
    q: "Do unused credits roll over?",
    a: "Credits refresh with each monthly renewal. If you need more before renewal, you can top up with a one-off credit pack at any time.",
  },
];

const ChoosePlanPage = () => {
  const navigate = useNavigate();
  const { isSubscribed, isLoading } = useSubscription();
  const { user, signOut, isLoading: isAuthLoading } = useAuth();
  const [forceShow, setForceShow] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => setForceShow(true), 5000);
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    if (!isLoading && isSubscribed) navigate("/dashboard", { replace: true });
  }, [isLoading, isSubscribed, navigate]);

  useEffect(() => {
    if (!isAuthLoading && !user) navigate("/auth", { replace: true });
  }, [user, isAuthLoading, navigate]);

  const handleSignOut = async () => {
    await signOut();
    navigate("/auth");
  };

  if (!forceShow && (isAuthLoading || !user)) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-3">
          <div className="h-10 w-10 animate-pulse overflow-hidden rounded-xl">
            <img src="/logo.png" alt="ClipMotion" className="h-full w-full object-contain" />
          </div>
          <p className="text-sm text-muted-foreground">Loading your plans…</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <SEOHead
        title="Choose Your ClipMotion Plan – AI Product Motion Studio"
        description="Unlock the ClipMotion studio: monthly credits for AI product motion clips, product visuals and voiceovers. Secure payment, cancel anytime."
        canonical="/choose-plan"
      />
      <div className="flex min-h-screen flex-col bg-background">
        <header className="flex items-center justify-between border-b border-border px-4 py-4 md:px-6">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 overflow-hidden rounded-xl">
              <img src="/logo.png" alt="ClipMotion" className="h-full w-full object-contain" />
            </div>
            <div>
              <span className="font-display text-xl font-bold text-gradient">ClipMotion</span>
              <p className="text-[11px] text-muted-foreground">Product Motion Studio</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={handleSignOut} className="text-muted-foreground">
            <LogOut className="mr-2 h-4 w-4" /> Sign Out
          </Button>
        </header>

        <main className="flex-1 px-4 py-10 md:py-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto w-full max-w-6xl space-y-12"
          >
            <section className="mx-auto max-w-2xl space-y-4 text-center">
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
                <Sparkles className="h-4 w-4" /> Your account is ready
              </div>
              <h1 className="font-display text-4xl font-bold md:text-5xl">
                One last step: unlock your studio
              </h1>
              <p className="text-lg leading-8 text-muted-foreground">
                Turn a single product photo into scroll-stopping motion clips and visuals. Pick the
                monthly volume that fits you — you can change it whenever you want.
              </p>
            </section>

            <section aria-label="Examples made with ClipMotion" className="space-y-3">
              <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                {SHOWCASE.map((item) => (
                  <div
                    key={item.src}
                    className="overflow-hidden rounded-2xl border border-border bg-card"
                  >
                    <img
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                      className="aspect-[4/5] w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                ))}
              </div>
              <p className="text-center text-xs text-muted-foreground">
                Real outputs created in the ClipMotion studio from a single product photo.
              </p>
            </section>

            <section className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {REASSURANCE.map((item) => (
                <div
                  key={item.label}
                  className="flex items-start gap-3 rounded-2xl border border-border bg-card p-4"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                    <item.icon className="h-4 w-4 text-primary" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold">{item.label}</p>
                    <p className="text-xs leading-5 text-muted-foreground">{item.detail}</p>
                  </div>
                </div>
              ))}
            </section>

            <section id="plans" className="space-y-6">
              <h2 className="text-center font-display text-2xl font-bold md:text-3xl">
                Choose your monthly creative volume
              </h2>
              <PricingPacks showFlashSale={false} />
            </section>

            <section className="mx-auto max-w-2xl">
              <h2 className="mb-4 text-center font-display text-2xl font-bold">
                Questions before you start
              </h2>
              <Accordion type="single" collapsible className="w-full">
                {FAQ.map((item, index) => (
                  <AccordionItem key={item.q} value={`faq-${index}`}>
                    <AccordionTrigger className="text-left text-sm font-semibold">
                      {item.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-sm leading-6 text-muted-foreground">
                      {item.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
              <p className="mt-6 text-center text-xs text-muted-foreground">
                Need help choosing? Contact us at{" "}
                <a href="mailto:support@clipmotion.ai" className="text-primary underline">
                  support@clipmotion.ai
                </a>
              </p>
            </section>
          </motion.div>
        </main>
      </div>
    </>
  );
};

export default ChoosePlanPage;
