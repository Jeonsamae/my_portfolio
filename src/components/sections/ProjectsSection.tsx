'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { FiGithub, FiArrowUpRight } from 'react-icons/fi';
import { fadeUp } from '@/lib/animations';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import { projects } from '@/data/portfolio';

type Project = (typeof projects)[number];

function TechTags({ tech, small = false }: { tech: string[]; small?: boolean }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {tech.map((t) => (
        <span
          key={t}
          className={`${
            small ? 'px-1.5 py-0.5 text-[10px]' : 'px-2 py-1 text-[11px]'
          } rounded border border-pink-500/30 bg-pink-50 font-semibold uppercase tracking-wide text-pink-700 dark:border-pink-400/30 dark:bg-pink-500/10 dark:text-pink-300`}
        >
          {t}
        </span>
      ))}
    </div>
  );
}

function ProjectImage({ project, sizes, featured = false }: { project: Project; sizes: string; featured?: boolean }) {
  return (
    <div className="absolute inset-0 bg-linear-to-br from-pink-50 to-fuchsia-100/70 dark:from-pink-500/10 dark:to-fuchsia-500/15">
      {project.image && (
        <div className={`absolute ${featured ? 'inset-4 sm:inset-6' : 'inset-3'}`}>
          <Image
            src={project.image}
            alt=""
            fill
            sizes={sizes}
            className="object-contain object-center motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.03]"
          />
        </div>
      )}
    </div>
  );
}

function FeaturedCard({ project }: { project: Project }) {
  return (
    <motion.article
      variants={fadeUp}
      className="grid overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm md:grid-cols-2 dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none"
    >
      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative block aspect-[4/3] max-h-80 overflow-hidden focus-visible:z-10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-pink-500 md:aspect-auto md:max-h-none md:min-h-80"
        aria-label={`Open ${project.title}`}
      >
        <ProjectImage project={project} sizes="(min-width: 1200px) 576px, (min-width: 768px) 50vw, 100vw" featured />
      </a>

      <div className="flex flex-col justify-center gap-4 p-6 sm:p-8 lg:p-10">
        <h3 className="text-2xl leading-tight font-extrabold tracking-tight text-gray-900 lg:text-3xl dark:text-white">
          {project.title}
        </h3>

        <p className="text-sm leading-relaxed text-gray-600 dark:text-white/65">
          {project.description}
        </p>

        <TechTags tech={project.tech} />

        <div className="mt-1 flex flex-wrap items-center gap-3">
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-md bg-linear-to-r from-pink-600 to-fuchsia-600 px-5 py-2.5 text-xs font-bold tracking-wide text-white uppercase transition-shadow hover:shadow-lg hover:shadow-pink-500/25 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pink-500"
          >
            View Project <FiArrowUpRight size={16} />
          </a>
          {project.github !== '#' && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-md border border-gray-200 px-5 py-2.5 text-xs font-bold tracking-wide text-gray-600 uppercase transition-colors hover:border-pink-400 hover:text-pink-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pink-500 dark:border-white/15 dark:text-white/65 dark:hover:text-pink-300"
            >
              <FiGithub size={14} /> Code
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.a
      variants={fadeUp}
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-colors hover:border-pink-400/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pink-500 dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none dark:hover:border-pink-400/60"
    >
      <div className="relative aspect-[16/10] max-h-52 overflow-hidden">
        <ProjectImage project={project} sizes="(min-width: 1200px) 276px, (min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" />
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="flex items-start justify-between gap-2 text-sm leading-snug font-bold text-gray-900 transition-colors group-hover:text-pink-700 dark:text-white dark:group-hover:text-pink-300">
          <span>{project.title}</span>
          <FiArrowUpRight aria-hidden="true" className="mt-0.5 shrink-0 text-pink-600 dark:text-pink-400" size={14} />
        </h3>
        <p className="line-clamp-3 text-sm leading-relaxed text-gray-600 dark:text-white/65">
          {project.description}
        </p>
        <div className="mt-auto pt-1">
          <TechTags tech={project.tech.slice(0, 3)} small />
        </div>
      </div>
    </motion.a>
  );
}

export default function ProjectsSection() {
  const [featured, ...rest] = projects;

  return (
    <SectionWrapper id="projects" className="scroll-mt-16">
      <div className="mx-auto max-w-6xl">
        <motion.header
          variants={fadeUp}
          className="mb-8 grid gap-3 md:mb-10 md:grid-cols-[1fr_auto] md:items-end md:gap-8"
        >
          <h2 className="text-4xl leading-none font-black tracking-tight text-gray-900 sm:text-5xl lg:text-6xl dark:text-white">
            Featured Projects
          </h2>
          <p className="max-w-xs text-sm leading-relaxed text-gray-600 md:text-right dark:text-white/65">
            A selection of work, from client websites to full-stack web apps.
          </p>
        </motion.header>

        <FeaturedCard project={featured} />

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {rest.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
