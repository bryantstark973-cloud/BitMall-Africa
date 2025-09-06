import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ShoppingCart, ShieldCheck, DollarSign, Clock, Truck, Bitcoin, Wallet, CreditCard, Star, ChevronRight, Sparkles } from "lucide-react";

// Utility: star rating component
function Stars({ rating = 5 }) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`h-4 w-4 ${i < rating ? "fill-current" : "opacity-30"}`} />
      ))}
    </div>
  );
}

// Utility: money format (KES)
const kes = (n) => new Intl.NumberFormat("en-KE", { style: "currency", currency: "KES", maximumFractionDigits: 0 }).format(n);

// Demo product data (replace with API data)
const products = [
  { id: 1, name: "BitMall Essentials Power Bank 20,000mAh", price: 2999, list: 3999, image: "", tag: "-25%", rating: 5 },
  { id: 2, name: "Wireless Earbuds Pro ANC", price: 3499, list: 4999, image: "", tag: "Hot", rating: 4 },
  { id: 3, name: "Smart LED Strip (5m)", price: 1499, list: 1999, image: "", tag: "Save 500", rating: 4 },
  { id: 4, name: "Eco Tumbler – Stainless 1L", price: 1199, list: 1599, image: "", tag: "Deal", rating: 5 },
  { id: 5, name: "4G Android Phone (64GB)", price: 11999, list: 13999, image: "", tag: "Promo", rating: 4 },
  { id: 6, name: "Mesh Wi‑Fi Router", price: 6999, list: 8499, image: "", tag: "New", rating: 5 },
];

const categories = [
  { name: "Phones", emoji: "📱" },
  { name: "Audio", emoji: "🎧" },
  { name: "Home", emoji: "🏠" },
  { name: "Gaming", emoji: "🎮" },
  { name: "Beauty", emoji: "💄" },
  { name: "Fashion", emoji: "👟" },
  { name: "Computing", emoji: "💻" },
  { name: "Groceries", emoji: "🛒" },
];

function Nav() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-2xl bg-black text-white grid place-items-center">
            <Sparkles className="h-5 w-5" />
          </div>
          <div className="font-black text-xl tracking-tight">BitMall</div>
          <Badge variant="secondary" className="ml-2">Trusted • Affordable</Badge>
        </div>
        <div className="hidden w-full max-w-xl items-center gap-2 md:flex">
          <Input placeholder="Search for products, brands and deals…" className="rounded-xl" />
          <Button className="rounded-xl"><ChevronRight className="mr-2 h-4 w-4" />Search</Button>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="ghost" className="rounded-xl">Sign in</Button>
          <Button className="rounded-xl"><ShoppingCart className="mr-2 h-4 w-4" />Cart</Button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative">
      <div className="mx-auto max-w-7xl px-4 py-12 md:py-16">
        <div className="grid gap-8 md:grid-cols-2 md:items-center">
          <div>
            <Badge className="rounded-full px-3 py-1">New: 10% off with Crypto • 5% with M‑Pesa</Badge>
            <h1 className="mt-4 text-4xl font-black leading-tight md:text-5xl">
              Shop smarter with <span className="text-black">BitMall</span> —
              <span className="block text-neutral-600">Professional • Legit • Price‑Friendly</span>
            </h1>
            <p className="mt-4 text-neutral-600">
              Transparent pricing, secure payments, fast delivery. Earn rewards on every order with BitMall Wallet.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button className="rounded-xl">Start Shopping</Button>
              <Button variant="outline" className="rounded-xl">Become a Seller</Button>
              <div className="flex items-center gap-3 rounded-2xl border p-2 pr-3">
                <Stars rating={5} />
                <span className="text-sm text-neutral-600">Rated 4.9/5 by 50k+ shoppers</span>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-neutral-500">
              <div className="flex items-center gap-2"><ShieldCheck className="h-4 w-4" /> Buyer Protection</div>
              <div className="flex items-center gap-2"><Truck className="h-4 w-4" /> Same‑day in Nairobi</div>
              <div className="flex items-center gap-2"><Wallet className="h-4 w-4" /> Wallet Rewards</div>
            </div>
          </div>
          <div className="grid gap-4 md:gap-6">
            <Card className="rounded-2xl border-0 shadow-md">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Secure Payments</CardTitle>
              </CardHeader>
              <CardContent className="flex items-center gap-3 text-sm text-neutral-600">
                <Badge variant="secondary" className="rounded-xl"><CreditCard className="mr-1 h-3 w-3" /> Visa/Mastercard</Badge>
                <Badge variant="secondary" className="rounded-xl">M‑Pesa</Badge>
                <Badge variant="secondary" className="rounded-xl"><Bitcoin className="mr-1 h-3 w-3" /> Crypto</Badge>
              </CardContent>
            </Card>
            <Card className="rounded-2xl border-0 shadow-md">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Price‑Friendly Promise</CardTitle>
              </CardHeader>
              <CardContent className="flex items-center gap-3 text-sm text-neutral-600">
                <Badge className="rounded-xl" variant="outline"><DollarSign className="mr-1 h-3 w-3" /> Best‑Price Match</Badge>
                <Badge className="rounded-xl" variant="outline"><Clock className="mr-1 h-3 w-3" /> 7‑Day Easy Returns</Badge>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

function CategoryGrid() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-4 flex items-end justify-between">
        <h2 className="text-2xl font-bold">Shop by Category</h2>
        <Button variant="ghost" className="rounded-xl">View all</Button>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
        {categories.map((c) => (
          <Card key={c.name} className="rounded-2xl border border-neutral-200 hover:shadow-md transition">
            <CardContent className="flex h-24 items-center justify-between p-4">
              <div className="text-xl">{c.emoji}</div>
              <div className="font-semibold">{c.name}</div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

function ProductCard({ p }) {
  const discount = p.list && p.price ? Math.round(((p.list - p.price) / p.list) * 100) : 0;
  return (
    <Card className="group rounded-2xl border border-neutral-200 hover:shadow-md transition">
      <CardContent className="p-4">
        <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-neutral-100">
          {/* Replace with <img src={p.image} /> when connected to backend */}
          <div className="absolute inset-0 grid place-items-center text-neutral-400">Image</div>
          {p.tag && (
            <Badge className="absolute left-2 top-2 rounded-xl">{p.tag}</Badge>
          )}
        </div>
        <div className="mt-3 flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="truncate font-medium">{p.name}</div>
            <div className="mt-1 flex items-center gap-2">
              <span className="font-bold text-lg">{kes(p.price)}</span>
              {p.list && (
                <span className="text-sm text-neutral-400 line-through">{kes(p.list)}</span>
              )}
              {discount > 0 && (
                <Badge variant="secondary" className="rounded-xl text-xs">-{discount}%</Badge>
              )}
            </div>
            <div className="mt-1 text-xs text-neutral-500">
              <Stars rating={p.rating} />
            </div>
          </div>
          <Button size="sm" className="rounded-xl"><ShoppingCart className="mr-1 h-4 w-4" />Add</Button>
        </div>
      </CardContent>
    </Card>
  );
}

function FeaturedProducts() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-4 flex items-end justify-between">
        <h2 className="text-2xl font-bold">Today’s Deals</h2>
        <Tabs defaultValue="all">
          <TabsList className="rounded-xl">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="electronics">Electronics</TabsTrigger>
            <TabsTrigger value="home">Home</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {products.map((p) => (
          <ProductCard key={p.id} p={p} />
        ))}
      </div>
      <div className="mt-6 flex items-center justify-center">
        <Button variant="outline" className="rounded-xl">Load more</Button>
      </div>
    </section>
  );
}

function TrustSection() {
  return (
    <section className="border-y bg-neutral-50">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-10 md:grid-cols-3">
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-1 h-6 w-6" />
          <div>
            <div className="font-semibold">Buyer Protection</div>
            <div className="text-sm text-neutral-600">Full refunds on returns within 7 days. Genuine products only.</div>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Truck className="mt-1 h-6 w-6" />
          <div>
            <div className="font-semibold">Fast & Flexible Delivery</div>
            <div className="text-sm text-neutral-600">Same‑day in major cities. Pick‑up points & lockers available.</div>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <DollarSign className="mt-1 h-6 w-6" />
          <div>
            <div className="font-semibold">Price‑Friendly Always</div>
            <div className="text-sm text-neutral-600">Best‑price match + extra 10% off with Crypto, 5% with M‑Pesa.</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PromoBanner() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8">
      <Card className="rounded-3xl border-0 bg-gradient-to-br from-neutral-900 to-neutral-700 text-white shadow-xl">
        <CardContent className="grid gap-4 p-6 md:grid-cols-2 md:items-center md:p-10">
          <div>
            <div className="text-2xl font-bold">Save More with BitMall Wallet</div>
            <p className="mt-1 text-neutral-200">Pay with Crypto and get <strong>10% off</strong>. Pay with M‑Pesa and get <strong>5% off</strong>. Instant cashbacks. No hidden fees.</p>
            <div className="mt-4 flex gap-3">
              <Button variant="secondary" className="rounded-xl text-neutral-900">Create Wallet</Button>
              <Button variant="outline" className="rounded-xl border-white/30 text-white">Learn more</Button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 md:justify-items-end">
            {["Secure • KYC", "Low Fees", "Instant", "Cross‑Border"].map((t) => (
              <div key={t} className="rounded-2xl bg-white/10 px-4 py-3 text-sm">{t}</div>
            ))}
          </div>
        </CardContent>
      </Card>
    </section>
  );
}

function Testimonials() {
  const items = [
    { name: "Amina", city: "Nairobi", text: "Prices are fair and delivery was same‑day. Love the wallet rewards!" },
    { name: "David", city: "Lagos", text: "Crypto checkout worked instantly. Got 10% off. Smooth experience." },
    { name: "Lynn", city: "Kisumu", text: "Customer support resolved my issue in minutes. Very professional." },
  ];
  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <h2 className="mb-4 text-2xl font-bold">Loved by Shoppers</h2>
      <div className="grid gap-4 md:grid-cols-3">
        {items.map((t) => (
          <Card key={t.name} className="rounded-2xl">
            <CardContent className="p-5">
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarImage src={""} alt={t.name} />
                  <AvatarFallback>{t.name.slice(0,2).toUpperCase()}</AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-semibold flex items-center gap-2">{t.name} <Stars rating={5} /></div>
                  <div className="text-xs text-neutral-500">{t.city}</div>
                </div>
              </div>
              <p className="mt-3 text-neutral-700">“{t.text}”</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-10">
      <h2 className="mb-4 text-2xl font-bold">Frequently Asked Questions</h2>
      <Accordion type="single" collapsible className="rounded-2xl">
        <AccordionItem value="q1">
          <AccordionTrigger className="text-left">How do I know BitMall is legitimate and safe?</AccordionTrigger>
          <AccordionContent>
            We verify sellers, protect every order with Buyer Protection, and support secure payments (M‑Pesa, cards, and crypto). You’ll also get tracking and easy returns within 7 days.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="q2">
          <AccordionTrigger className="text-left">Why are your prices so friendly?</AccordionTrigger>
          <AccordionContent>
            We buy direct from manufacturers and operate efficient micro‑fulfillment centers, passing savings to you. We also run dynamic pricing and bundle deals to keep prices fair.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="q3">
          <AccordionTrigger className="text-left">Do you offer crypto and M‑Pesa discounts?</AccordionTrigger>
          <AccordionContent>
            Yes! Pay with crypto and get 10% off eligible items. Pay with M‑Pesa and get 5% off. Plus, earn Wallet rewards on every order.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="q4">
          <AccordionTrigger className="text-left">What is your delivery timeline?</AccordionTrigger>
          <AccordionContent>
            Same‑day in major cities (e.g., Nairobi). 1–3 days nationwide. International orders depend on your region, with full tracking available.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-10 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-2xl bg-black text-white grid place-items-center">
              <Sparkles className="h-4 w-4" />
            </div>
            <div className="font-black">BitMall</div>
          </div>
          <p className="mt-2 text-sm text-neutral-600">Professional. Legit. Price‑Friendly.</p>
          <div className="mt-3 flex gap-2 text-xs text-neutral-500">
            <Badge variant="secondary" className="rounded-xl">PCI‑DSS</Badge>
            <Badge variant="secondary" className="rounded-xl">ISO 27001</Badge>
            <Badge variant="secondary" className="rounded-xl">SSL</Badge>
          </div>
        </div>
        <div>
          <div className="font-semibold">Company</div>
          <ul className="mt-2 space-y-2 text-sm text-neutral-600">
            <li>About</li>
            <li>Careers</li>
            <li>Press</li>
          </ul>
        </div>
        <div>
          <div className="font-semibold">Support</div>
          <ul className="mt-2 space-y-2 text-sm text-neutral-600">
            <li>Help Center</li>
            <li>Shipping & Returns</li>
            <li>Payment Methods</li>
          </ul>
        </div>
        <div>
          <div className="font-semibold">Legal</div>
          <ul className="mt-2 space-y-2 text-sm text-neutral-600">
            <li>Terms of Service</li>
            <li>Privacy Policy</li>
            <li>Cookie Policy</li>
          </ul>
        </div>
      </div>
      <div className="border-t py-4 text-center text-xs text-neutral-500">© {new Date().getFullYear()} BitMall Group. All rights reserved.</div>
    </footer>
  );
}

export default function BitMallSite() {
  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <Nav />
      <Hero />
      <TrustSection />
      <CategoryGrid />
      <FeaturedProducts />
      <PromoBanner />
      <Testimonials />
      <FAQ />
      <Footer />
    </div>
  );
}
