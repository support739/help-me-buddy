import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import portfolioData from '../../../data/portfolio.json';

const buildFallbackGallery = (project, placeholders) => {
  const baseImage = project.thumbnail || {
    src: placeholders.large,
    alt: `${project.title} preview`,
    blurDataURL: placeholders.blur
  };

  return [
    {
      src: baseImage.src,
      alt: baseImage.alt,
      caption: 'Primary interface preview.',
      blurDataURL: baseImage.blurDataURL
    },
    {
      src: baseImage.src,
      alt: baseImage.alt,
      caption: 'Key experience section.',
      blurDataURL: baseImage.blurDataURL
    },
    {
      src: baseImage.src,
      alt: baseImage.alt,
      caption: 'Supporting flow highlights.',
      blurDataURL: baseImage.blurDataURL
    }
  ];
};

export default function PortfolioDetail({ params }) {
  const project = portfolioData.projects.find((item) => item.slug === params.slug);

  if (!project) {
    notFound();
  }

  const placeholders = portfolioData.placeholders;
  const caseStudy = project.caseStudy || {};
  const hero = caseStudy.hero || project.thumbnail || {
    src: placeholders.large,
    alt: `${project.title} hero`,
    blurDataURL: placeholders.blur
  };
  const metrics = caseStudy.metrics?.length
    ? caseStudy.metrics
    : [
        { label: 'Engagement lift', value: '+25%' },
        { label: 'Conversion rate', value: '+18%' },
        { label: 'Time on page', value: '+30%' }
      ];
  const highlights = caseStudy.highlights?.length
    ? caseStudy.highlights
    : ['Clear story flow', 'Focused CTA path', 'Responsive layout'];
  const solution = caseStudy.solution?.length
    ? caseStudy.solution
    : ['Defined a clear information hierarchy.', 'Built a modular component system.', 'Optimized for speed and clarity.'];
  const gallery = caseStudy.gallery?.length
    ? caseStudy.gallery
    : buildFallbackGallery(project, placeholders);

  return (
    <main className="min-h-screen bg-[#f7f4ee] text-slate-900">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#f6f1e8]">
        <div className="absolute -top-24 right-0 h-72 w-72 rounded-full bg-amber-300/30 blur-3xl"></div>
        <div className="absolute -bottom-24 left-0 h-72 w-72 rounded-full bg-sky-300/25 blur-3xl"></div>
        <div className="max-w-6xl mx-auto px-6 py-16 lg:py-20">
          <Link href="/portfolio" className="inline-flex items-center text-sm font-semibold text-slate-600 hover:text-slate-900">
            <span className="mr-2">←</span>
            Back to Portfolio
          </Link>

          <div className="mt-10 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] items-center">
            <div>
              <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.2em] text-slate-500">
                <span>{project.category}</span>
                <span className="h-1 w-1 rounded-full bg-slate-400"></span>
                <span>{project.year}</span>
                <span className="h-1 w-1 rounded-full bg-slate-400"></span>
                <span>{project.client}</span>
              </div>
              <h1 className="mt-4 text-4xl sm:text-5xl font-semibold text-slate-900 leading-tight">
                {project.title}
              </h1>
              <p className="mt-4 text-lg text-slate-700 leading-relaxed">
                {caseStudy.intro || project.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                {(caseStudy.services || project.tags || []).slice(0, 4).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-slate-300/70 bg-white/80 px-4 py-2 text-xs font-semibold text-slate-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/20 hover:bg-slate-800"
                >
                  Start a Project
                </Link>
                <a
                  href="#case-study"
                  className="rounded-xl border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 hover:border-slate-400"
                >
                  View Case Study
                </a>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -right-6 -top-6 h-24 w-24 rounded-3xl bg-white/70 shadow-xl"></div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/80 shadow-2xl">
                <Image
                  src={hero.src}
                  alt={hero.alt}
                  fill
                  className="object-cover"
                  placeholder="blur"
                  blurDataURL={hero.blurDataURL}
                />
              </div>
              <div className="absolute -bottom-6 -left-6 rounded-2xl bg-white px-4 py-3 text-xs font-semibold text-slate-700 shadow-lg">
                {project.results}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics */}
      <section className="max-w-6xl mx-auto px-6 -mt-10 pb-10">
        <div className="rounded-3xl border border-slate-200 bg-white/95 shadow-xl backdrop-blur">
          <div className="grid gap-6 px-6 py-6 sm:grid-cols-3">
            {metrics.map((item, index) => (
              <div
                key={item.label}
                className={`sm:pl-6 ${index === 0 ? '' : 'sm:border-l sm:border-slate-200'}`}
              >
                <div className="text-3xl font-semibold text-slate-900">{item.value}</div>
                <div className="mt-2 text-sm text-slate-500">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Study */}
      <section id="case-study" className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-3xl bg-white p-8 shadow-xl border border-slate-200">
            <h2 className="text-2xl font-semibold text-slate-900">Project Overview</h2>
            <p className="mt-4 text-slate-700 leading-relaxed">
              {caseStudy.challenge ||
                'A focused rebuild to strengthen clarity, improve the journey, and convert interest into action.'}
            </p>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Timeline</div>
                <div className="mt-2 text-sm font-semibold text-slate-800">{caseStudy.timeline || '6-10 weeks'}</div>
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Role</div>
                <div className="mt-2 text-sm font-semibold text-slate-800">{caseStudy.role || 'Strategy and Delivery'}</div>
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Deliverables</div>
                <div className="mt-2 space-y-1 text-sm text-slate-700">
                  {(caseStudy.deliverables || ['Website design', 'Development', 'Launch support']).map((item) => (
                    <div key={item}>{item}</div>
                  ))}
                </div>
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Technology</div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {(caseStudy.stack || project.tags || []).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-slate-900 text-white p-8 shadow-xl">
            <h2 className="text-2xl font-semibold">Challenge and Goals</h2>
            <p className="mt-4 text-slate-200 leading-relaxed">
              {caseStudy.challenge ||
                'Create a confident digital story that builds trust quickly and highlights the right outcomes.'}
            </p>
            <div className="mt-6 space-y-3">
              {highlights.map((item) => (
                <div key={item} className="flex items-start gap-3 text-sm">
                  <span className="mt-1 h-2 w-2 rounded-full bg-amber-300"></span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Solution */}
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <div className="rounded-3xl bg-white p-8 shadow-xl border border-slate-200">
          <h2 className="text-2xl font-semibold text-slate-900">Solution Breakdown</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {solution.map((item, index) => (
              <div key={item} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <div className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                  Step {String(index + 1).padStart(2, '0')}
                </div>
                <p className="mt-3 text-sm text-slate-700 leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-slate-900">Visual Highlights</h2>
          <span className="text-sm text-slate-500">Placeholder imagery</span>
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {gallery.map((image) => (
            <figure key={image.caption} className="rounded-2xl bg-white p-4 shadow-lg border border-slate-200">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover"
                  placeholder="blur"
                  blurDataURL={image.blurDataURL}
                />
              </div>
              <figcaption className="mt-3 text-sm text-slate-600">{image.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Results */}
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <div className="rounded-3xl bg-slate-900 text-white p-10 shadow-xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-2xl font-semibold">Outcome Snapshot</h2>
              <p className="mt-3 text-slate-200">
                {project.results} and a clear story that keeps prospects moving forward.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {metrics.map((item) => (
                <div key={item.label} className="rounded-2xl bg-white/10 p-4">
                  <div className="text-xl font-semibold">{item.value}</div>
                  <div className="text-xs text-slate-300">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#f0ebe4] py-16">
        <div className="max-w-5xl mx-auto px-6">
          <div className="rounded-3xl bg-white p-10 shadow-xl border border-slate-200 text-center">
            <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900">Ready for your own momentum?</h2>
            <p className="mt-4 text-slate-600">
              Tell us about your project goals and we will build a bold, conversion-focused case study site.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white hover:bg-slate-800"
              >
                Book a Consultation
              </Link>
              <Link
                href="/portfolio"
                className="rounded-xl border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 hover:border-slate-400"
              >
                Explore More Work
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
