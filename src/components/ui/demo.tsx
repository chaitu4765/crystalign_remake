"use client";
import {
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import InstagramLink from "@/components/InstagramLink";
import { siteContact } from "@/lib/contact";
import { accessoriesUrl } from "@/lib/accessories";
import { FooterBackgroundGradient, TextHoverEffect } from "@/components/ui/hover-footer";

export function HoverFooter() {
  // Footer link data adapted for crystalign.aligners
  const footerLinks = [
    {
      title: "About Crystalign",
      links: [
        { label: "About Us", href: "/about-us/" },
        { label: "Treatable Conditions", href: "/treatable-cases/" },
        { label: "Aligner Accessories", href: accessoriesUrl },
        { label: "How It Works", href: "/#steps" },
      ],
    },
    {
      title: "Patient Resources",
      links: [
        { label: "Smile Gallery", href: "/#results" },
        { label: "Why Crystalign", href: "/#why" },
        { label: "Frequently Asked Questions", href: "/contact-us/" },
        {
          label: "Free Consultation",
          href: "/contact-us/",
          pulse: true,
        },
      ],
    },
  ];

  const [mailbox, domain] = siteContact.email.split("@");
  const contactInfo = [
    {
      icon: <Mail size={18} className="text-[#3ca2fa]" />,
      text: <><span className="whitespace-nowrap">{mailbox}</span><wbr /><span className="whitespace-nowrap">@{domain}</span></>,
      href: siteContact.emailHref,
    },
    {
      icon: <Phone size={18} className="text-[#3ca2fa]" />,
      text: siteContact.phone,
      href: siteContact.phoneHref,
    },
    {
      icon: <MapPin size={18} className="text-[#3ca2fa]" />,
      text: siteContact.address,
      href: siteContact.mapsUrl,
      target: "_blank",
    },
  ];

  return (
    <footer className="responsive-footer bg-[#092542] text-slate-300 relative h-fit rounded-3xl overflow-hidden m-4 md:m-8 shadow-2xl">
      <div className="max-w-7xl mx-auto p-8 sm:p-14 z-40 relative">
        <div className="footer-columns grid grid-cols-1 gap-12 pb-12 md:grid-cols-2 md:gap-8">
          {/* Brand section */}
          <div className="flex min-w-0 flex-col space-y-4">
            <a href="/" className="footer-logo-link" aria-label="Crystalign home">
              <img
                src="/images/crystalign-horizontal-logo.png"
                alt="Crystalign Clear Aligners"
                width={2172}
                height={724}
                loading="lazy"
              />
            </a>
            <p className="text-sm leading-relaxed text-slate-300">
              Craft the smile you deserve with crystalign.aligners — modern, nearly invisible clear aligners custom-crafted for comfort, aesthetics, and lasting confidence.
            </p>
          </div>

          {/* Footer link sections */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h4 className="text-white text-lg font-semibold mb-6">
                {section.title}
              </h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.label} className="relative">
                    <a
                      href={link.href}
                      className="hover:text-[#3ca2fa] transition-colors"
                    >
                      {link.label}
                    </a>
                    {link.pulse && (
                      <span className="absolute top-0 right-[-10px] w-2 h-2 rounded-full bg-[#3ca2fa] animate-pulse"></span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact section */}
          <div>
            <h4 className="text-white text-lg font-semibold mb-6">
              Contact Us
            </h4>
            <ul className="footer-contact-list space-y-4">
              {contactInfo.map((item) => (
                <li key={item.href}>
                  {item.icon}
                  <a
                    href={item.href}
                    target={item.target}
                    rel={item.target ? "noopener noreferrer" : undefined}
                    className="hover:text-[#3ca2fa] transition-colors"
                  >
                    {item.text}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <hr className="border-t border-slate-700/80 my-8" />

        {/* Footer bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center text-sm space-y-4 md:space-y-0 text-slate-400">
          <InstagramLink />

          {/* Copyright */}
          <p className="text-center md:text-left">
            &copy; {new Date().getFullYear()} crystalign.aligners. All rights reserved.
          </p>
        </div>
      </div>

      {/* Text hover effect */}
      <div className="lg:flex hidden h-[30rem] -mt-52 -mb-36">
        <TextHoverEffect text="CRYSTALIGN" className="z-50" />
      </div>

      <FooterBackgroundGradient />
    </footer>
  );
}

export default HoverFooter;
