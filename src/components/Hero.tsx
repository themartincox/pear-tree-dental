"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Calendar } from "lucide-react";
import { useConversionTracking } from "@/hooks/useConversionTracking";

const Hero = () => {
  const { trackPhoneClick, trackBookingAttempt, trackLocationConversion } = useConversionTracking();

  const handleBookingClick = () => {
    trackBookingAttempt("hero_primary", "booking");
  };

  const handleMembershipClick = () => {
    trackLocationConversion("membership_interest", "burton_joyce");
  };

  return (
    <section className="relative min-h-[100svh] h-screen w-full overflow-hidden pt-0">
      {/* Background image fills viewport, visible under transparent nav */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/heroes/pear-tree-home-hero-full.png"
          alt="Pear Tree Dental practice welcoming family oriented environment"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Subtle top gradient to aid nav/logo contrast and text legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/10 to-black/0" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Mobile/Tablet Layout: H1, Image, Text, CTAs */}
        <div className="lg:hidden py-24 sm:py-28">
          {/* H1 First on Mobile */}
          <div className="text-left mb-6">
            <h1 className="heading-serif text-5xl sm:text-6xl font-bold text-white drop-shadow-md leading-tight">
              Expert dental care
              <br />
              with a <span className="text-pear-gold">personal touch</span>
            </h1>
          </div>

          {/* Follow-up Text */}
          <div className="text-left mb-8">
            <p className="text-lg sm:text-xl text-white/90 leading-relaxed max-w-2xl">
              Modern dental care serving Nottingham and surrounding areas. Skip the NHS
              waiting lists with our membership plans from just £10.95/month.
            </p>
          </div>

          {/* CTA 1 */}
          <div className="mb-4">
            <Button
              asChild
              size="lg"
              className="bg-pear-primary hover:bg-pear-primary/90 text-white font-semibold px-8 py-4 text-lg w-full"
              onClick={handleBookingClick}
            >
              <Link href="/book">
                <Calendar className="h-5 w-5 mr-2" />
                Book Your Consultation
              </Link>
            </Button>
          </div>

          {/* CTA 2 */}
          <div className="mb-8">
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-2 border-pear-gold text-pear-gold hover:bg-pear-gold hover:text-white font-semibold px-8 py-4 text-lg w-full"
              onClick={handleMembershipClick}
            >
              <Link href="/membership">View Membership Plans →</Link>
            </Button>
          </div>

          {/* Membership Highlight */}
          <div className="bg-white/85 backdrop-blur-sm rounded-2xl p-6 max-w-md">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-pear-gold rounded-full flex items-center justify-center">
                <span className="text-white text-2xl font-bold">£</span>
              </div>
              <div>
                <h3 className="font-bold text-pear-primary text-lg">Membership from just 36p per day</h3>
                <p className="text-gray-700 text-sm">No hidden fees • Cancel anytime • Immediate access</p>
              </div>
            </div>
          </div>
        </div>

        {/* Desktop Layout */}
        <div className="hidden lg:grid lg:grid-cols-2 items-center min-h-[100svh] py-28">
          {/* Content Column */}
          <div className="space-y-8 self-center">
            {/* Main Heading */}
            <div>
              <h1 className="heading-serif text-7xl font-bold text-white drop-shadow-md leading-tight">
                Expert dental care
                <br />
                with a <span className="text-pear-gold">personal touch</span>
              </h1>
            </div>

            {/* Description */}
            <p className="text-xl text-white/90 leading-relaxed max-w-lg">
              Modern dental care serving Nottingham and surrounding areas. Skip the NHS
              waiting lists with our membership plans from just £10.95/month.
            </p>

            {/* CTA Buttons with Tracking */}
            <div className="space-y-4">
              <Button
                asChild
                size="lg"
                className="bg-pear-primary hover:bg-pear-primary/90 text-white font-semibold px-8 py-4 text-lg w-full sm:w-auto"
                onClick={handleBookingClick}
              >
                <Link href="/book">
                  <Calendar className="h-5 w-5 mr-2" />
                  Book Your Consultation
                </Link>
              </Button>

              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-2 border-pear-gold text-pear-gold hover:bg-pear-gold hover:text-white font-semibold px-8 py-4 text-lg w-full sm:w-auto"
                onClick={handleMembershipClick}
              >
                <Link href="/membership">View Membership Plans →</Link>
              </Button>
            </div>
          </div>

          {/* Family Image Column */}
          <div className="relative flex items-end justify-center h-full">
            <div className="relative w-full max-w-lg h-auto">
              <Image
                src="/images/heroes/hero-home-family.png"
                alt="Happy family at Pear Tree Dental - parents and children smiling"
                width={600}
                height={800}
                priority
                className="object-contain object-bottom w-full h-auto max-h-[70vh]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
