"use client";

import Link from "next/link";
import {
  Blocks,
  Code,
  LayoutTemplate,
  Megaphone,
  MousePointerClick,
  Palette,
  PenTool,
  RefreshCw,
  Search,
  Server,
  Share2,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Smartphone,
  Package,
} from "lucide-react";
import styles from "./ServicesTicker.module.css";

const marketing = [
  { label: "SEO Services", href: "/seo/", icon: Search },
  { label: "SEO Packages", href: "/seo-package/", icon: Package },
  { label: "PPC Ads", href: "/pay-per-click/", icon: MousePointerClick },
  { label: "Social Media", href: "/social-media/", icon: Share2 },
  { label: "SMM Packages", href: "/smm/", icon: Megaphone },
  { label: "Online Reputation", href: "/online-reputation/", icon: ShieldCheck },
  { label: "Logo Design", href: "/logo-design/", icon: PenTool },
];

const web = [
  { label: "Website Design", href: "/website-designing/", icon: Palette },
  { label: "Web Development", href: "/web-develop/", icon: Code },
  { label: "Website Redesign", href: "/website-redesign/", icon: RefreshCw },
  { label: "E-commerce", href: "/ecommerce-develop/", icon: ShoppingCart },
  { label: "Shopify", href: "/shopify-development/", icon: ShoppingBag },
  { label: "WordPress", href: "/wordpress-development/", icon: LayoutTemplate },
  { label: "Wix", href: "/wix-development/", icon: Blocks },
  { label: "App Development", href: "/app-development/", icon: Smartphone },
  { label: "Web Hosting", href: "/web-hosting-package/", icon: Server },
];

/* The second copy only exists to make the loop seamless, so it is hidden
   from screen readers and skipped by the keyboard. */
function Group({ items, duplicate }) {
  return (
    <div className={styles.group} aria-hidden={duplicate || undefined}>
      {items.map(({ label, href, icon: Icon }) => (
        <span key={label} className="inline-flex items-center gap-4">
          <Link href={href} tabIndex={duplicate ? -1 : undefined} className={styles.item}>
            <span className={styles.cube}>
              <Icon size={17} strokeWidth={2.4} />
            </span>
            {label}
          </Link>
          <span className={styles.star} aria-hidden="true">
            ✦
          </span>
        </span>
      ))}
    </div>
  );
}

export default function ServicesTicker() {
  return (
    <section aria-label="Our services" className="relative bg-white secondary-font">
      <div className={styles.stage}>
        <div className={`${styles.ribbon} ${styles.back}`}>
          <div className={styles.face}>
            <div className={styles.track}>
              <Group items={web} />
              <Group items={web} duplicate />
            </div>
          </div>
        </div>
        <div className={`${styles.ribbon} ${styles.front}`}>
          <div className={styles.face}>
            <div className={styles.track}>
              <Group items={marketing} />
              <Group items={marketing} duplicate />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
