import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Cctv, Wifi, Home, Video, Monitor, Lock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageHero from '@/components/PageHero';
import AnimatedSection from '@/components/AnimatedSection';

const services = [
  {
    icon: Cctv,
    image: '/service-cctv.jpg',
    num: '01',
    title: 'CCTV Installation & Maintenance',
    desc: 'Professional installation and ongoing maintenance of high-definition surveillance systems for homes and businesses. We use only the latest 4K and 1080p cameras with advanced night vision.',
    features: ['4K & 1080p HD cameras', 'Night vision capability', 'Cloud & local storage', 'Remote mobile access'],
  },
  {
    icon: Wifi,
    image: '/service-wireless.jpg',
    num: '02',
    title: 'Wireless Camera Systems',
    desc: 'Flexible wireless solutions that eliminate wiring constraints while delivering crystal-clear video quality. Perfect for renters and those who need adaptable security setups.',
    features: ['No wiring required', 'Battery & solar options', 'Easy repositioning', 'Weather-resistant'],
  },
  {
    icon: Home,
    image: '/service-automation.jpg',
    num: '03',
    title: 'Home Automation',
    desc: 'Transform your living space with intelligent systems designed to elevate your lifestyle. Control everything from lighting to climate with a single touch or voice command.',
    features: ['Smart lighting control', 'Climate automation', 'Voice assistant integration', 'Energy efficiency'],
  },
  {
    icon: Video,
    image: '/service-doorbell.jpg',
    num: '04',
    title: 'Video Doorbell & Intercom',
    desc: 'See and communicate with visitors from anywhere. Our video doorbell systems feature HD video, two-way audio, and instant motion alerts to your smartphone.',
    features: ['Two-way audio', 'Motion detection alerts', 'Package detection', 'Night vision HD'],
  },
  {
    icon: Monitor,
    image: '/service-tvmount.jpg',
    num: '05',
    title: 'TV Wall Mounting',
    desc: 'Professional TV mounting services for any size television. We ensure optimal viewing angles while concealing cables for a clean, modern look.',
    features: ['Any size TV', 'Cable concealment', 'Optimal viewing angles', 'Soundbar integration'],
  },
  {
    icon: Lock,
    image: '/service-smartlock.jpg',
    num: '06',
    title: 'Smart Locks',
    desc: 'Upgrade your entryways with cutting-edge smart lock technology. Control access from anywhere, grant temporary codes to guests, and never worry about lost keys again.',
    features: ['Fingerprint access', 'Keypad & app control', 'Temporary guest codes', 'Auto-lock functionality'],
  },
];

export default function Services() {
  const gridRef = useRef(null);
  const isInView = useInView(gridRef, { once: true, amount: 0.1 });

  return (
    <>
      <PageHero
        image="/service-cctv.jpg"
        label="OUR SERVICES"
        title="Professional Security Solutions"
        breadcrumb="Services"
      />

      <section className="py-20 lg:py-28 bg-jsp-bg">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <AnimatedSection>
              <h2 className="text-2xl sm:text-3xl lg:text-[2rem] font-normal text-white">
                What We Offer
              </h2>
              <p className="mt-3 text-jsp-text-secondary max-w-[520px] mx-auto">
                Comprehensive security services for homes and businesses across New York.
              </p>
            </AnimatedSection>
          </div>

          <div ref={gridRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="group bg-jsp-bg-secondary border border-white/[0.06] rounded-xl overflow-hidden card-hover"
              >
                {/* Image */}
                <div className="aspect-[3/2] overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-jsp-bg-tertiary flex items-center justify-center">
                      <service.icon size={18} className="text-jsp-orange" />
                    </div>
                    <span className="font-mono text-xs text-jsp-text-muted">{service.num}</span>
                  </div>

                  <h3 className="mt-4 text-lg font-medium text-white">{service.title}</h3>
                  <p className="mt-2 text-sm text-jsp-text-secondary leading-relaxed line-clamp-3">
                    {service.desc}
                  </p>

                  <ul className="mt-4 space-y-1.5">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-xs text-jsp-text-secondary">
                        <span className="w-1 h-1 rounded-full bg-jsp-orange shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1 mt-5 text-sm text-jsp-orange font-medium group-hover:gap-2 transition-all"
                  >
                    Get a Quote <ArrowRight size={14} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-jsp-bg-tertiary relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-jsp-orange/[0.05] rounded-full blur-[120px] pointer-events-none" />
        <div className="relative max-w-[640px] mx-auto px-4 sm:px-6 text-center">
          <AnimatedSection>
            <h2 className="text-2xl font-normal text-white">Need a Custom Solution?</h2>
            <p className="mt-3 text-jsp-text-secondary">
              Contact us for a free consultation. We&apos;ll design a security system tailored to your specific needs.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center px-8 py-3.5 bg-jsp-orange text-white font-medium rounded-md hover:bg-jsp-orange-hover transition-all duration-200 mt-6"
            >
              Contact Us
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
