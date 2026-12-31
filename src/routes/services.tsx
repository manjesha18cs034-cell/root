import { createFileRoute } from "@tanstack/react-router";
import {
  Truck,
  ClipboardList,
  Layers,
  Wrench,
  PaintBucket,
  PackageCheck,
} from "lucide-react";
import { PageHero, PublicLayout } from "@/components/site/PublicLayout";
import { InquiryDialog } from "@/components/site/InquiryDialog";
import { Button } from "@/components/ui/button";
import { site } from "@/config/site";

const title = `Services | ${site.shortName} — Iron, Steel, Hardware & Site Delivery in Chikkaballapur`;
const description =
  "TMT bars, binding wire, cement, plumbing, electrical, sanitaryware, paints, BOQ estimation, and reliable site delivery from Sreenidi Traders, Chikkaballapur.";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});

const services = [
  {
    icon: Layers,
    title: "Iron, Steel & Building Supply",
    text: "Fe 550D TMT bars, binding wire, OPC/PPC cement, and core structural materials stocked for foundations, slabs, and everyday construction.",
  },
  {
    icon: Wrench,
    title: "Plumbing, Sanitaryware & Faucets",
    text: "Complete supply of CPVC & SWR pipes, fittings, taps, showers, and bathroom fixtures for residential and commercial projects.",
  },
  {
    icon: PaintBucket,
    title: "Electrical & Paints Supply",
    text: "Wiring, cables, switchgear, interior & exterior paints, primers, and painting tools sourced under one roof for finishing stages.",
  },
  {
    icon: Truck,
    title: "Local Site Delivery",
    text: "Timely delivery across Chikkaballapur and nearby areas so your steel, cement, and hardware arrive right when your site needs them.",
  },
  {
    icon: ClipboardList,
    title: "Material List & Estimate Support",
    text: "Share your building plan or item list over WhatsApp or at the counter for a fast, consolidated rate estimate.",
  },
  {
    icon: PackageCheck,
    title: "Bulk & Contractor Supply",
    text: "Consistent stock availability and staged dispatches for builders, contractors, and ongoing construction sites since 2004.",
  },
];

function ServicesPage() {
  return (
    <PublicLayout>
      <PageHero
        eyebrow="What we offer"
        title="Services"
        subtitle="From TMT steel and cement to sanitaryware, electricals, and paints — complete building material support in Chikkaballapur."
      />
      <section className="container-page grid gap-6 py-14 sm:grid-cols-2 lg:grid-cols-3">
        {services.map(({ icon: Icon, title: t, text }) => (
          <div key={t} className="card-elevated rounded-lg border border-border bg-card p-6">
            <span className="grid h-11 w-11 place-items-center rounded-md bg-primary text-primary-foreground">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="mt-4 text-lg font-semibold">{t}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{text}</p>
          </div>
        ))}
      </section>
      <section className="bg-secondary py-14">
        <div className="container-page grid items-center gap-6 md:grid-cols-[minmax(0,1fr)_auto]">
          <div>
            <h2 className="text-3xl font-bold uppercase">Need a material estimate?</h2>
            <p className="mt-2 text-muted-foreground">
              Send your item list and site location in Chikkaballapur — we will share current rates and delivery details on WhatsApp.
            </p>
          </div>
          <InquiryDialog trigger={<Button size="lg">Get an estimate</Button>} />
        </div>
      </section>
    </PublicLayout>
  );
}