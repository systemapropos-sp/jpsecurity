import { useState } from 'react';
import { Phone, Mail, MapPin, Send, CheckCircle } from 'lucide-react';
import PageHero from '@/components/PageHero';
import AnimatedSection from '@/components/AnimatedSection';

const contactMethods = [
  {
    icon: Phone,
    title: 'Call Us',
    value: '845-271-0211',
    href: 'tel:845-271-0211',
    subtext: 'Mon-Sat, 8am-8pm',
  },
  {
    icon: Mail,
    title: 'Email Us',
    value: 'protection@jpsecurityco.com',
    href: 'mailto:protection@jpsecurityco.com',
    subtext: 'We reply within 24 hours',
  },
  {
    icon: MapPin,
    title: 'Visit Us',
    value: '235 e 181st st, Bronx NY 10457',
    href: '#',
    subtext: 'By appointment',
  },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    }, 3000);
  };

  return (
    <>
      <PageHero
        image="/portfolio-6.jpg"
        label="GET IN TOUCH"
        title="Contact Us"
        breadcrumb="Contact"
      />

      {/* Contact Info Cards */}
      <section className="py-16 lg:py-20 bg-jsp-bg">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {contactMethods.map((method, i) => (
              <AnimatedSection key={method.title} delay={i * 0.1}>
                <a
                  href={method.href}
                  className="block bg-jsp-bg-secondary border border-white/[0.06] rounded-xl p-8 text-center card-hover group"
                >
                  <div className="w-14 h-14 rounded-xl bg-jsp-orange/10 flex items-center justify-center mx-auto">
                    <method.icon size={24} className="text-jsp-orange" />
                  </div>
                  <h3 className="mt-5 text-lg font-medium text-white">{method.title}</h3>
                  <p className="mt-2 text-sm text-jsp-text-primary group-hover:text-jsp-orange transition-colors">
                    {method.value}
                  </p>
                  <p className="mt-1 text-xs text-jsp-text-muted">{method.subtext}</p>
                </a>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-16 lg:py-20 bg-jsp-bg-secondary">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[60%_40%] gap-10 lg:gap-16">
            {/* Form */}
            <AnimatedSection direction="left">
              <div className="bg-jsp-bg border border-white/[0.06] rounded-xl p-6 sm:p-8">
                <h3 className="text-xl font-medium text-white mb-6">Send Us a Message</h3>

                {submitted ? (
                  <div className="py-12 text-center">
                    <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mx-auto">
                      <CheckCircle size={32} className="text-green-500" />
                    </div>
                    <h4 className="mt-4 text-lg font-medium text-white">Message Sent!</h4>
                    <p className="mt-2 text-sm text-jsp-text-secondary">
                      We&apos;ll get back to you within 24 hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm text-jsp-text-secondary mb-2">
                          Your Name <span className="text-jsp-orange">*</span>
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 bg-jsp-bg-tertiary border border-white/[0.06] rounded-lg text-white text-sm placeholder:text-jsp-text-muted focus:outline-none focus:border-jsp-orange/50 transition-colors"
                          placeholder="John Doe"
                        />
                      </div>
                      <div>
                        <label className="block text-sm text-jsp-text-secondary mb-2">
                          Your Email <span className="text-jsp-orange">*</span>
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 bg-jsp-bg-tertiary border border-white/[0.06] rounded-lg text-white text-sm placeholder:text-jsp-text-muted focus:outline-none focus:border-jsp-orange/50 transition-colors"
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm text-jsp-text-secondary mb-2">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-jsp-bg-tertiary border border-white/[0.06] rounded-lg text-white text-sm placeholder:text-jsp-text-muted focus:outline-none focus:border-jsp-orange/50 transition-colors"
                          placeholder="(845) 271-0211"
                        />
                      </div>
                      <div>
                        <label className="block text-sm text-jsp-text-secondary mb-2">
                          Subject <span className="text-jsp-orange">*</span>
                        </label>
                        <select
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 bg-jsp-bg-tertiary border border-white/[0.06] rounded-lg text-white text-sm focus:outline-none focus:border-jsp-orange/50 transition-colors appearance-none cursor-pointer"
                        >
                          <option value="">Select a service</option>
                          <option value="cctv">CCTV Installation</option>
                          <option value="wireless">Wireless Cameras</option>
                          <option value="automation">Home Automation</option>
                          <option value="doorbell">Video Doorbell</option>
                          <option value="tv">TV Wall Mounting</option>
                          <option value="locks">Smart Locks</option>
                          <option value="other">Other Inquiry</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm text-jsp-text-secondary mb-2">
                        Message <span className="text-jsp-orange">*</span>
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        className="w-full px-4 py-3 bg-jsp-bg-tertiary border border-white/[0.06] rounded-lg text-white text-sm placeholder:text-jsp-text-muted focus:outline-none focus:border-jsp-orange/50 transition-colors resize-none"
                        placeholder="Tell us about your project..."
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-jsp-orange text-white font-medium rounded-lg hover:bg-jsp-orange-hover transition-all duration-200"
                    >
                      <Send size={16} />
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </AnimatedSection>

            {/* Side Info */}
            <AnimatedSection direction="right" delay={0.1}>
              <div className="space-y-8">
                <div>
                  <h4 className="text-lg font-medium text-white mb-3">Why Choose JP Security?</h4>
                  <ul className="space-y-3">
                    {[
                      'Free on-site consultation',
                      'Licensed & insured technicians',
                      'Latest security technology',
                      'Competitive pricing',
                      'Lifetime technical support',
                    ].map((item) => (
                      <li key={item} className="flex items-center gap-3 text-sm text-jsp-text-secondary">
                        <CheckCircle size={16} className="text-jsp-orange shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 border-t border-white/[0.06]">
                  <h4 className="text-lg font-medium text-white mb-3">Service Areas</h4>
                  <p className="text-sm text-jsp-text-secondary leading-relaxed">
                    We proudly serve the New York metropolitan area including Bronx, Manhattan, Brooklyn, Queens, Westchester County, and Northern New Jersey.
                  </p>
                </div>

                <div className="pt-6 border-t border-white/[0.06]">
                  <h4 className="text-lg font-medium text-white mb-3">Follow Us</h4>
                  <div className="flex items-center gap-4">
                    <a
                      href="https://www.tiktok.com/@jpsecurityllc"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-jsp-text-muted hover:text-jsp-orange transition-colors"
                    >
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.88-2.88 2.89 2.89 0 0 1 2.88-2.88c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.2a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.73a8.18 8.18 0 0 0 4.8 1.54v-3.5c-.05 0-.08-.08-.04-.08z"/>
                      </svg>
                    </a>
                    <a
                      href="https://www.instagram.com/jpsecurityllc"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-jsp-text-muted hover:text-jsp-orange transition-colors"
                    >
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                      </svg>
                    </a>
                  </div>
                </div>

                {/* Decorative image */}
                <div className="rounded-xl overflow-hidden">
                  <img
                    src="/portfolio-2.jpg"
                    alt="Security installation"
                    className="w-full aspect-video object-cover"
                  />
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  );
}
