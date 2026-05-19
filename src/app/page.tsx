"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import styles from "./page.module.css";

type NavItem = {
  label: string;
  href: string;
};

type Feature = {
  title: string;
  text: string;
};

type Product = {
  name: string;
  variant: string;
  price: string;
  tag: string;
  image: string;
};

type Testimonial = {
  name: string;
  role: string;
  quote: string;
  avatar: string;
};

const navItems: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Collection", href: "#collection" },
  { label: "Highlights", href: "#highlights" },
  { label: "Testimony", href: "#testimonials" },
];

const features: Feature[] = [
  {
    title: "Premium finish",
    text: "Upper clean, detail elegan, dan branding yang tetap subtle tapi berkelas.",
  },
  {
    title: "Comfort all day",
    text: "Ringan dipakai harian, empuk saat diinjak, dan tetap enak buat mobilitas santai.",
  },
  {
    title: "Anti-slip traction",
    text: "Sol dirancang untuk grip yang lebih aman di berbagai permukaan aktivitas sehari-hari.",
  },
  {
    title: "Modern everyday style",
    text: "Silhouette versatile yang masuk buat rumah, jalan santai, staycation, sampai daily casual fit.",
  },
];

const products: Product[] = [
  {
    name: "Revolks Coastline",
    variant: "Midnight Black",
    price: "Rp149.000",
    tag: "Best Seller",
    image: "/assets/images/lifestyle/revolks-beach.jpg",
  },
  {
    name: "Revolks Dune",
    variant: "Obsidian Gold",
    price: "Rp149.000",
    tag: "Lightweight",
    image: "/assets/images/lifestyle/revolks-beach.jpg",
  },
  {
    name: "Revolks Drift",
    variant: "Sand Contrast",
    price: "Rp149.000",
    tag: "Daily Wear",
    image: "/assets/images/lifestyle/revolks-beach.jpg",
  },
];

const testimonials: Testimonial[] = [
  {
    name: "Alya Prameswari",
    role: "Daily commuter",
    quote:
      "Dipakai seharian tetap enteng. Look-nya clean, jadi gampang dipairing sama outfit casual aku.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Rafi Mahendra",
    role: "Creative freelancer",
    quote:
      "Feel premium-nya dapet. Bukan cuma nyaman, tapi pas dipakai juga bikin overall look lebih rapi.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Nadia Putri",
    role: "Lifestyle enthusiast",
    quote:
      "Aku suka karena desainnya simple tapi tetap standout. Cocok banget buat daily wear dan short getaway.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&q=80",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const year = useMemo(() => new Date().getFullYear(), []);

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <div className={styles.container}>
          <div className={styles.topbar}>
            <span>Gratis ongkir seluruh Indonesia</span>
            <span>Garansi tukar size</span>
            <span>Premium comfort everyday</span>
          </div>

          <div className={styles.navbar}>
            <a href="#hero" className={styles.brand}>
              <span className={styles.brandMark}>Revolks</span>
              <span className={styles.brandBadge}>™</span>
            </a>

            <button
              type="button"
              className={styles.menuButton}
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <span />
              <span />
              <span />
            </button>

            <nav className={`${styles.navMenu} ${menuOpen ? styles.navMenuOpen : ""}`}>
              {navItems.map((item) => (
                <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                  {item.label}
                </a>
              ))}
              <a href="#shop" className={styles.navCta} onClick={() => setMenuOpen(false)}>
                Shop now
              </a>
            </nav>
          </div>
        </div>
      </header>

      <section className={styles.hero} id="hero">
        <div className={styles.container}>
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <span className={styles.eyebrow}>Comfort meets confidence</span>
              <h1>
                Premium slides for
                <span> everyday style.</span>
              </h1>
              <p>
                Revolks™ hadir untuk pria dan wanita yang cari sandal premium dengan desain modern,
                nyaman dipakai harian, lightweight, anti-slip, dan tetap stylish di setiap langkah.
              </p>

              <div className={styles.heroActions}>
                <a href="#collection" className={styles.primaryButton}>
                  Lihat koleksi
                </a>
                <a href="#testimonials" className={styles.secondaryButton}>
                  Lihat testimoni
                </a>
              </div>

              <div className={styles.metricRow}>
                <div>
                  <strong>Premium comfort</strong>
                  <span>Empuk, ringan, dan dipakai enak dari pagi sampai malam.</span>
                </div>
                <div>
                  <strong>Daily ready</strong>
                  <span>Masuk buat daily outfit, short trip, sampai santai setelah kerja.</span>
                </div>
              </div>
            </div>

            <div className={styles.heroVisual}>
              <div className={styles.heroVisualFrame}>
                <Image
                  src="/assets/images/lifestyle/revolks-beach.jpg"
                  alt="Revolks premium slides di tepi pantai"
                  fill
                  priority
                  className={styles.heroImage}
                />
              </div>

              <div className={styles.floatingCard}>
                <span>Offer utama</span>
                <strong>Stylish. Lightweight. Anti-slip.</strong>
                <p>Fokus untuk branding sekaligus dorong traffic ke marketplace & WhatsApp.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.featureBand} id="about">
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <span className={styles.eyebrow}>Kenapa Revolks™</span>
            <h2>Nuansa premium black & gold, tapi tetap clean dan wearable.</h2>
          </div>

          <div className={styles.featureGrid}>
            {features.map((feature) => (
              <article key={feature.title} className={styles.featureCard}>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.storySection} id="highlights">
        <div className={styles.container}>
          <div className={styles.storyGrid}>
            <div className={styles.storyCopy}>
              <span className={styles.eyebrow}>Konsep brand</span>
              <h2>Cinematic, modern, dan dibuat untuk everyday confidence.</h2>
              <p>
                Landing page ini difokuskan untuk membangun persepsi brand yang kuat: premium sandal
                brand dengan tampilan elegan, real product yang tetap jadi pusat perhatian, dan alur CTA
                yang mengarahkan user ke koleksi, marketplace, serta WhatsApp.
              </p>
              <ul className={styles.storyList}>
                <li>Target market: remaja hingga dewasa muda</li>
                <li>Primary CTA: Shop Now / Lihat Koleksi / Hubungi via WhatsApp</li>
                <li>Visual feel: beach-luxury, cinematic hero, clean ecommerce</li>
              </ul>
            </div>

            <div className={styles.referenceCard}>
              <div className={styles.referenceImageWrap}>
                <Image
                  src="/assets/brand/revolks-reference.jpg"
                  alt="Referensi visual layout Revolks"
                  fill
                  className={styles.referenceImage}
                />
              </div>
              <div className={styles.referenceCopy}>
                <span>Reference direction</span>
                <p>
                  Mengambil feel visual dari referensi client: dark premium ecommerce dengan produk tetap
                  terlihat real, close-up, dan meyakinkan.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.collectionSection} id="collection">
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <span className={styles.eyebrow}>Featured collection</span>
            <h2>Dummy product lineup untuk presentasi awal landing page.</h2>
          </div>

          <div className={styles.productGrid}>
            {products.map((product) => (
              <article key={product.name} className={styles.productCard}>
                <div className={styles.productImageWrap}>
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className={styles.productImage}
                  />
                  <span className={styles.productTag}>{product.tag}</span>
                </div>
                <div className={styles.productInfo}>
                  <div>
                    <h3>{product.name}</h3>
                    <p>{product.variant}</p>
                  </div>
                  <strong>{product.price}</strong>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.testimonialSection} id="testimonials">
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <span className={styles.eyebrow}>Social proof</span>
            <h2>Dummy testimonial dengan avatar foto untuk preview section.</h2>
          </div>

          <div className={styles.testimonialGrid}>
            {testimonials.map((item) => (
              <article key={item.name} className={styles.testimonialCard}>
                <div className={styles.testimonialHead}>
                  <div className={styles.avatarWrap}>
                    <Image src={item.avatar} alt={item.name} fill className={styles.avatarImage} />
                  </div>
                  <div>
                    <h3>{item.name}</h3>
                    <span>{item.role}</span>
                  </div>
                </div>
                <p>“{item.quote}”</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.ctaSection} id="shop">
        <div className={styles.container}>
          <div className={styles.ctaCard}>
            <div>
              <span className={styles.eyebrow}>Ready to launch</span>
              <h2>Arahkan customer ke marketplace, katalog, atau WhatsApp dengan flow yang clean.</h2>
            </div>
            <div className={styles.ctaButtons}>
              <a href="#collection" className={styles.primaryButton}>
                Shop now
              </a>
              <a href="#hero" className={styles.secondaryButton}>
                Hubungi via WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.container}>
          <div className={styles.footerGrid}>
            <div>
              <a href="#hero" className={styles.brand}>
                <span className={styles.brandMark}>Revolks</span>
                <span className={styles.brandBadge}>™</span>
              </a>
              <p>
                Premium sandal brand dengan nuansa modern, cinematic, clean, dan elegant untuk everyday
                style yang nyaman dipakai.
              </p>
            </div>

            <div>
              <span className={styles.footerTitle}>Quick links</span>
              <a href="#about">About</a>
              <a href="#collection">Collection</a>
              <a href="#testimonials">Testimony</a>
            </div>

            <div>
              <span className={styles.footerTitle}>CTA</span>
              <a href="#shop">Shop now</a>
              <a href="#shop">Lihat koleksi</a>
              <a href="#shop">Hubungi via WhatsApp</a>
            </div>
          </div>

          <div className={styles.footerBottom}>
            <span>© {year} Revolks™. Dummy frontend preview.</span>
            <span>WhatsApp number akan diisi setelah client finalisasi data.</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
