'use client';
import Link from 'next/link';
import Image from 'next/image';

export default function Internship() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 text-white py-20 px-4 sm:px-6 lg:px-10 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold mb-6">
                🎓 Launch Your Tech Career
              </div>
              <h1 className="text-5xl sm:text-6xl font-bold mb-6 leading-tight">
                Internship Programs for <span className="text-yellow-300">Future Tech Leaders</span>
              </h1>
              <p className="text-xl text-gray-200 mb-8 leading-relaxed">
                Gain real-world experience in Web Development, App Development, Digital Marketing, and more. Perfect for college students and knowledge seekers looking to kickstart their tech career.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="#apply" className="bg-white text-indigo-700 px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition-all">
                  Apply Now
                </a>
                <a href="#programs" className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-xl font-bold hover:bg-white/20 transition-all border-2 border-white/30">
                  View Programs
                </a>
              </div>
            </div>
            <div className="relative hidden md:block">
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
                <div className="aspect-video bg-gradient-to-br from-white/20 to-white/5 rounded-xl flex items-center justify-center">
                  <div className="text-8xl">👨‍💻</div>
                </div>
                <div className="mt-6 space-y-4">
                  <div className="bg-white/10 rounded-lg p-4">
                    <div className="flex items-center">
                      <div className="text-3xl mr-4">🚀</div>
                      <div>
                        <div className="font-bold">100+ Students Trained</div>
                        <div className="text-sm text-gray-300">Successfully completed internships</div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white/10 rounded-lg p-4">
                    <div className="flex items-center">
                      <div className="text-3xl mr-4">💼</div>
                      <div>
                        <div className="font-bold">Real Projects</div>
                        <div className="text-sm text-gray-300">Work on live client projects</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Our Internship */}
      <section className="py-20 px-4 sm:px-6 lg:px-10 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Intern with Help Me Buddy?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We don't just teach—we prepare you for the real tech industry with hands-on experience
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: '💻',
                title: 'Real Project Experience',
                description: 'Work on actual client projects, not just dummy assignments'
              },
              {
                icon: '👨‍🏫',
                title: 'Industry Mentorship',
                description: 'Learn directly from experienced developers and digital marketers'
              },
              {
                icon: '📜',
                title: 'Certificate & Letter',
                description: 'Get internship certificate and experience letter for your resume'
              },
              {
                icon: '🎯',
                title: 'Skill Development',
                description: 'Master in-demand technologies used by top companies'
              },
              {
                icon: '🤝',
                title: 'Placement Support',
                description: 'Get job referrals and interview preparation assistance'
              },
              {
                icon: '⏰',
                title: 'Flexible Schedule',
                description: 'Work remotely with flexible hours suitable for students'
              },
              {
                icon: '🌟',
                title: 'Portfolio Building',
                description: 'Build impressive portfolio with real-world projects'
              },
              {
                icon: '💰',
                title: 'Performance-Based Stipend',
                description: 'Top performers receive stipend based on contribution'
              }
            ].map((benefit, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all">
                <div className="text-5xl mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Internship Domains */}
      <section className="py-20 px-4 sm:px-6 lg:px-10 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Internship Domains</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose from multiple tech domains based on your interest and career goals
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: '🌐',
                title: 'Web Development',
                description: 'Learn HTML, CSS, JavaScript, React, Next.js, Node.js',
                skills: ['Frontend Development', 'Backend Development', 'Full Stack', 'Responsive Design'],
                color: 'from-blue-500 to-cyan-600'
              },
              {
                icon: '📱',
                title: 'App Development',
                description: 'Master React Native, Flutter, and mobile app creation',
                skills: ['Android Development', 'iOS Development', 'Cross-Platform', 'UI/UX Design'],
                color: 'from-green-500 to-teal-600'
              },
              {
                icon: '🎨',
                title: 'Graphics Design',
                description: 'Work with Adobe Suite, Figma, and design principles',
                skills: ['UI/UX Design', 'Brand Identity', 'Social Media Graphics', 'Illustrations'],
                color: 'from-pink-500 to-purple-600'
              },
              {
                icon: '📊',
                title: 'Digital Marketing',
                description: 'Learn SEO, social media, content, and paid advertising',
                skills: ['SEO Optimization', 'Social Media Marketing', 'Content Strategy', 'Google Ads'],
                color: 'from-orange-500 to-red-600'
              },
              {
                icon: '🔍',
                title: 'SEO Specialist',
                description: 'Master search engine optimization and analytics',
                skills: ['On-Page SEO', 'Off-Page SEO', 'Technical SEO', 'Google Analytics'],
                color: 'from-indigo-500 to-blue-600'
              },
              {
                icon: '💼',
                title: 'Business Development',
                description: 'Learn client acquisition, sales, and relationship management',
                skills: ['Lead Generation', 'Client Communication', 'Proposal Writing', 'CRM Management'],
                color: 'from-purple-500 to-indigo-600'
              }
            ].map((domain, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200 hover:shadow-2xl transition-all">
                <div className={`bg-gradient-to-br ${domain.color} p-6 text-white`}>
                  <div className="text-5xl mb-4">{domain.icon}</div>
                  <h3 className="text-2xl font-bold mb-2">{domain.title}</h3>
                  <p className="text-white/90">{domain.description}</p>
                </div>
                <div className="p-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Skills You'll Learn:</h4>
                  <div className="flex flex-wrap gap-2">
                    {domain.skills.map((skill, idx) => (
                      <span key={idx} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Internship Programs/Packages */}
      <section id="programs" className="py-20 px-4 sm:px-6 lg:px-10 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Internship Programs & Packages</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Flexible programs designed for college students and working professionals
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: '1 Month Internship',
                duration: '4 Weeks',
                price: 'FREE',
                popular: false,
                features: [
                  'Basic training in chosen domain',
                  '1 mini project',
                  'Weekly mentorship sessions',
                  'Internship certificate',
                  'Community access',
                  'Learning resources'
                ],
                ideal: 'Ideal for: Beginners & College Students'
              },
              {
                name: '3 Month Internship',
                duration: '12 Weeks',
                price: '₹2,999',
                popular: true,
                features: [
                  'In-depth domain training',
                  '2-3 real client projects',
                  'Daily mentor support',
                  'Certificate + Experience letter',
                  'Portfolio building',
                  'Placement assistance',
                  'Performance-based stipend',
                  'LinkedIn recommendation'
                ],
                ideal: 'Ideal for: Serious learners & Job seekers'
              },
              {
                name: '6 Month Internship',
                duration: '24 Weeks',
                price: '₹4,999',
                popular: false,
                features: [
                  'Advanced training program',
                  '4-5 complex projects',
                  'Dedicated mentor assignment',
                  'Certificate + Strong LOR',
                  'Full portfolio development',
                  'Priority placement support',
                  'Guaranteed stipend',
                  'Team leadership opportunity',
                  'Industry networking'
                ],
                ideal: 'Ideal for: Career builders & Graduates'
              }
            ].map((program, index) => (
              <div key={index} className={`bg-white rounded-2xl shadow-lg overflow-hidden ${program.popular ? 'ring-4 ring-purple-500 relative' : ''}`}>
                {program.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-purple-500 text-white px-6 py-1 rounded-full text-sm font-bold z-10">
                    Most Popular
                  </div>
                )}
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{program.name}</h3>
                  <div className="text-sm text-gray-600 mb-4">{program.duration}</div>
                  <div className="mb-6">
                    <span className="text-4xl font-bold text-indigo-600">{program.price}</span>
                    {program.price !== 'FREE' && <span className="text-gray-600"> (One-time fee)</span>}
                  </div>
                  <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-3 mb-6">
                    <p className="text-sm text-indigo-800 font-medium">{program.ideal}</p>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {program.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start text-gray-700">
                        <svg className="w-5 h-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <a href="#apply" className={`block text-center px-6 py-3 rounded-xl font-bold transition-all ${
                    program.popular 
                      ? 'bg-purple-600 text-white hover:bg-purple-700' 
                      : 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200'
                  }`}>
                    Apply Now
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 text-white text-center">
            <h3 className="text-2xl font-bold mb-4">🎓 Special Discount for College Students!</h3>
            <p className="text-lg mb-4">Use your college ID to get additional 20% OFF on paid internship programs</p>
            <p className="text-sm text-indigo-200">*Valid college ID card required during application</p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 sm:px-6 lg:px-10 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">How Our Internship Works</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Simple 5-step process from application to completion
            </p>
          </div>

          <div className="grid md:grid-cols-5 gap-8">
            {[
              {
                step: '01',
                icon: '📝',
                title: 'Apply Online',
                description: 'Fill the application form with your details and preferred domain'
              },
              {
                step: '02',
                icon: '📞',
                title: 'Interview',
                description: 'Quick interview to understand your goals and skill level'
              },
              {
                step: '03',
                icon: '🎯',
                title: 'Onboarding',
                description: 'Get assigned a mentor and receive training materials'
              },
              {
                step: '04',
                icon: '💼',
                title: 'Work on Projects',
                description: 'Start working on real projects with mentor guidance'
              },
              {
                step: '05',
                icon: '🎓',
                title: 'Certificate',
                description: 'Complete internship and receive certificate + letter'
              }
            ].map((step, index) => (
              <div key={index} className="relative text-center">
                <div className="bg-indigo-100 text-indigo-600 w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {step.step}
                </div>
                <div className="text-4xl mb-4">{step.icon}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600 text-sm">{step.description}</p>
                {index < 4 && (
                  <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-indigo-200" style={{transform: 'translateX(-50%)'}}></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements & Eligibility */}
      <section className="py-20 px-4 sm:px-6 lg:px-10 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Who Can Apply?</h2>
              <div className="space-y-4">
                {[
                  'College students (Any year, Any branch)',
                  'Recent graduates looking for industry experience',
                  'Working professionals wanting to switch careers',
                  'Anyone passionate about learning tech skills',
                  'No prior experience required for beginners',
                  'Basic computer knowledge is sufficient'
                ].map((item, index) => (
                  <div key={index} className="flex items-start">
                    <svg className="w-6 h-6 text-green-500 mr-3 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">What You'll Need</h2>
              <div className="space-y-4">
                {[
                  'Laptop/Desktop with internet connection',
                  'Minimum 10-15 hours per week commitment',
                  'Willingness to learn and take feedback',
                  'Good communication skills',
                  'Resume/CV (for application)',
                  'Valid student ID (for student discounts)'
                ].map((item, index) => (
                  <div key={index} className="flex items-start">
                    <svg className="w-6 h-6 text-indigo-500 mr-3 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20 px-4 sm:px-6 lg:px-10 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Success Stories from Our Interns</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Hear from students who transformed their careers through our internship program
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Priya Sharma',
                role: 'Web Developer Intern → Now at Tech Startup',
                image: '👩‍💻',
                quote: 'The 3-month internship gave me real project experience that helped me land a job right after graduation. Highly recommend!'
              },
              {
                name: 'Rahul Kumar',
                role: 'Digital Marketing Intern → Freelancer',
                image: '👨‍💼',
                quote: 'I learned SEO, social media marketing, and got to work on actual client campaigns. Now I\'m running my own digital agency!'
              },
              {
                name: 'Anjali Verma',
                role: 'App Development Intern → Software Engineer',
                image: '👩‍🔬',
                quote: 'The mentorship was amazing! My mentor helped me build a strong portfolio which impressed recruiters during campus placements.'
              }
            ].map((story, index) => (
              <div key={index} className="bg-gradient-to-br from-indigo-50 to-purple-50 p-8 rounded-2xl border border-indigo-200">
                <div className="text-6xl mb-4 text-center">{story.image}</div>
                <div className="mb-4">
                  <div className="text-yellow-400 text-2xl mb-2">★★★★★</div>
                  <p className="text-gray-700 italic mb-4">"{story.quote}"</p>
                </div>
                <div>
                  <div className="font-bold text-gray-900">{story.name}</div>
                  <div className="text-sm text-gray-600">{story.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-10 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Our Internship Impact</h2>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto">
              Numbers that showcase our commitment to student success
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { number: '500+', label: 'Interns Trained' },
              { number: '6', label: 'Tech Domains' },
              { number: '85%', label: 'Placement Rate' },
              { number: '4.8/5', label: 'Intern Satisfaction' }
            ].map((stat, index) => (
              <div key={index} className="text-center p-6 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/20">
                <div className="text-5xl font-bold mb-2">{stat.number}</div>
                <div className="text-lg text-gray-200">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application CTA Section */}
      <section id="apply" className="py-20 px-4 sm:px-6 lg:px-10 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Start Your Tech Journey?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Apply now for our internship program and take the first step towards your dream tech career
          </p>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-8">
            <div className="grid md:grid-cols-2 gap-6 text-left">
              <div className="flex items-start">
                <div className="text-3xl mr-4">📧</div>
                <div>
                  <div className="font-semibold mb-1">Email Your Resume</div>
                  <a href="mailto:internship@helpmebuddy.com" className="text-indigo-300 hover:text-indigo-200">
                    internship@helpmebuddy.com
                  </a>
                </div>
              </div>
              <div className="flex items-start">
                <div className="text-3xl mr-4">📞</div>
                <div>
                  <div className="font-semibold mb-1">Call for Quick Query</div>
                  <a href="tel:+919119142242" className="text-indigo-300 hover:text-indigo-200">
                    +91 91191 42242
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="/contact" className="bg-indigo-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-indigo-700 transition-all">
              Apply Through Contact Form
            </a>
            <a href="https://wa.me/919119142242?text=Hi, I want to apply for internship program" target="_blank" rel="noopener noreferrer" className="bg-green-500 text-white px-8 py-4 rounded-xl font-bold hover:bg-green-600 transition-all flex items-center">
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-10 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-6">
            {[
              {
                q: 'Is this internship suitable for beginners with no prior experience?',
                a: 'Yes! Our internship programs are designed for all levels. We have beginners who start from scratch and learn step by step with proper guidance from mentors.'
              },
              {
                q: 'Will I get a stipend during the internship?',
                a: 'The 1-month free program doesn\'t include stipend. For 3 and 6-month programs, top performers receive performance-based stipend based on their contribution and project quality.'
              },
              {
                q: 'Can I do this internship along with my college studies?',
                a: 'Absolutely! Our internship is designed to be flexible. You can work remotely and manage your schedule around college classes. We only require 10-15 hours per week commitment.'
              },
              {
                q: 'What kind of certificate will I receive?',
                a: 'You will receive an official Internship Completion Certificate from Help Me Buddy IT Pvt Ltd. For 3 and 6-month programs, you also get an Experience Letter that you can add to your resume and LinkedIn.'
              },
              {
                q: 'Do you provide placement assistance after internship?',
                a: 'Yes! We provide job referrals, interview preparation, resume building, and connect you with hiring partners. Many of our interns have been placed in companies through our network.'
              }
            ].map((faq, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-lg font-bold text-gray-900 mb-2 flex items-start">
                  <span className="text-indigo-600 mr-2">Q:</span>
                  {faq.q}
                </h3>
                <p className="text-gray-700 ml-6">
                  <span className="text-green-600 font-bold mr-2">A:</span>
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
