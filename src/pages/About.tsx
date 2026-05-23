import { Link } from 'react-router-dom';
import { Shield, Cpu, Clock, Award } from 'lucide-react';
import PageHero from '@/components/PageHero';
import AnimatedSection from '@/components/AnimatedSection';

const values = [
  {
    icon: Shield,
    title: 'Trust & Reliability',
    desc: 'Licensed, insured, and bonded professionals you can depend on for all your security needs.',
  },
  {
    icon: Cpu,
    title: 'Cutting-Edge Technology',
    desc: 'Latest 4K cameras, AI analytics, and smart home integration for maximum protection.',
  },
  {
    icon: Clock,
    title: '24/7 Support',
    desc: 'Round-the-clock monitoring and rapid response when you need it most.',
  },
  {
    icon: Award,
    title: 'Proven Excellence',
    desc: '500+ completed projects and a 100% client satisfaction record.',
  },
];

const steps = [
  { num: '01', title: 'Consultation', desc: 'Free on-site assessment of your property\'s security needs.' },
  { num: '02', title: 'Design', desc: 'Custom security system design tailored to your requirements.' },
  { num: '03', title: 'Installation', desc: 'Professional installation by certified technicians.' },
  { num: '04', title: 'Support', desc: 'Ongoing maintenance and 24/7 technical support.' },
];

export default function About() {
  return (
    <>
      <PageHero
        image="/about-hero.jpg"
        label="ABOUT US"
        title="Our Story & Commitment to Security"
        breadcrumb="About"
      />

      {/* Company Story */}
      <section className="py-20 lg:py-28 bg-jsp-bg">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <AnimatedSection direction="left">
              <h2 className="text-2xl sm:text-3xl lg:text-[2rem] font-normal text-white leading-tight">
                Protecting What Matters Most
              </h2>
              <div className="mt-6 space-y-4 text-jsp-text-secondary leading-relaxed">
                <p>
                  Founded with a mission to provide top-tier security solutions, JP Security LLC has grown into a trusted name in residential and commercial security across New York.
                </p>
                <p>
                  With over a decade of hands-on experience, our team brings unmatched expertise to every project — from single-family homes to large commercial complexes.
                </p>
                <p>
                  We don&apos;t just install cameras; we design comprehensive security ecosystems tailored to each client&apos;s unique needs and environment.
                </p>
              </div>
              <Link
                to="/services"
                className="inline-flex items-center px-6 py-3 bg-jsp-orange text-white text-sm font-medium rounded-md hover:bg-jsp-orange-hover transition-all duration-200 mt-8"
              >
                View Our Services
              </Link>
            </AnimatedSection>

            <AnimatedSection direction="right" delay={0.1}>
              <div className="rounded-xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.4)]">
                <img
                  src="/portfolio-3.jpg"
                  alt="Corporate security center"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 lg:py-28 bg-jsp-bg-secondary">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <AnimatedSection>
              <span className="text-jsp-orange text-xs font-medium uppercase tracking-[0.08em]">
                Why Choose Us
              </span>
              <h2 className="mt-3 text-2xl sm:text-3xl lg:text-[2rem] font-normal text-white">
                The JP Security Difference
              </h2>
            </AnimatedSection>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <AnimatedSection key={v.title} delay={i * 0.1}>
                <div className="bg-jsp-bg border border-white/[0.06] rounded-xl p-8 text-center h-full card-hover">
                  <div className="w-14 h-14 rounded-xl bg-jsp-bg-tertiary flex items-center justify-center mx-auto">
                    <v.icon size={26} className="text-jsp-orange" />
                  </div>
                  <h3 className="mt-5 text-lg font-medium text-white">{v.title}</h3>
                  <p className="mt-2 text-sm text-jsp-text-secondary leading-relaxed">
                    {v.desc}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 lg:py-28 bg-jsp-bg relative overflow-hidden">
        <div className="absolute top-0 left-0 w-[300px] h-[300px] bg-jsp-orange/[0.03] rounded-full blur-[100px] pointer-events-none" />
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-14">
            <AnimatedSection>
              <span className="text-jsp-orange text-xs font-medium uppercase tracking-[0.08em]">
                Our Process
              </span>
              <h2 className="mt-3 text-2xl sm:text-3xl lg:text-[2rem] font-normal text-white">
                How We Work
              </h2>
            </AnimatedSection>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {/* Connecting line - desktop only */}
            <div className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-px border-t-2 border-dashed border-white/[0.08]" />

            {steps.map((step, i) => (
              <AnimatedSection key={step.num} delay={i * 0.15} className="relative">
                <div className="text-center">
                  <div className="w-20 h-20 rounded-full bg-jsp-orange/10 border-2 border-jsp-orange/30 flex items-center justify-center mx-auto relative z-10 bg-jsp-bg">
                    <span className="text-2xl font-mono text-jsp-orange font-light">{step.num}</span>
                  </div>
                  <h3 className="mt-6 text-lg font-medium text-white">{step.title}</h3>
                  <p className="mt-2 text-sm text-jsp-text-secondary max-w-[240px] mx-auto">
                    {step.desc}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
