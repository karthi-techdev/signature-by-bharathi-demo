"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  Phone,
  Mail,
  MapPin,
  Globe2,
  ShieldCheck,
  Send,
  Heart,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { InstagramIcon, WhatsAppIcon, PinterestIcon, YouTubeIcon } from "@/components/ui/Icons";
import { BRAND, FOOTER_LINKS } from "@/lib/constants";
import { getWhatsAppGeneralUrl } from "@/lib/utils";

export function LuxuryFooter() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setIsSubscribed(true);
    setTimeout(() => {
      setNewsletterEmail("");
    }, 3000);
  };

  return (
    <footer className="bg-[#FAF7F2] dark:bg-[#121110] text-[#1C1A17] dark:text-[#FDFBF7] border-t border-[#C5A059]/30 relative overflow-hidden transition-colors duration-300">
      {/* Background Subtle Gold Aura */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#DFBA73]/5 blur-[120px] pointer-events-none" />

      {/* Trust Badges Strip */}
      <div className="border-b border-[#C5A059]/20 py-10 bg-[#F4EFEB]/80 dark:bg-[#171513]/60 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="flex flex-col items-center space-y-2 p-2">
              <Globe2 className="w-6 h-6 text-[#8C733E] dark:text-[#DFBA73]" />
              <h4 className="font-serif text-sm text-[#1C1A17] dark:text-[#FAF8F5]">Worldwide Shipping</h4>
              <p className="text-xs text-[#544D42] dark:text-[#9E988F]">
                Insured express delivery to USA, UK, SG, UAE, CAN, AUS
              </p>
            </div>

            <div className="flex flex-col items-center space-y-2 p-2">
              <Sparkles className="w-6 h-6 text-[#8C733E] dark:text-[#DFBA73]" />
              <h4 className="font-serif text-sm text-[#1C1A17] dark:text-[#FAF8F5]">100% Handcrafted</h4>
              <p className="text-xs text-[#544D42] dark:text-[#9E988F]">
                Authentic Aari, Zardozi, and pure handloom fabrics
              </p>
            </div>

            <div className="flex flex-col items-center space-y-2 p-2">
              <ShieldCheck className="w-6 h-6 text-[#8C733E] dark:text-[#DFBA73]" />
              <h4 className="font-serif text-sm text-[#1C1A17] dark:text-[#FAF8F5]">Bespoke Made-to-Measure</h4>
              <p className="text-xs text-[#544D42] dark:text-[#9E988F]">
                Virtual video sizing assistance for flawless drape
              </p>
            </div>

            <div className="flex flex-col items-center space-y-2 p-2">
              <Heart className="w-6 h-6 text-[#8C733E] dark:text-[#DFBA73]" />
              <h4 className="font-serif text-sm text-[#1C1A17] dark:text-[#FAF8F5]">Celebrity Trusted</h4>
              <p className="text-xs text-[#544D42] dark:text-[#9E988F]">
                Worn by leading cinema icons & brides globally
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Col 1 & 2: Brand Identity & Atelier */}
          <div className="lg:col-span-2 space-y-5">
            <div>
              <span className="font-serif text-2xl tracking-[0.16em] font-medium text-[#1C1A17] dark:text-[#FAF8F5] uppercase">
                Signature
              </span>
              <p className="text-xs tracking-[0.35em] text-[#8C733E] dark:text-[#DFBA73] uppercase mt-0.5 font-medium">
                By Bharathi • Haute Couture
              </p>
            </div>

            <p className="text-xs text-[#544D42] dark:text-[#A6A096] leading-relaxed max-w-md font-sans">
              Founded by <strong className="text-[#1C1A17] dark:text-[#E8E2D9]">Sangeetha Bharathi & Divya Bharathi</strong> in Chennai. Signature by Bharathi is an ode to timeless South Indian grace, pioneering modern organza dreams, beaten pitta heirlooms, and bespoke bridal couture.
            </p>

            <div className="space-y-2.5 text-xs text-[#38332C] dark:text-[#E8E2D9]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#8C733E] dark:text-[#DFBA73] flex-shrink-0 mt-0.5" />
                <span>{BRAND.location.street}, {BRAND.location.city}, {BRAND.location.state} - {BRAND.location.pincode}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#8C733E] dark:text-[#DFBA73] flex-shrink-0" />
                <a href={`tel:${BRAND.phoneDisplay}`} className="hover:text-[#8C733E] dark:hover:text-[#DFBA73] transition-colors font-medium">
                  {BRAND.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#8C733E] dark:text-[#DFBA73] flex-shrink-0" />
                <a href={`mailto:${BRAND.email}`} className="hover:text-[#8C733E] dark:hover:text-[#DFBA73] transition-colors font-medium">
                  {BRAND.email}
                </a>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={BRAND.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-[#FFFFFF] dark:bg-[#201D19] border border-[#C5A059]/30 text-[#8C733E] dark:text-[#DFBA73] hover:bg-[#C5A059] hover:text-[#121110] transition-all shadow-xs"
                aria-label="Instagram"
                title="Instagram @signature_by_bharathi"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href={getWhatsAppGeneralUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-full bg-[#FFFFFF] dark:bg-[#201D19] border border-[#C5A059]/30 text-xs text-[#8C733E] dark:text-[#DFBA73] hover:bg-[#C5A059] hover:text-[#121110] transition-all flex items-center gap-2 shadow-xs font-medium"
                title="Chat with Chennai Atelier on WhatsApp"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>WhatsApp Atelier</span>
              </a>
            </div>
          </div>

          {/* Col 3: Collections */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm tracking-wider uppercase text-[#8C733E] dark:text-[#DFBA73] border-b border-[#C5A059]/20 pb-2 font-medium">
              Collections
            </h4>
            <ul className="space-y-2.5 text-xs text-[#544D42] dark:text-[#A6A096]">
              {FOOTER_LINKS.collections.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-[#8C733E] dark:hover:text-[#DFBA73] transition-colors flex items-center gap-1.5"
                  >
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Bespoke Services */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm tracking-wider uppercase text-[#8C733E] dark:text-[#DFBA73] border-b border-[#C5A059]/20 pb-2 font-medium">
              Bespoke Services
            </h4>
            <ul className="space-y-2.5 text-xs text-[#544D42] dark:text-[#A6A096]">
              {FOOTER_LINKS.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-[#8C733E] dark:hover:text-[#DFBA73] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 5: VIP Private Circle Newsletter */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm tracking-wider uppercase text-[#8C733E] dark:text-[#DFBA73] border-b border-[#C5A059]/20 pb-2 font-medium">
              The Private Circle
            </h4>
            <p className="text-xs text-[#544D42] dark:text-[#A6A096] leading-relaxed">
              Subscribe to receive private previews of new seasonal couture drops, celebrity styling reveals, and invitation-only bridal trunk shows.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full bg-[#FFFFFF] dark:bg-[#1F1C18] border border-[#C5A059]/35 text-[#1C1A17] dark:text-[#FAF8F5] placeholder-[#7A7367] dark:placeholder-[#7A746D] text-xs px-3.5 py-2.5 rounded-xl focus:outline-none focus:border-[#DFBA73]"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 top-1.5 p-1.5 rounded-lg bg-[#C5A059] text-[#121110] hover:bg-[#DFBA73] transition-colors cursor-pointer"
                  aria-label="Subscribe"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
              {isSubscribed && (
                <p className="text-[11px] text-emerald-600 dark:text-emerald-400 flex items-center gap-1 font-medium">
                  <CheckCircle2 className="w-3 h-3" />
                  Welcome to the Signature Inner Circle!
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Bottom copyright & credits */}
        <div className="mt-12 pt-8 border-t border-[#C5A059]/20 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#6B6358] dark:text-[#7A746D] gap-4">
          <p>
            © {new Date().getFullYear()} {BRAND.legalName}. All Rights Reserved. Crafted with reverence for Indian Handlooms.
          </p>
          <div className="flex items-center space-x-6 font-medium">
            <span>Chennai Atelier • Boat Club Road</span>
            <span>Worldwide Shipping</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
