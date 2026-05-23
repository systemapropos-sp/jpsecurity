import { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import {
  ChevronDown,
  Cctv,
  Wifi,
  Home as HomeIcon,
  CheckCircle,
  ArrowRight,
  Quote,
  Star,
} from 'lucide-react';
import AnimatedSection from '@/components/AnimatedSection';

/* ─── Stats ─── */
const stats = [
  { value: 500, suffix: '+', label: 'Projects Completed' },
  { value: 10, suffix: '+', label: 'Years Experience' },
  { value: 24, suffix: '/7', label: 'Support Available' },
  { value: 100, suffix: '%', label: 'Client Satisfaction' },
];

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    const duration = 2000;
    const startTime = Date.now();
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [isInView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
}

/* ─── Services preview ─── */
const previewServices = [
  {
    icon: Cctv,
    num: '01',
    title: 'CCTV Installation & Maintenance',
    desc: 'Professional installation and ongoing maintenance of high-definition surveillance systems for complete coverage.',
  },
  {
    icon: Wifi,
    num: '02',
    title: 'Wireless Camera Systems',
    desc: 'Flexible wireless solutions eliminating wiring constraints while delivering crystal-clear video quality.',
  },
  {
    icon: HomeIcon,
    num: '03',
    title: 'Home Automation',
    desc: 'Smart lighting, climate control, and integrated systems designed to elevate your lifestyle.',
  },
];

/* ─── Portfolio preview ─── */
const portfolioItems = [
  { image: '/portfolio-1.jpg', title: 'Commercial Office Complex', category: 'CCTV Installation' },
  { image: '/portfolio-2.jpg', title: 'Residential Smart Home', category: 'Home Automation' },
  { image: '/portfolio-3.jpg', title: 'Corporate HQ Security', category: 'Surveillance System' },
  { image: '/portfolio-4.jpg', title: 'Modern Loft Installation', category: 'Wireless Cameras' },
];

/* ─── Testimonials ─── */
const testimonials = [
  {
    quote: "No words for the service, communication, and quality of the cameras. I can now rest easy having my business secure.",
    name: 'Patricia Houston',
    role: 'Business Owner',
    initials: 'PH',
  },
  {
    quote: "The best security camera system you can find. The team was very professional and knowledgeable about what they were doing.",
    name: 'Flex So Fancy',
    role: 'Homeowner',
    initials: 'FF',
  },
  {
    quote: "These guys were awesome, quick to reply, easy to book. They set up cameras everywhere I needed. Definitely recommend 10/10.",
    name: 'Krysta Krys Quero',
    role: 'Property Manager',
    initials: 'KQ',
  },
  {
    quote: "Best service with years of experience! Super helpful and patient. Prices are awesome. I totally recommend this company.",
    name: 'Miguel Rodriguez',
    role: 'Restaurant Owner',
    initials: 'MR',
  },
];

/* ─── Features ─── */
const features = [
  'Smart Analytics Technology',
  'Remote Monitoring Access',
  'Latest Security Equipment',
  'Round-the-Clock Support',
];

/* ─── Hero ─── */
function HeroSection() {
  return (
    <section className="relative min-h-[calc(100dvh-72px)] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img src="/hero-bg.jpg" alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-br from-jsp-bg/90 via-jsp-bg/65 to-jsp-bg/90" />
      </div>

      <div className="relative z-10 max-w-[800px] mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center justify-center gap-4 mb-6"
        >
          <span className="w-12 h-px bg-jsp-border-accent" />
          <span className="text-jsp-orange text-xs font-medium uppercase tracking-[0.08em]">
            Welcome to JP Security
          </span>
          <span className="w-12 h-px bg-jsp-border-accent" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl sm:text-5xl lg:text-[3.5rem] font-light text-white leading-[1.1] tracking-tight"
        >
          Advanced Security Solutions for Your Peace of Mind
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 text-jsp-text-secondary text-base sm:text-lg max-w-[560px] mx-auto leading-relaxed"
        >
          Professional CCTV installation, smart home automation, and comprehensive security systems serving New York and beyond.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            to="/contact"
            className="px-8 py-3.5 bg-jsp-orange text-white font-medium rounded-md hover:bg-jsp-orange-hover transition-all duration-200 hover:-translate-y-0.5"
          >
            Get Free Quote
          </Link>
          <Link
            to="/services"
            className="px-8 py-3.5 border border-white/10 text-white font-medium rounded-md hover:border-jsp-orange transition-all duration-200"
          >
            Our Services
          </Link>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <ChevronDown size={24} className="text-jsp-text-muted animate-bounce-slow" />
      </motion.div>
    </section>
  );
}

/* ─── Stats Bar ─── */
function StatsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section ref={ref} className="bg-jsp-bg-secondary py-16">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="text-center"
            >
              <div className="text-3xl sm:text-4xl lg:text-[2.75rem] font-mono text-jsp-orange">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </div>
              <div className="mt-2 text-sm text-jsp-text-secondary uppercase tracking-[0.06em]">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── About Preview ─── */
function AboutPreview() {
  return (
    <section className="py-20 lg:py-28 bg-jsp-bg bg-grid-pattern relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-jsp-orange/[0.04] rounded-full blur-[120px] pointer-events-none" />
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-[55%_45%] gap-10 lg:gap-16 items-center">
          <AnimatedSection direction="left">
            <div className="rounded-xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.4)]">
              <img
                src="/about-hero.jpg"
                alt="Security professional installing camera"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </AnimatedSection>

          <AnimatedSection direction="right" delay={0.1}>
            <span className="text-jsp-orange text-xs font-medium uppercase tracking-[0.08em]">
              About Us
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl lg:text-[2rem] font-normal text-white leading-tight">
              Securing Homes & Businesses Since 2015
            </h2>
            <p className="mt-4 text-jsp-text-secondary leading-relaxed">
              With years of unwavering commitment to security excellence, JP Security LLC stands as a trusted leader in providing top-tier security camera solutions. Our expertise spans residential and commercial installations across New York.
            </p>
            <ul className="mt-6 space-y-3">
              {features.map((feature) => (
                <li key={feature} className="flex items-center gap-3 text-sm text-jsp-text-secondary">
                  <CheckCircle size={16} className="text-jsp-orange shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 mt-6 text-jsp-orange text-sm font-medium hover:underline underline-offset-4"
            >
              Learn More About Us
              <ArrowRight size={16} />
            </Link>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

/* ─── Services Preview ─── */
function ServicesPreview() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <section ref={ref} className="py-20 lg:py-28 bg-jsp-bg-secondary">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <AnimatedSection>
            <span className="text-jsp-orange text-xs font-medium uppercase tracking-[0.08em]">
              Our Services
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl lg:text-[2rem] font-normal text-white">
              Comprehensive Security Solutions
            </h2>
            <p className="mt-3 text-jsp-text-secondary max-w-[480px] mx-auto">
              From installation to maintenance, we handle every aspect of your security needs.
            </p>
          </AnimatedSection>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {previewServices.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="group bg-jsp-bg border border-white/[0.06] rounded-xl p-8 card-hover"
            >
              <div className="w-12 h-12 rounded-lg bg-jsp-bg-tertiary flex items-center justify-center">
                <service.icon size={22} className="text-jsp-orange" />
              </div>
              <span className="block mt-4 font-mono text-xs text-jsp-text-muted">
                {service.num}
              </span>
              <h3 className="mt-2 text-lg font-medium text-white">{service.title}</h3>
              <p className="mt-2 text-sm text-jsp-text-secondary leading-relaxed">
                {service.desc}
              </p>
              <Link
                to="/services"
                className="inline-flex items-center gap-1 mt-4 text-sm text-jsp-orange font-medium group-hover:gap-2 transition-all"
              >
                Learn More <ArrowRight size={14} />
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/services"
            className="inline-flex items-center px-6 py-3 border border-white/10 text-white text-sm font-medium rounded-md hover:border-jsp-orange transition-colors duration-200"
          >
            View All Services
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ─── Portfolio Preview ─── */
function PortfolioPreview() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <section ref={ref} className="py-20 lg:py-28 bg-jsp-bg">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <span className="text-jsp-orange text-xs font-medium uppercase tracking-[0.08em]">
            Our Portfolio
          </span>
          <h2 className="mt-3 text-2xl sm:text-3xl lg:text-[2rem] font-normal text-white">
            Recent Projects
          </h2>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 gap-6 mt-10">
          {portfolioItems.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="group relative aspect-[4/3] rounded-xl overflow-hidden cursor-pointer card-hover"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-jsp-bg/90 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 p-6">
                <span className="text-jsp-orange text-xs font-medium uppercase tracking-[0.06em]">
                  {item.category}
                </span>
                <h3 className="mt-1 text-lg font-medium text-white">{item.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-8">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-jsp-orange text-sm font-medium hover:underline underline-offset-4"
          >
            View All Projects
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ─── Testimonials ─── */
function TestimonialsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <section ref={ref} className="py-20 lg:py-28 bg-jsp-bg-secondary">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <AnimatedSection>
            <span className="text-jsp-orange text-xs font-medium uppercase tracking-[0.08em]">
              Testimonials
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl lg:text-[2rem] font-normal text-white">
              What Our Clients Say
            </h2>
          </AnimatedSection>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="bg-jsp-bg border border-white/[0.06] rounded-xl p-6 flex flex-col"
            >
              <Quote size={24} className="text-jsp-orange/20" />
              <p className="mt-4 text-sm text-jsp-text-primary italic leading-relaxed flex-1">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-1 mt-4">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} size={14} className="text-jsp-orange fill-jsp-orange" />
                ))}
              </div>
              <div className="flex items-center gap-3 mt-4 pt-4 border-t border-white/[0.06]">
                <div className="w-10 h-10 rounded-full bg-jsp-bg-tertiary flex items-center justify-center text-jsp-orange text-sm font-medium">
                  {t.initials}
                </div>
                <div>
                  <div className="text-sm font-medium text-white">{t.name}</div>
                  <div className="text-xs text-jsp-text-muted">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── CTA Banner ─── */
function CTASection() {
  return (
    <section className="py-16 lg:py-20 bg-jsp-bg-tertiary relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-jsp-orange/[0.05] rounded-full blur-[120px] pointer-events-none" />
      <div className="relative max-w-[640px] mx-auto px-4 sm:px-6 text-center">
        <AnimatedSection>
          <h2 className="text-2xl sm:text-3xl font-normal text-white">
            Ready to Secure Your Property?
          </h2>
          <p className="mt-3 text-jsp-text-secondary">
            Get a free consultation and quote. Our experts will assess your needs and design a custom security solution.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="tel:845-271-0211"
              className="px-8 py-3.5 bg-jsp-orange text-white font-medium rounded-md hover:bg-jsp-orange-hover transition-all duration-200 hover:-translate-y-0.5"
            >
              Call Us: 845-271-0211
            </a>
          </div>
          <Link
            to="/contact"
            className="inline-block mt-3 text-sm text-jsp-orange hover:underline underline-offset-4"
          >
            Or request a callback
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}

/* ─── Home Page ─── */
export default function Home() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <AboutPreview />
      <ServicesPreview />
      <PortfolioPreview />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}
