"use client";

import React from "react";
import Image from "next/image";
import { Sparkles, Heart, MessageCircle, Play } from "lucide-react";
import { InstagramIcon } from "@/components/ui/Icons";
import { BRAND } from "@/lib/constants";

export function InstagramShowcase() {
  const feedItems = [
    {
      id: 1,
      image:
        "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=800&auto=format&fit=crop",
      caption: "Organza perfection in blush tones. Saree draping session for the summer bridal collection ✨",
      likes: "2.4K",
      comments: "142",
      isVideo: true,
    },
    {
      id: 2,
      image:
        "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=800&auto=format&fit=crop",
      caption: "Behind the scenes at our Chennai atelier: 140 hours of metallic zardozi on tissue silk 🌸",
      likes: "3.8K",
      comments: "219",
      isVideo: false,
    },
    {
      id: 3,
      image:
        "https://images.unsplash.com/photo-1594750854462-817e7381f215?q=80&w=800&auto=format&fit=crop",
      caption: "Pragya Nagra radiating timeless charm in our Gulabi Chandni Organza drape ✨",
      likes: "5.1K",
      comments: "380",
      isVideo: true,
    },
    {
      id: 4,
      image:
        "https://images.unsplash.com/photo-1566737236500-c8ac43014a67?q=80&w=800&auto=format&fit=crop",
      caption: "Hand-carved scalloped borders in progress. No laser, just generational artisan precision 🪡",
      likes: "1.9K",
      comments: "98",
      isVideo: false,
    },
    {
      id: 5,
      image:
        "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?q=80&w=800&auto=format&fit=crop",
      caption: "Auspicious crimson & antique beaten pitta work for our London bride's reception gala ❤️",
      likes: "4.2K",
      comments: "264",
      isVideo: true,
    },
    {
      id: 6,
      image:
        "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=800&auto=format&fit=crop",
      caption: "Custom bridal corset blouse with personalized latkans and sweetheart aari embroidery 👑",
      likes: "2.8K",
      comments: "176",
      isVideo: false,
    },
  ];

  return (
    <section className="py-24 bg-[#FAF7F2] dark:bg-[#121110] text-[#1D1A16] dark:text-[#FDFBF7] relative overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EFE9DF] dark:bg-[#1A1816] border border-[#C5A059]/30 text-[#8C733E] dark:text-[#DFBA73] text-[10.5px] uppercase tracking-[0.25em] font-medium">
              <InstagramIcon className="w-3.5 h-3.5 text-[#B88E3E] dark:text-[#DFBA73]" />
              <span>@signature_by_bharathi</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1C1A17] dark:text-[#FAF8F5] tracking-tight">
              Instagram Atelier Moments
            </h2>

            <p className="text-xs sm:text-sm text-[#6B6358] dark:text-[#A6A096] font-sans max-w-xl">
              Follow our daily journey through Chennai workshops, celebrity fittings, fabric drapes, and behind-the-scenes couture reveals.
            </p>
          </div>

          <a
            href={BRAND.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#DFBA73] to-[#C5A059] text-[#121110] text-xs font-semibold uppercase tracking-[0.16em] hover:shadow-xl hover:shadow-[#C5A059]/30 transition-all self-start md:self-auto"
          >
            <InstagramIcon className="w-4 h-4" />
            <span>Follow on Instagram</span>
          </a>
        </div>

        {/* Instagram Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {feedItems.map((item) => (
            <a
              key={item.id}
              href={BRAND.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square rounded-2xl overflow-hidden bg-[#FFFFFF] dark:bg-[#171513] border border-[#C5A059]/20 block shadow-sm hover:shadow-xl"
            >
              <Image
                src={item.image}
                alt="Signature by Bharathi Instagram post"
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />

              {/* Video Badge */}
              {item.isVideo && (
                <div className="absolute top-2 right-2 p-1 rounded-full bg-[#121110]/70 text-[#DFBA73] backdrop-blur-sm z-10">
                  <Play className="w-3 h-3 fill-current" />
                </div>
              )}

              {/* Hover Overlay with Stats */}
              <div className="absolute inset-0 bg-black/75 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-3.5 text-xs text-[#FAF8F5] z-10">
                <p className="line-clamp-3 text-[11px] text-[#E8E2D9] font-sans">
                  {item.caption}
                </p>

                <div className="flex items-center justify-between text-[#DFBA73] pt-2 border-t border-[#C5A059]/30 text-[11px]">
                  <span className="flex items-center gap-1">
                    <Heart className="w-3.5 h-3.5 fill-current" />
                    {item.likes}
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageCircle className="w-3.5 h-3.5" />
                    {item.comments}
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
