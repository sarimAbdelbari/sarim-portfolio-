"use client";
import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import * as LucideIcons from 'lucide-react';
import { useLazyLoadMultiple } from '@/components/hooks/useLazyLoad';
import { usePerformanceMode } from '@/components/hooks/usePerformanceMode';
import { projectsData, categories } from '@/lib/data';
import {
  Github,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  X,
  Search,
  Maximize2,
  Shield,
  Lock,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import ProjectsBokeh from '@/components/sections/projectsBokeh';

// --- Helper Components ---

const ImagePlaceholder = ({ className }) => (
  <div className={`bg-muted/20 animate-pulse ${className}`}>
    <div className="flex items-center justify-center h-full">
      <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
    </div>
  </div>
);

// --- Main Components ---

const CategoryFilter = ({ categoriesWithCounts, selectedCategory, onSelectCategory }) => (
  <motion.div
    className="flex flex-wrap justify-center gap-2 md:gap-3 mb-12"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
  >
    {categoriesWithCounts.map((category) => {
      const Icon = LucideIcons[category.icon];
      const isActive = selectedCategory === category.id;
      return (
        <motion.button
          key={category.id}
          onClick={() => onSelectCategory(category.id)}
          className={`relative px-3 py-2 md:px-5 md:py-2.5 text-xs md:text-sm rounded-full font-medium flex items-center border ${
            isActive
              ? 'text-primary-foreground border-transparent'
              : 'bg-background text-muted-foreground hover:bg-muted/40 hover:text-foreground border-border'
          }`}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {isActive && (
            <motion.span
              layoutId="activeCategory"
              className="absolute inset-0 rounded-full bg-primary shadow-lg shadow-primary/25"
              transition={{ type: 'spring', stiffness: 380, damping: 32 }}
            />
          )}
          <span className="relative z-10 flex items-center gap-2">
            {Icon && <Icon size={15} />}
            <span>{category.name}</span>
            <span className={`text-xs font-bold px-1.5 py-0.5 rounded-full min-w-[20px] text-center ${
              isActive ? 'bg-primary-foreground/20 text-primary-foreground' : 'bg-muted text-muted-foreground'
            }`}>
              {category.count}
            </span>
          </span>
        </motion.button>
      );
    })}
  </motion.div>
);

const ProjectCard = ({ project, onCardClick, isImageLoaded, index = 0, reduceMotion = false }) => (
  <motion.div
    layout
    initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, scale: 0.95 }}
    transition={{ duration: 0.35, delay: reduceMotion ? 0 : Math.min(index * 0.045, 0.28) }}
    whileHover={reduceMotion ? undefined : { y: -6 }}
    className="group cursor-pointer"
    onClick={() => onCardClick(project)}
  >
    <div className="relative bg-card rounded-2xl overflow-hidden border border-border shadow-md hover:shadow-xl hover:border-primary/30 transition-all duration-300 flex flex-col">

      {/* Image area */}
      <div className="relative aspect-video overflow-hidden rounded-xl">
        {isImageLoaded(project.thumbnail) ? (
          <Image
            src={project.thumbnail}
            alt={project.title}
            fill
            sizes="(min-width:1024px) 33vw, 100vw"
            className={`object-contain ${project.isPrivate ? 'blur-sm' : ''}`}
          />
        ) : (
          <ImagePlaceholder className="w-full h-full" />
        )}

        {/* Overlay gradient on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Top badges row */}
        <div className="absolute top-3 left-3 right-3 flex items-start justify-between gap-2 z-10">
          {project.isPrivate ? (
            <span className="flex items-center gap-1 px-2.5 py-1 bg-destructive/90 backdrop-blur-sm text-destructive-foreground text-xs font-bold rounded-full">
              <Shield size={11} />
              NDA / Private
            </span>
          ) : project.featured ? (
            <span className="px-2.5 py-1 bg-primary/90 backdrop-blur-sm text-primary-foreground text-xs font-bold rounded-full">
              Featured
            </span>
          ) : (
            <span />
          )}

          <span className="px-2 py-1 bg-black/50 backdrop-blur-sm text-white text-xs font-medium rounded-full shrink-0">
            {project.year}
          </span>
        </div>

        {/* Hover action hint */}
        {!project.isPrivate && (
          <div className="absolute bottom-3 left-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
            {project.liveUrl && (
              <span className="px-3 py-1.5 bg-white/15 backdrop-blur-sm text-white text-xs font-medium rounded-lg">
                Live Demo
              </span>
            )}
            <span className="px-3 py-1.5 bg-white/15 backdrop-blur-sm text-white text-xs font-medium rounded-lg">
              View Details
            </span>
          </div>
        )}
      </div>

      {/* Card content */}
      <div className="p-4 sm:p-5 flex flex-col gap-3 flex-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-base lg:text-lg font-bold text-foreground group-hover:text-primary transition-colors leading-tight line-clamp-2">
            {project.title}
          </h3>
        </div>

        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
          {project.description}
        </p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 4).map((tech, i) => (
            <span key={i} className="px-2 py-0.5 bg-primary/10 text-primary text-xs font-medium rounded-md">
              {tech}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span className="px-2 py-0.5 bg-muted text-muted-foreground text-xs font-medium rounded-md">
              +{project.technologies.length - 4}
            </span>
          )}
        </div>

        {/* Action buttons */}
        <div className="flex flex-wrap gap-2 pt-1 mt-auto">
          {project.isPrivate ? (
            <Button variant="outline" size="sm" className="flex-1 text-xs" disabled>
              <Lock size={12} className="mr-1.5" />
              Confidential
            </Button>
          ) : (
            <>
              {project.liveUrl && (
                <Button
                  variant="default"
                  size="sm"
                  className="flex-1 text-xs"
                  onClick={(e) => { e.stopPropagation(); window.open(project.liveUrl, '_blank', 'noopener,noreferrer'); }}
                >
                  <ExternalLink size={12} className="mr-1.5" />
                  Live Demo
                </Button>
              )}
              {project.githubUrl && (
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 text-xs"
                  onClick={(e) => { e.stopPropagation(); window.open(project.githubUrl, '_blank', 'noopener,noreferrer'); }}
                >
                  <Github size={12} className="mr-1.5" />
                  Code
                </Button>
              )}
              {!project.liveUrl && !project.githubUrl && (
                <Button variant="ghost" size="sm" className="flex-1 text-xs" disabled>
                  View Details
                </Button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  </motion.div>
);

const ImageSwiper = ({ images, title, isImageLoaded, isPrivate }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const canSwipe = images.length > 1 && !isPrivate;

  const nextImage = () => setCurrentIndex((prev) => (prev + 1) % images.length);
  const prevImage = () => setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));

  useEffect(() => {
    if (!canSwipe) return undefined;

    const onKey = (event) => {
      if (event.key === 'ArrowRight') {
        setCurrentIndex((prev) => (prev + 1) % images.length);
      }
      if (event.key === 'ArrowLeft') {
        setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
      }
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [canSwipe, images.length]);

  useEffect(() => {
    if (!fullscreen) return undefined;

    const onKey = (event) => {
      if (event.key !== 'Escape') return;
      event.stopPropagation();
      event.preventDefault();
      setFullscreen(false);
    };

    document.addEventListener('keydown', onKey, true);
    return () => document.removeEventListener('keydown', onKey, true);
  }, [fullscreen]);

  const currentSrc = images[currentIndex];
  const loaded = isImageLoaded(currentSrc);

  return (
    <div className="relative w-full h-full overflow-hidden">
      <motion.div
        className="relative w-full h-full z-10"
        drag={canSwipe ? 'x' : false}
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.18}
        onDragEnd={(_, info) => {
          if (info.offset.x < -48) nextImage();
          else if (info.offset.x > 48) prevImage();
        }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-0"
          >
            {loaded ? (
              <Image
                src={currentSrc}
                alt={`${title} screenshot`}
                fill
                sizes="90vw"
                draggable={false}
                className={`object-contain ${isPrivate ? 'blur-lg' : ''}`}
              />
            ) : (
              <ImagePlaceholder className="w-full h-full" />
            )}
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {!isPrivate && (
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            setFullscreen(true);
          }}
          className="absolute bottom-4 left-4 z-20 inline-flex items-center gap-1.5 px-3 py-1 bg-background/80 border border-primary/30 backdrop-blur-sm text-foreground text-xs font-semibold rounded-full hover:bg-primary hover:text-primary-foreground transition-colors"
          aria-label="View screenshot full screen"
        >
          <Maximize2 size={14} />
          Full screen
        </button>
      )}

      {canSwipe && (
        <>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); prevImage(); }}
            className="absolute left-2 top-1/2 -translate-y-1/2 w-9 h-9 bg-background/80 backdrop-blur-sm border border-primary/40 hover:bg-primary hover:text-primary-foreground rounded-full flex items-center justify-center text-foreground transition-all shadow-lg z-20"
            aria-label="Previous image"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); nextImage(); }}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 bg-background/80 backdrop-blur-sm border border-primary/40 hover:bg-primary hover:text-primary-foreground rounded-full flex items-center justify-center text-foreground transition-all shadow-lg z-20"
            aria-label="Next image"
          >
            <ChevronRight size={18} />
          </button>
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-3 z-20">
            <div className="flex gap-1.5">
              {images.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={(e) => { e.stopPropagation(); setCurrentIndex(index); }}
                  aria-label={`Show image ${index + 1}`}
                  className={`h-1.5 rounded-full transition-all ${index === currentIndex ? 'bg-primary w-5' : 'bg-primary/40 w-1.5'}`}
                />
              ))}
            </div>
            <span className="px-2 py-0.5 rounded-full bg-background/80 border border-primary/30 text-foreground text-xs font-semibold">
              {currentIndex + 1} / {images.length}
            </span>
          </div>
        </>
      )}

      <AnimatePresence>
        {fullscreen && !isPrivate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] bg-black/95 flex items-center justify-center p-4 md:p-8"
            onClick={() => setFullscreen(false)}
          >
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                setFullscreen(false);
              }}
              className="absolute top-4 right-4 z-20 w-10 h-10 flex items-center justify-center rounded-full bg-background/80 border border-primary/40 hover:bg-primary hover:text-primary-foreground backdrop-blur-sm text-foreground transition-colors shadow-lg"
              aria-label="Close full screen"
            >
              <X size={20} />
            </button>

            <div
              className="relative w-full h-[90vh]"
              onClick={(event) => event.stopPropagation()}
            >
              {loaded ? (
                <Image
                  src={currentSrc}
                  alt={`${title} screenshot`}
                  fill
                  sizes="100vw"
                  draggable={false}
                  className="object-contain"
                />
              ) : (
                <ImagePlaceholder className="w-full h-full" />
              )}
            </div>

            {canSwipe && (
              <>
                <button
                  type="button"
                  onClick={(event) => { event.stopPropagation(); prevImage(); }}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-background/80 backdrop-blur-sm border border-primary/40 hover:bg-primary hover:text-primary-foreground rounded-full flex items-center justify-center text-foreground transition-all shadow-lg"
                  aria-label="Previous image"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  type="button"
                  onClick={(event) => { event.stopPropagation(); nextImage(); }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-background/80 backdrop-blur-sm border border-primary/40 hover:bg-primary hover:text-primary-foreground rounded-full flex items-center justify-center text-foreground transition-all shadow-lg"
                  aria-label="Next image"
                >
                  <ChevronRight size={20} />
                </button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const modalContent = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.06, delayChildren: 0.12 },
  },
};

const modalItem = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] } },
};

const ProjectModal = ({ project, projects, onClose, onSelectProject, isImageLoaded, reduceMotion }) => {
  const projectIndex = projects.findIndex((item) => item.id === project.id);
  const previousProject = projectIndex > 0 ? projects[projectIndex - 1] : null;
  const nextProject = projectIndex >= 0 && projectIndex < projects.length - 1 ? projects[projectIndex + 1] : null;

  useEffect(() => {
    const handleEscape = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [onClose]);

  const contentVariants = reduceMotion
    ? { hidden: {}, show: {} }
    : modalContent;
  const itemVariants = reduceMotion
    ? { hidden: { opacity: 1, y: 0 }, show: { opacity: 1, y: 0 } }
    : modalItem;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 bg-black/80 backdrop-blur-lg z-[100] flex items-center justify-center p-2 md:p-4 lg:p-6"
      onClick={onClose}
    >
      <motion.div
        initial={reduceMotion ? { opacity: 0 } : { scale: 0.88, opacity: 0, y: 40 }}
        animate={reduceMotion ? { opacity: 1 } : { scale: 1, opacity: 1, y: 0 }}
        exit={reduceMotion ? { opacity: 0 } : { scale: 0.88, opacity: 0, y: 40 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="relative bg-background rounded-2xl md:rounded-3xl w-full max-w-6xl max-h-[95vh] overflow-hidden shadow-[0_32px_80px_rgba(0,0,0,0.5)] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative mx-auto aspect-video w-full max-w-[calc(100%-4.5rem)] shrink-0 bg-muted sm:max-w-[calc(100%-6rem)] md:max-h-[52vh] md:max-w-none">
          <ImageSwiper
            key={project.id}
            images={project.images}
            title={project.title}
            isImageLoaded={isImageLoaded}
            isPrivate={project.isPrivate}
          />

          <div className="absolute top-4 left-4 z-20 flex gap-2">
            {project.isPrivate ? (
              <span className="flex items-center gap-1.5 px-3 py-1.5 bg-destructive/90 backdrop-blur-sm text-destructive-foreground text-xs font-bold rounded-full shadow-lg">
                <Shield size={12} />
                NDA / Private
              </span>
            ) : project.featured ? (
              <span className="px-3 py-1.5 bg-primary/90 backdrop-blur-sm text-primary-foreground text-xs font-bold rounded-full shadow-lg">
                Featured
              </span>
            ) : null}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 z-20 w-10 h-10 flex items-center justify-center rounded-full bg-background/80 border border-primary/40 hover:bg-primary hover:text-primary-foreground backdrop-blur-sm text-foreground transition-colors shadow-lg"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>

          <span className="absolute bottom-4 right-4 z-20 px-3 py-1 bg-background/80 border border-primary/30 backdrop-blur-sm text-foreground text-xs font-semibold rounded-full">
            {project.year}
          </span>
          <span className="pointer-events-none absolute top-4 left-1/2 z-20 -translate-x-1/2 rounded-full border border-primary/30 bg-background/80 px-2.5 py-1 text-xs font-semibold text-foreground backdrop-blur-sm">
            {projectIndex + 1} / {projects.length}
          </span>
        </div>

        <div className="overflow-y-auto flex-1">
          <motion.div
            key={project.id}
            variants={contentVariants}
            initial="hidden"
            animate="show"
            className="flex flex-col"
          >
            {project.isPrivate && (
              <motion.div variants={itemVariants} className="mx-6 md:mx-8 mt-6 p-4 bg-destructive/8 border border-destructive/20 rounded-xl flex items-start gap-3">
                <Shield size={20} className="text-destructive shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-foreground mb-0.5">Private Enterprise Project</h4>
                  <p className="text-sm text-muted-foreground">
                    This project was developed for Groupe Chiali under NDA. Screenshots and sensitive implementation details are confidential.
                  </p>
                </div>
              </motion.div>
            )}

            <div className="grid grid-cols-1 gap-8 px-14 py-6 md:grid-cols-3 md:px-16 md:py-8">
              <div className="md:col-span-2 flex flex-col gap-4">
                <div className="flex flex-col gap-3">
                  {project.role && (
                    <motion.p variants={itemVariants} className="text-sm font-medium text-primary">
                      {project.role}
                    </motion.p>
                  )}
                  <motion.div variants={itemVariants} className="flex items-center gap-3 flex-wrap">
                    <h3 className="text-2xl md:text-3xl font-bold text-foreground leading-tight">
                      {project.title}
                    </h3>
                    {project.isPrivate && (
                      <span className="flex items-center gap-1 px-2.5 py-1 bg-destructive/10 text-destructive text-xs font-semibold rounded-full border border-destructive/20">
                        <Shield size={10} />
                        NDA
                      </span>
                    )}
                  </motion.div>
                  <motion.p variants={itemVariants} className="text-base text-muted-foreground leading-relaxed">
                    {project.description}
                  </motion.p>
                </div>

                {project.highlights?.length > 0 && (
                  <motion.ul variants={itemVariants} className="flex flex-col gap-2.5">
                    {project.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-2.5 text-sm text-muted-foreground leading-relaxed">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </motion.ul>
                )}

                {project.results && (
                  <motion.p variants={itemVariants} className="rounded-xl border border-primary/30 bg-primary/10 px-4 py-3 text-sm text-foreground">
                    {project.results}
                  </motion.p>
                )}

                {!project.isPrivate ? (
                  <motion.div variants={itemVariants} className="flex gap-3 pt-2 flex-wrap">
                    {project.liveUrl && (
                      <Link href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                        <motion.button
                          type="button"
                          className="px-6 py-3 bg-primary text-primary-foreground rounded-xl text-sm font-semibold hover:bg-primary/90 transition-colors flex items-center gap-2 shadow-lg shadow-primary/20"
                          whileHover={{ scale: 1.03, y: -1 }}
                          whileTap={{ scale: 0.97 }}
                        >
                          <ExternalLink size={16} />
                          View Live Site
                        </motion.button>
                      </Link>
                    )}
                    {project.githubUrl && (
                      <Link href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <motion.button
                          type="button"
                          className="px-6 py-3 bg-muted/50 text-foreground rounded-xl text-sm font-semibold hover:bg-muted/80 transition-colors flex items-center gap-2 border border-border"
                          whileHover={{ scale: 1.03, y: -1 }}
                          whileTap={{ scale: 0.97 }}
                        >
                          <Github size={16} />
                          Source Code
                        </motion.button>
                      </Link>
                    )}
                  </motion.div>
                ) : (
                  <motion.div variants={itemVariants} className="pt-2">
                    <Button variant="outline" disabled className="gap-2">
                      <Lock size={14} />
                      Confidential — Not Available Publicly
                    </Button>
                  </motion.div>
                )}
              </div>

              <motion.div variants={itemVariants} className="flex flex-col gap-3">
                <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-widest">
                  Tech Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 bg-muted/40 text-foreground text-xs font-medium rounded-lg border border-border hover:border-primary/40 hover:bg-primary/5 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        <button
          type="button"
          disabled={!previousProject}
          onClick={() => previousProject && onSelectProject(previousProject)}
          aria-label="Previous project"
          className="absolute bottom-6 left-2 z-30 inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background/90 text-foreground shadow-lg backdrop-blur-sm transition-colors hover:border-primary hover:text-primary disabled:pointer-events-none disabled:opacity-40 md:bottom-8 md:left-4"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          type="button"
          disabled={!nextProject}
          onClick={() => nextProject && onSelectProject(nextProject)}
          aria-label="Next project"
          className="absolute bottom-6 right-2 z-30 inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background/90 text-foreground shadow-lg backdrop-blur-sm transition-colors hover:border-primary hover:text-primary disabled:pointer-events-none disabled:opacity-40 md:bottom-8 md:right-4"
        >
          <ChevronRight size={18} />
        </button>
      </motion.div>
    </motion.div>
  );
};

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const { shouldReduceMotion } = usePerformanceMode();

  const categoriesWithCounts = useMemo(() =>
    categories.map(cat => ({
      ...cat,
      count: cat.id === 'all'
        ? projectsData.length
        : projectsData.filter(p => p.category === cat.id).length
    })),
    []
  );

  const filteredProjects = useMemo(() =>
    selectedCategory === 'all'
      ? projectsData
      : projectsData.filter(project => project.category === selectedCategory),
    [selectedCategory]
  );

  const allProjectImages = useMemo(() =>
    projectsData.flatMap(p => [p.thumbnail, ...p.images]),
    []
  );

  const { ref: projectsRef, isImageLoaded } = useLazyLoadMultiple(allProjectImages, {
    threshold: 0.1,
    rootMargin: '200px'
  });

  return (
    <>
      <section ref={projectsRef} className="relative overflow-hidden py-20 px-3 lg:px-10">
        <ProjectsBokeh reduceMotion={shouldReduceMotion} />
        <div className="relative z-10 max-w-7xl mx-auto">
          {/* Section header */}
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block mb-4 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium uppercase tracking-wide">
              Selected work
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4">
              My Projects
            </h2>
            <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
              A collection of work spanning SaaS tools, enterprise systems, digital commerce, and more
            </p>
          </motion.div>

          {/* Category filter */}
          <CategoryFilter
            categoriesWithCounts={categoriesWithCounts}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />

          {/* Project grid — responsive masonry */}
          <AnimatePresence mode="wait">
            {filteredProjects.length > 0 ? (
              <motion.div
                key={selectedCategory}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 md:gap-6"
              >
                {filteredProjects.map((project, index) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    index={index}
                    reduceMotion={shouldReduceMotion}
                    onCardClick={setSelectedProject}
                    isImageLoaded={isImageLoaded}
                  />
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-24"
              >
                <Search size={56} className="mx-auto mb-4 text-muted-foreground/50" />
                <h3 className="text-xl font-bold text-foreground mb-2">No projects found</h3>
                <p className="text-muted-foreground text-sm">Try selecting a different category</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* GitHub CTA */}
          <motion.div
            className="text-center mt-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <Link href="https://github.com/sarimAbdelbari" target="_blank" rel="noopener noreferrer">
              <motion.button
                className="px-8 py-3.5 bg-primary text-primary-foreground rounded-full font-medium hover:bg-primary/90 transition-colors shadow-lg hover:shadow-xl inline-flex items-center gap-2 text-sm md:text-base"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Github size={18} />
                View More on GitHub
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Project modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            projects={filteredProjects}
            onClose={() => setSelectedProject(null)}
            onSelectProject={setSelectedProject}
            isImageLoaded={isImageLoaded}
            reduceMotion={shouldReduceMotion}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default Projects;
