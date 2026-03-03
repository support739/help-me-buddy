'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import portfolioData from '../../data/portfolio.json';

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('all');

  const categories = portfolioData.categories;
  const projects = portfolioData.projects;

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary via-blue-600 to-indigo-700 text-white py-20 px-4 sm:px-6 lg:px-10 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <div className="inline-block bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold mb-6">
            💼 Our Work Speaks For Itself
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold mb-6 leading-tight">
            Portfolio of <span className="text-yellow-300">Successful Projects</span>
          </h1>
          <p className="text-xl text-gray-200 mb-8 max-w-3xl mx-auto leading-relaxed">
            Explore our diverse range of web development, app development, design, and digital marketing projects delivered for clients across industries
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="#projects" className="bg-white text-primary px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition-all">
              View Projects
            </a>
            <a href="/contact" className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-xl font-bold hover:bg-white/20 transition-all border-2 border-white/30">
              Start Your Project
            </a>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-10 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {[
              { number: '500+', label: 'Projects Completed', icon: '✅' },
              { number: '350+', label: 'Happy Clients', icon: '😊' },
              { number: '98%', label: 'Client Satisfaction', icon: '⭐' },
              { number: '6+', label: 'Years Experience', icon: '🏆' }
            ].map((stat, index) => (
              <div key={index} className="bg-white p-6 md:p-8 rounded-2xl shadow-lg text-center hover:shadow-xl transition-all">
                <div className="text-4xl md:text-5xl mb-3">{stat.icon}</div>
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">{stat.number}</div>
                <div className="text-sm md:text-base text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Filter & Projects */}
      <section id="projects" className="py-20 px-4 sm:px-6 lg:px-10 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Featured Projects</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Browse through our portfolio of successful projects across different domains
            </p>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveFilter(category.id)}
                className={`px-4 md:px-6 py-2 md:py-3 rounded-xl font-semibold transition-all text-sm md:text-base ${
                  activeFilter === category.id
                    ? 'bg-primary text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {filteredProjects.map((project) => (
              <Link
                key={project.id}
                href={`/portfolio/${project.slug}`}
                className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group"
              >
                {/* Project Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={project.thumbnail.src}
                    alt={project.thumbnail.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    placeholder="blur"
                    blurDataURL={project.thumbnail.blurDataURL}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent"></div>
                  <div className="absolute left-4 bottom-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-gray-800">
                    {project.category.toUpperCase()}
                  </div>
                </div>

                {/* Project Details */}
                <div className="p-6">
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">{project.title}</h3>
                  <p className="text-gray-600 mb-4 leading-relaxed text-sm md:text-base">{project.description}</p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="bg-blue-50 text-primary px-3 py-1 rounded-full text-xs font-semibold"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Client & Results */}
                  <div className="border-t border-gray-200 pt-4 space-y-2">
                    <div className="flex items-center text-sm">
                      <span className="text-gray-500 font-medium mr-2">Client:</span>
                      <span className="text-gray-900 font-semibold">{project.client}</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <span className="text-gray-500 font-medium mr-2">Results:</span>
                      <span className="text-green-600 font-semibold">{project.results}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* No Projects Message */}
          {filteredProjects.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🔍</div>
              <p className="text-xl text-gray-600">No projects found in this category</p>
            </div>
          )}
        </div>
      </section>

      {/* Technologies We Use */}
      <section className="py-20 px-4 sm:px-6 lg:px-10 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Technologies We Master</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We use cutting-edge technologies to deliver high-quality solutions
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6">
            {[
              { name: 'React', icon: '⚛️' },
              { name: 'Next.js', icon: '▲' },
              { name: 'Node.js', icon: '🟢' },
              { name: 'Flutter', icon: '📱' },
              { name: 'WordPress', icon: '📝' },
              { name: 'Figma', icon: '🎨' },
              { name: 'MongoDB', icon: '🍃' },
              { name: 'MySQL', icon: '🐬' },
              { name: 'AWS', icon: '☁️' },
              { name: 'Firebase', icon: '🔥' },
              { name: 'Stripe', icon: '💳' },
              { name: 'Google Analytics', icon: '📊' }
            ].map((tech, index) => (
              <div
                key={index}
                className="bg-white p-4 md:p-6 rounded-xl shadow-md hover:shadow-lg transition-all text-center"
              >
                <div className="text-3xl md:text-4xl mb-2 md:mb-3">{tech.icon}</div>
                <div className="text-xs md:text-sm font-semibold text-gray-700">{tech.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="py-20 px-4 sm:px-6 lg:px-10 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Industries We Serve</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Delivering specialized solutions across diverse industries
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-8">
            {[
              { name: 'Healthcare', icon: '🏥', link: '/industries/clinics-labs' },
              { name: 'Food & Beverage', icon: '🍽️', link: '/industries/restaurants' },
              { name: 'Beauty & Wellness', icon: '💇', link: '/industries/salons-spas' },
              { name: 'Education', icon: '📚', link: '/industries/coaching-institutes' },
              { name: 'Manufacturing', icon: '🏭', link: '/industries/manufacturing' },
              { name: 'Startups', icon: '🚀', link: '/industries/startups' }
            ].map((industry, index) => (
              <Link
                key={index}
                href={industry.link}
                className="bg-gradient-to-br from-gray-50 to-white p-4 md:p-6 rounded-xl shadow-md hover:shadow-xl transition-all text-center border border-gray-200 group"
              >
                <div className="text-4xl md:text-5xl mb-2 md:mb-3">{industry.icon}</div>
                <div className="text-xs md:text-sm font-semibold text-gray-700 group-hover:text-primary transition-colors">
                  {industry.name}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="py-20 px-4 sm:px-6 lg:px-10 bg-gradient-to-br from-primary via-blue-600 to-indigo-700 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">What Our Clients Say</h2>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto">
              Don't just take our word for it - hear from our satisfied clients
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                name: 'Dr. Rajesh Kumar',
                role: 'Clinic Director',
                quote: 'The website they developed for our clinic has improved patient bookings by 300%. Professional work and excellent support!',
                rating: 5
              },
              {
                name: 'Priya Sharma',
                role: 'Restaurant Owner',
                quote: 'Our online ordering app has been a game-changer. The team delivered exactly what we needed on time and within budget.',
                rating: 5
              },
              {
                name: 'Amit Patel',
                role: 'Manufacturing CEO',
                quote: 'Their digital marketing services helped us reach global B2B clients. Our online inquiries increased by 250%!',
                rating: 5
              }
            ].map((testimonial, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-lg p-6 md:p-8 rounded-2xl border border-white/20"
              >
                <div className="text-yellow-400 text-xl md:text-2xl mb-4">
                  {'★'.repeat(testimonial.rating)}
                </div>
                <p className="text-white/90 mb-6 italic leading-relaxed text-sm md:text-base">
                  "{testimonial.quote}"
                </p>
                <div className="border-t border-white/20 pt-4">
                  <div className="font-bold text-base md:text-lg">{testimonial.name}</div>
                  <div className="text-sm text-white/70">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-10 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Project Process</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A proven 5-step process to deliver exceptional results
            </p>
          </div>

          <div className="grid md:grid-cols-5 gap-6 md:gap-4">
            {[
              { step: '01', icon: '🎯', title: 'Discovery', description: 'Understanding your goals and requirements' },
              { step: '02', icon: '📋', title: 'Planning', description: 'Creating detailed project roadmap' },
              { step: '03', icon: '⚙️', title: 'Development', description: 'Building your solution with best practices' },
              { step: '04', icon: '🧪', title: 'Testing', description: 'Rigorous quality assurance' },
              { step: '05', icon: '🚀', title: 'Launch', description: 'Deployment and ongoing support' }
            ].map((process, index) => (
              <div key={index} className="relative text-center">
                <div className="bg-primary text-white w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center text-lg md:text-2xl font-bold mx-auto mb-4">
                  {process.step}
                </div>
                <div className="text-3xl md:text-4xl mb-3">{process.icon}</div>
                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2">{process.title}</h3>
                <p className="text-sm md:text-base text-gray-600">{process.description}</p>
                {index < 4 && (
                  <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-primary/20" style={{transform: 'translateX(-50%)'}}></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-10 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Start Your Project?</h2>
          <p className="text-lg md:text-xl text-gray-300 mb-8">
            Let's discuss your project requirements and create something amazing together
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-4">
            <a
              href="/contact"
              className="bg-primary text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-700 transition-all inline-block"
            >
              Get Free Consultation
            </a>
            <a
              href="tel:+919119142242"
              className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-xl font-bold hover:bg-white/20 transition-all border-2 border-white/30 inline-block"
            >
              Call: +91 91191 42242
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
