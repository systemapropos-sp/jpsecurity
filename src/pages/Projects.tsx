import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import PageHero from '@/components/PageHero';
import AnimatedSection from '@/components/AnimatedSection';

const filters = ['All', 'Residential', 'Commercial', 'Industrial'] as const;
type Filter = (typeof filters)[number];

const projects = [
  {
    image: '/portfolio-1.jpg',
    title: 'Office Surveillance System',
    category: 'Commercial' as const,
    location: 'Downtown Manhattan',
  },
  {
    image: '/portfolio-2.jpg',
    title: 'Smart Home Security',
    category: 'Residential' as const,
    location: 'Westchester County',
  },
  {
    image: '/portfolio-3.jpg',
    title: 'Corporate HQ Monitoring',
    category: 'Commercial' as const,
    location: 'Bronx, NY',
  },
  {
    image: '/portfolio-4.jpg',
    title: 'Home Automation Setup',
    category: 'Residential' as const,
    location: 'Brooklyn, NY',
  },
  {
    image: '/portfolio-5.jpg',
    title: 'Warehouse Security',
    category: 'Industrial' as const,
    location: 'Newark, NJ',
  },
  {
    image: '/portfolio-6.jpg',
    title: 'Access Control System',
    category: 'Commercial' as const,
    location: 'Queens, NY',
  },
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<Filter>('All');

  const filtered = activeFilter === 'All'
    ? projects
    : projects.filter((p) => p.category === activeFilter);

  return (
    <>
      <PageHero
        image="/projects-hero.jpg"
        label="OUR PORTFOLIO"
        title="Completed Projects"
        breadcrumb="Projects"
      />

      <section className="py-20 lg:py-28 bg-jsp-bg">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filters */}
          <AnimatedSection className="flex flex-wrap justify-center gap-2 mb-12">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeFilter === filter
                    ? 'bg-jsp-orange text-white'
                    : 'bg-jsp-bg-secondary text-jsp-text-secondary border border-white/[0.06] hover:text-white hover:border-jsp-orange/30'
                }`}
              >
                {filter}
              </button>
            ))}
          </AnimatedSection>

          {/* Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filtered.map((project, i) => (
                <motion.div
                  key={project.title}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: i * 0.08, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="group relative aspect-[4/3] rounded-xl overflow-hidden cursor-pointer"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-jsp-bg/95 via-jsp-bg/30 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                  {/* Content overlay */}
                  <div className="absolute inset-0 p-6 flex flex-col justify-end">
                    <span className="inline-block self-start px-3 py-1 bg-jsp-orange/20 text-jsp-orange text-xs font-medium rounded-full mb-2">
                      {project.category}
                    </span>
                    <h3 className="text-lg font-medium text-white">{project.title}</h3>
                    <p className="text-sm text-jsp-text-secondary mt-1">{project.location}</p>

                    {/* Hover reveal */}
                    <div className="mt-3 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                      <span className="inline-flex items-center gap-1 text-sm text-jsp-orange font-medium">
                        View Details <ArrowRight size={14} />
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <p className="text-jsp-text-muted">No projects in this category yet.</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
