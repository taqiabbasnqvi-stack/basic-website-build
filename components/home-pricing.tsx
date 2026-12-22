import {
  Browsers,
  ChartLineUp,
  Eye,
  Gauge,
  Headphones,
  Lightning,
  MagnifyingGlass,
  PaintBrush,
  Rocket,
  Storefront,
  UsersThree,
  DeviceMobile,
} from "@phosphor-icons/react/dist/ssr";
import { PricingSection, type PricingPlan } from "@/components/ui/pricing-section";

const plans: PricingPlan[] = [
  {
    id: "launch",
    name: "Launch",
    description: "A fast, polished one-page site to get your business online and generating inquiries.",
    price: "$499",
    accent: "#22d3ee",
    glow: 1,
    cta: { label: "Get A Free Preview", href: "/contact" },
    features: [
      { label: "Free preview before you pay", icon: <Eye weight="fill" /> },
      { label: "Mobile-first one-page design", icon: <DeviceMobile weight="fill" /> },
      { label: "Inquiry form built in", icon: <Browsers weight="fill" /> },
      { label: "Fast load speeds", icon: <Gauge weight="fill" /> },
      { label: "Live in 7 days", icon: <Rocket weight="fill" /> },
    ],
  },
  {
    id: "growth",
    name: "Growth",
    description: "A multi-page website built to convert visitors into inquiries and paying clients.",
    price: "$999",
    accent: "#8b5cf6",
    featured: true,
    badge: "Most Popular",
    cta: { label: "Get A Free Preview", href: "/contact" },
    features: [
      { label: "Up to 5 custom-designed pages", icon: <PaintBrush weight="fill" /> },
      { label: "Conversion-focused copy layout", icon: <ChartLineUp weight="fill" /> },
      { label: "On-page SEO setup", icon: <MagnifyingGlass weight="fill" /> },
      { label: "Free preview before you pay", icon: <Eye weight="fill" /> },
      { label: "Priority support", icon: <Headphones weight="fill" /> },
      { label: "Live in 7-10 days", icon: <Rocket weight="fill" /> },
    ],
  },
  {
    id: "custom",
    name: "Custom",
    description: "Bigger scope or special requirements? We will shape a site around your business.",
    price: "Custom",
    accent: "#3b82f6",
    cta: { label: "Contact Us", href: "/contact" },
    features: [
      { label: "Online store or booking features", icon: <Storefront weight="fill" /> },
      { label: "Custom integrations", icon: <Lightning weight="fill" /> },
      { label: "Dedicated project lead", icon: <UsersThree weight="fill" /> },
      { label: "Ongoing support options", icon: <Headphones weight="fill" /> },
    ],
  },
];

export function HomePricing() {
  return (
    <PricingSection
      id="pricing"
      className="!bg-transparent"
      badge="Pricing"
      title="Websites that sell"
      description="Simple, upfront pricing. See your site before you pay, and go live in 7-10 days."
      plans={plans}
      showBillingToggle={false}
      featuresLabel="What's included"
      footnote="One-time pricing. No tech headaches, no hidden fees."
    />
  );
}
