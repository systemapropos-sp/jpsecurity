import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

interface PageHeroProps {
  image: string;
  label: string;
  title: string;
  breadcrumb: string;
}

export default function PageHero({ image, label, title, breadcrumb }: PageHeroProps) {
  return (
    <section className="relative h-[280px] sm:h-[320px] lg:h-[380px] flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={image}
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-jsp-bg/95 via-jsp-bg/75 to-jsp-bg/85" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="text-jsp-orange text-xs font-medium uppercase tracking-[0.08em]">
            {label}
          </span>
          <h1 className="mt-3 text-3xl sm:text-4xl lg:text-[2.75rem] font-normal text-white tracking-tight leading-tight">
            {title}
          </h1>
          <nav className="mt-4 flex items-center gap-2 text-sm">
            <Link to="/" className="text-jsp-text-muted hover:text-jsp-orange transition-colors">
              Home
            </Link>
            <span className="text-jsp-text-muted">/</span>
            <span className="text-jsp-text-secondary">{breadcrumb}</span>
          </nav>
        </motion.div>
      </div>
    </section>
  );
}
