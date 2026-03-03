
'use client';
import Image from 'next/image';

export default function About() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section 
        className="text-secondary px-4 py-24 relative overflow-hidden"
        style={{
          backgroundImage: 'linear-gradient(135deg, rgba(6, 115, 214, 0.95), rgba(26, 26, 26, 0.9)), url("/assets/optimized/photo-1522071820081-009f0129c71c-2.webp")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 drop-shadow-lg animate-fade-in-up">
            About Help Me Buddy IT
          </h1>
          <p className="text-xl md:text-2xl mb-4 opacity-90 max-w-4xl mx-auto leading-relaxed">
            Empowering Businesses Through Innovation & Technology
          </p>
          <p className="text-lg opacity-80 max-w-3xl mx-auto">
            Your trusted partner for digital transformation since 2019
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">7+</div>
              <p className="text-gray-600 font-semibold">Years Experience</p>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">500+</div>
              <p className="text-gray-600 font-semibold">Projects Delivered</p>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">300+</div>
              <p className="text-gray-600 font-semibold">Happy Clients</p>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">50+</div>
              <p className="text-gray-600 font-semibold">Team Members</p>
            </div>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-charcoal mb-6">
                Our Story
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                Founded in 2017, Help Me Buddy IT Pvt Ltd emerged from a simple vision: to make cutting-edge technology accessible to businesses of all sizes. Based in Anand, Gujarat, India, we started as The Software House with passionate developers who understood exactly how quality IT services should be delivered.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                From web development focus in 2018 to office expansion in 2019, we've grown exponentially. Today, with over 7 years of experience, we serve clients across India and internationally, including our expansion into Canada. We deliver innovative web applications, mobile solutions, AI-powered services, and digital marketing strategies that drive real business results.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                We don't just build software—we build relationships. Our commitment to quality, transparency, and client success has resulted in 75% of our projects evolving into long-term partnerships. We also nurture future IT talent through our structured internship program for college students.
              </p>
            </div>
            <div className="relative">
              <Image 
                src="/assets/optimized/photo-1600880292203-757bb62b4baf.webp" 
                alt="Team collaboration"
                width={600} height={400}
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-primary text-white p-6 rounded-xl shadow-lg max-w-xs">
                <p className="font-semibold text-lg">
                  "Making believe in possibilities by simplified technologies"
                </p>
                <p className="text-sm mt-2 opacity-90">Our tagline & commitment</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-charcoal mb-4">
              Mission & Vision
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Guiding principles that drive everything we do
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-primary to-blue-700 text-white p-10 rounded-2xl shadow-xl transform hover:scale-105 transition-all duration-300">
              <div className="text-6xl mb-6">🎯</div>
              <h3 className="text-3xl font-bold mb-4">Our Mission</h3>
              <p className="text-lg leading-relaxed opacity-95">
                To deliver exceptional IT solutions that simplify complex challenges and accelerate business growth for our clients worldwide. We strive to be the technology partner that businesses trust for innovation, reliability, and measurable results.
              </p>
            </div>
            <div className="bg-gradient-to-br from-gray-800 to-charcoal text-white p-10 rounded-2xl shadow-xl transform hover:scale-105 transition-all duration-300">
              <div className="text-6xl mb-6">🔭</div>
              <h3 className="text-3xl font-bold mb-4">Our Vision</h3>
              <p className="text-lg leading-relaxed opacity-95">
                To be the leading IT partner in India and beyond, recognized globally for innovation, excellence, and transformative digital experiences that empower businesses to reach their full potential in the digital age.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-charcoal mb-4">
              Why Choose Us?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              What sets us apart in the competitive IT landscape
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-soft hover:shadow-lg transition-all duration-300">
              <div className="text-5xl mb-4">⚡</div>
              <h3 className="text-2xl font-bold mb-3 text-charcoal">Speed & Efficiency</h3>
              <p className="text-gray-700 leading-relaxed">
                Quick turnaround times without compromising quality. We value your time and deliver projects on schedule.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-soft hover:shadow-lg transition-all duration-300">
              <div className="text-5xl mb-4">💰</div>
              <h3 className="text-2xl font-bold mb-3 text-charcoal">Affordable Pricing</h3>
              <p className="text-gray-700 leading-relaxed">
                Competitive rates and flexible payment plans that make quality IT services accessible to all businesses.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-soft hover:shadow-lg transition-all duration-300">
              <div className="text-5xl mb-4">🎨</div>
              <h3 className="text-2xl font-bold mb-3 text-charcoal">Custom Solutions</h3>
              <p className="text-gray-700 leading-relaxed">
                Tailored solutions built specifically for your business needs—not one-size-fits-all templates.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-soft hover:shadow-lg transition-all duration-300">
              <div className="text-5xl mb-4">🛡️</div>
              <h3 className="text-2xl font-bold mb-3 text-charcoal">Reliable Support</h3>
              <p className="text-gray-700 leading-relaxed">
                Dedicated post-launch support and maintenance to ensure your digital assets run smoothly 24/7.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-soft hover:shadow-lg transition-all duration-300">
              <div className="text-5xl mb-4">🚀</div>
              <h3 className="text-2xl font-bold mb-3 text-charcoal">Latest Technology</h3>
              <p className="text-gray-700 leading-relaxed">
                We stay updated with the latest tech trends to give you competitive advantages in your market.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-soft hover:shadow-lg transition-all duration-300">
              <div className="text-5xl mb-4">🤝</div>
              <h3 className="text-2xl font-bold mb-3 text-charcoal">Partnership Approach</h3>
              <p className="text-gray-700 leading-relaxed">
                We work as an extension of your team, not just a vendor. Your success is our success.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-charcoal mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide our work and relationships
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-6 bg-blue-50 rounded-xl hover:bg-blue-100 transition-all duration-300">
              <div className="text-5xl mb-4">💡</div>
              <h3 className="text-xl font-bold mb-2 text-charcoal">Innovation</h3>
              <p className="text-gray-700 leading-relaxed">
                Embracing cutting-edge technologies and creative thinking to solve unique challenges.
              </p>
            </div>
            <div className="text-center p-6 bg-green-50 rounded-xl hover:bg-green-100 transition-all duration-300">
              <div className="text-5xl mb-4">🔒</div>
              <h3 className="text-xl font-bold mb-2 text-charcoal">Integrity</h3>
              <p className="text-gray-700 leading-relaxed">
                Maintaining the highest standards of honesty and transparency in all our dealings.
              </p>
            </div>
            <div className="text-center p-6 bg-purple-50 rounded-xl hover:bg-purple-100 transition-all duration-300">
              <div className="text-5xl mb-4">🌟</div>
              <h3 className="text-xl font-bold mb-2 text-charcoal">Excellence</h3>
              <p className="text-gray-700 leading-relaxed">
                Striving for the highest quality in every project, every time, without exception.
              </p>
            </div>
            <div className="text-center p-6 bg-orange-50 rounded-xl hover:bg-orange-100 transition-all duration-300">
              <div className="text-5xl mb-4">❤️</div>
              <h3 className="text-xl font-bold mb-2 text-charcoal">Client-First</h3>
              <p className="text-gray-700 leading-relaxed">
                Putting client needs at the center of everything we do, ensuring satisfaction.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Journey Timeline */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-charcoal mb-4">
              Our Journey
            </h2>
            <p className="text-xl text-gray-600">
              Milestones that shaped our growth
            </p>
          </div>
          <div className="relative">
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-primary"></div>
            
            {/* 2017 */}
            <div className="mb-12 flex flex-col md:flex-row items-center">
              <div className="flex-1 md:text-right md:pr-12 mb-4 md:mb-0">
                <div className="bg-white p-6 rounded-xl shadow-soft hover:shadow-lg transition-all duration-300">
                  <h3 className="text-2xl font-bold text-primary mb-2">2017: Founded</h3>
                  <p className="text-gray-700 leading-relaxed">
                    The Software House was set up in 2017 – software developers who understood very well how the Help Me Buddy should be done.
                  </p>
                </div>
              </div>
              <div className="relative z-10">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold shadow-lg">
                  1
                </div>
              </div>
              <div className="flex-1 md:pl-12"></div>
            </div>

            {/* 2018 */}
            <div className="mb-12 flex flex-col md:flex-row items-center">
              <div className="flex-1 md:pr-12"></div>
              <div className="relative z-10">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold shadow-lg">
                  2
                </div>
              </div>
              <div className="flex-1 md:pl-12 mb-4 md:mb-0">
                <div className="bg-white p-6 rounded-xl shadow-soft hover:shadow-lg transition-all duration-300">
                  <h3 className="text-2xl font-bold text-primary mb-2">2018: Focus on Web Developments</h3>
                  <p className="text-gray-700 leading-relaxed">
                    From the very beginning, we have focused on creating the environment that would attract the greatest IT talents. And we succeeded.
                  </p>
                </div>
              </div>
            </div>

            {/* 2019 */}
            <div className="mb-12 flex flex-col md:flex-row items-center">
              <div className="flex-1 md:text-right md:pr-12 mb-4 md:mb-0">
                <div className="bg-white p-6 rounded-xl shadow-soft hover:shadow-lg transition-all duration-300">
                  <h3 className="text-2xl font-bold text-primary mb-2">2019: Office Expansion</h3>
                  <p className="text-gray-700 leading-relaxed">
                    During the years, The Help Me Buddy has completed multiple custom software development projects. 75% of them evolved into long-term partnerships.
                  </p>
                </div>
              </div>
              <div className="relative z-10">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold shadow-lg">
                  3
                </div>
              </div>
              <div className="flex-1 md:pl-12"></div>
            </div>

            {/* 2020 */}
            <div className="mb-12 flex flex-col md:flex-row items-center">
              <div className="flex-1 md:pr-12"></div>
              <div className="relative z-10">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold shadow-lg">
                  4
                </div>
              </div>
              <div className="flex-1 md:pl-12 mb-4 md:mb-0">
                <div className="bg-white p-6 rounded-xl shadow-soft hover:shadow-lg transition-all duration-300">
                  <h3 className="text-2xl font-bold text-primary mb-2">2020: Fastest Growth in India</h3>
                  <p className="text-gray-700 leading-relaxed">
                    These demanding projects resulted in perfecting our Help Me Buddy process. Its quality is confirmed by 5-star client reviews.
                  </p>
                </div>
              </div>
            </div>

            {/* 2021 */}
            <div className="mb-12 flex flex-col md:flex-row items-center">
              <div className="flex-1 md:text-right md:pr-12 mb-4 md:mb-0">
                <div className="bg-white p-6 rounded-xl shadow-soft hover:shadow-lg transition-all duration-300">
                  <h3 className="text-2xl font-bold text-primary mb-2">2021: 5th Anniversary</h3>
                  <p className="text-gray-700 leading-relaxed">
                    The recent sign of our success is that we can completed 5 years. But it is not the end of our company's story – we aim to grow even bigger by taking on the most ambitious projects.
                  </p>
                </div>
              </div>
              <div className="relative z-10">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold shadow-lg">
                  5
                </div>
              </div>
              <div className="flex-1 md:pl-12"></div>
            </div>

            {/* 2022 */}
            <div className="mb-12 flex flex-col md:flex-row items-center">
              <div className="flex-1 md:pr-12"></div>
              <div className="relative z-10">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold shadow-lg">
                  6
                </div>
              </div>
              <div className="flex-1 md:pl-12 mb-4 md:mb-0">
                <div className="bg-white p-6 rounded-xl shadow-soft hover:shadow-lg transition-all duration-300">
                  <h3 className="text-2xl font-bold text-primary mb-2">2022: Continuous Improvement and Learning</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Our commitment to continuous improvement ensures that Help Me Buddy remains agile, quickly adapting to new trends and technologies in the IT world.
                  </p>
                </div>
              </div>
            </div>

            {/* 2023 */}
            <div className="mb-12 flex flex-col md:flex-row items-center">
              <div className="flex-1 md:text-right md:pr-12 mb-4 md:mb-0">
                <div className="bg-white p-6 rounded-xl shadow-soft hover:shadow-lg transition-all duration-300">
                  <h3 className="text-2xl font-bold text-primary mb-2">2023: Expansion into Canada</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Help Me Buddy is excited to announce our expansion into Canada, where our new branch will extend our IT services to a broader market.
                  </p>
                </div>
              </div>
              <div className="relative z-10">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold shadow-lg">
                  7
                </div>
              </div>
              <div className="flex-1 md:pl-12"></div>
            </div>

            {/* 2024 */}
            <div className="mb-12 flex flex-col md:flex-row items-center">
              <div className="flex-1 md:pr-12"></div>
              <div className="relative z-10">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold shadow-lg">
                  8
                </div>
              </div>
              <div className="flex-1 md:pl-12 mb-4 md:mb-0">
                <div className="bg-white p-6 rounded-xl shadow-soft hover:shadow-lg transition-all duration-300">
                  <h3 className="text-2xl font-bold text-primary mb-2">2024: Global Reach</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Our international presence allows Help Me Buddy to offer IT services that are both locally relevant and globally impactful.
                  </p>
                </div>
              </div>
            </div>

            {/* 2025 */}
            <div className="flex flex-col md:flex-row items-center">
              <div className="flex-1 md:text-right md:pr-12 mb-4 md:mb-0">
                <div className="bg-white p-6 rounded-xl shadow-soft hover:shadow-lg transition-all duration-300 border-2 border-primary">
                  <h3 className="text-2xl font-bold text-primary mb-2">2025: AI Innovation & Talent Development</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Launched cutting-edge AI-powered solutions and intelligent automation services. Initiated a structured internship program to nurture college students, providing hands-on industry experience and mentorship to shape the next generation of IT professionals.
                  </p>
                </div>
              </div>
              <div className="relative z-10">
                <div className="w-12 h-12 bg-gradient-to-r from-primary to-blue-700 rounded-full flex items-center justify-center text-white font-bold shadow-lg">
                  ⭐
                </div>
              </div>
              <div className="flex-1 md:pl-12"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Technologies & Expertise */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-charcoal mb-4">
              Our Technology Stack
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We work with cutting-edge technologies to build robust solutions
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {[
              { name: 'React.js', logo: '/assets/optimized/react-original.webp' },
              { name: 'Next.js', logo: '/assets/optimized/nextjs-original.webp' },
              { name: 'Node.js', logo: '/assets/optimized/nodejs-original-2.webp' },
              { name: 'Python', logo: '/assets/optimized/python-original-2.webp' },
              { name: 'PHP', logo: '/assets/optimized/php-original-2.webp' },
              { name: 'MongoDB', logo: '/assets/optimized/mongodb-original.webp' },
              { name: 'MySQL', logo: '/assets/optimized/mysql-original.webp' },
              { name: 'AWS', logo: '/assets/optimized/amazonwebservices-original-wordmark.webp' },
              { name: 'Docker', logo: '/assets/optimized/docker-original.webp' },
              { name: 'WordPress', logo: '/assets/optimized/wordpress-plain-2.webp' },
              { name: 'Shopify', logo: '/assets/optimized/shopify-2.webp' },
              { name: 'Flutter', logo: '/assets/optimized/flutter-original.webp' }
            ].map((tech, index) => (
              <div key={index} className="bg-white p-6 rounded-lg text-center hover:shadow-lg transition-all duration-300 transform hover:scale-110 border border-gray-200 hover:border-primary group">
                <Image 
                  src={tech.logo} 
                  alt={tech.name}
                  width={64} height={64}
                  className="mx-auto mb-3 object-contain group-hover:scale-110 transition-transform duration-300"
                />
                <p className="font-semibold text-charcoal text-sm">{tech.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-charcoal mb-4">
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Talented professionals dedicated to your success
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-soft hover:shadow-lg transition-all duration-300 text-center group">
              <div className="w-32 h-32 bg-gradient-to-r from-primary to-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center text-5xl text-white group-hover:scale-110 transition-transform duration-300">
                👨‍💼
              </div>
              <h3 className="text-xl font-bold mb-1 text-charcoal">Raj Patel</h3>
              <p className="text-primary font-semibold mb-2">CEO & Founder</p>
              <p className="text-gray-600 text-sm">Visionary leader with 10+ years in IT</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-soft hover:shadow-lg transition-all duration-300 text-center group">
              <div className="w-32 h-32 bg-gradient-to-r from-green-500 to-green-600 rounded-full mx-auto mb-4 flex items-center justify-center text-5xl text-white group-hover:scale-110 transition-transform duration-300">
                👨‍💻
              </div>
              <h3 className="text-xl font-bold mb-1 text-charcoal">Amit Kumar</h3>
              <p className="text-primary font-semibold mb-2">CTO</p>
              <p className="text-gray-600 text-sm">Tech expert specializing in scalable solutions</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-soft hover:shadow-lg transition-all duration-300 text-center group">
              <div className="w-32 h-32 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center text-5xl text-white group-hover:scale-110 transition-transform duration-300">
                👩‍💼
              </div>
              <h3 className="text-xl font-bold mb-1 text-charcoal">Priya Sharma</h3>
              <p className="text-primary font-semibold mb-2">Lead Designer</p>
              <p className="text-gray-600 text-sm">Creative mind behind beautiful interfaces</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-soft hover:shadow-lg transition-all duration-300 text-center group">
              <div className="w-32 h-32 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full mx-auto mb-4 flex items-center justify-center text-5xl text-white group-hover:scale-110 transition-transform duration-300">
                👨‍💼
              </div>
              <h3 className="text-xl font-bold mb-1 text-charcoal">Vikram Singh</h3>
              <p className="text-primary font-semibold mb-2">Marketing Head</p>
              <p className="text-gray-600 text-sm">Digital marketing strategist & growth hacker</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-soft hover:shadow-lg transition-all duration-300 text-center group">
              <div className="w-32 h-32 bg-gradient-to-r from-pink-500 to-pink-600 rounded-full mx-auto mb-4 flex items-center justify-center text-5xl text-white group-hover:scale-110 transition-transform duration-300">
                👩‍💻
              </div>
              <h3 className="text-xl font-bold mb-1 text-charcoal">Sneha Verma</h3>
              <p className="text-primary font-semibold mb-2">Project Manager</p>
              <p className="text-gray-600 text-sm">Ensures timely delivery and client satisfaction</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-soft hover:shadow-lg transition-all duration-300 text-center group">
              <div className="w-32 h-32 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-full mx-auto mb-4 flex items-center justify-center text-5xl text-white group-hover:scale-110 transition-transform duration-300">
                👨‍🔧
              </div>
              <h3 className="text-xl font-bold mb-1 text-charcoal">Rohit Mehra</h3>
              <p className="text-primary font-semibold mb-2">Lead Developer</p>
              <p className="text-gray-600 text-sm">Full-stack developer & code architect</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-soft hover:shadow-lg transition-all duration-300 text-center group">
              <div className="w-32 h-32 bg-gradient-to-r from-blue-500 to-blue-700 rounded-full mx-auto mb-4 flex items-center justify-center text-5xl text-white group-hover:scale-110 transition-transform duration-300">
                👩‍🎨
              </div>
              <h3 className="text-xl font-bold mb-1 text-charcoal">Anjali Desai</h3>
              <p className="text-primary font-semibold mb-2">UI/UX Designer</p>
              <p className="text-gray-600 text-sm">Designs user-friendly and modern interfaces</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-soft hover:shadow-lg transition-all duration-300 text-center group">
              <div className="w-32 h-32 bg-gradient-to-r from-teal-500 to-teal-700 rounded-full mx-auto mb-4 flex items-center justify-center text-5xl text-white group-hover:scale-110 transition-transform duration-300">
                👨‍💻
              </div>
              <h3 className="text-xl font-bold mb-1 text-charcoal">Deepak Joshi</h3>
              <p className="text-primary font-semibold mb-2">QA Lead</p>
              <p className="text-gray-600 text-sm">Quality assurance & testing specialist</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-primary to-blue-700 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Let's discuss how we can help transform your business with the right technology solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="bg-white text-primary px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-md text-lg"
            >
              Get in Touch
            </a>
            <a
              href="tel:+919119142242"
              className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-primary transition-all duration-300 transform hover:scale-105 text-lg"
            >
              📞 Call +91 91191 42242
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}