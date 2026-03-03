'use client';
import Link from 'next/link'
import { useState } from 'react'

export default function GraphicsDesigning() {
  const [openFAQ, setOpenFAQ] = useState(null)

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index)
  }

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-pink-600 via-purple-700 to-pink-900 text-white py-20 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-10 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="absolute top-20 right-10 w-96 h-96 bg-purple-500 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-pink-500 rounded-full blur-3xl opacity-20"></div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <Link href="/services" className="inline-flex items-center text-white/80 hover:text-white mb-8 transition-colors group">
            <svg className="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Services
          </Link>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <div className="inline-block bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm mb-6 border border-white/20">
                🎨 Graphics Design Services
              </div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                Stunning <span className="text-yellow-300">Visual Designs</span> That Captivate
              </h1>
              <p className="text-xl text-pink-100 mb-8 leading-relaxed">
                Professional graphic design services that bring your brand to life. From logos to marketing materials, we create visuals that make an impact.
              </p>
              
              <div className="flex flex-wrap gap-4 mb-8">
                <div className="flex items-center bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
                  <svg className="w-5 h-5 mr-2 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm font-semibold">Unlimited Revisions</span>
                </div>
                <div className="flex items-center bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
                  <svg className="w-5 h-5 mr-2 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="text-sm font-semibold">Creative Excellence</span>
                </div>
                <div className="flex items-center bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
                  <svg className="w-5 h-5 mr-2 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm font-semibold">Fast Delivery</span>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-4">
                <a href="#pricing" className="bg-white text-pink-600 px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg inline-flex items-center">
                  View Pricing
                  <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </a>
                <a href="/contact" className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-xl font-bold hover:bg-white/20 transition-all duration-300 border-2 border-white/30 inline-flex items-center">
                  See Portfolio
                </a>
              </div>
            </div>
            
            <div className="relative animate-fade-in animate-delay-200">
              <div className="relative bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/20 shadow-2xl">
                <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 mb-4">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                  <div className="space-y-3">
                    <div className="bg-gradient-to-r from-pink-500 to-purple-500 rounded-lg p-4 text-center">
                      <div className="text-3xl mb-2">✨</div>
                      <div className="text-sm font-bold">Creative Design</div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-pink-500/20 rounded-lg p-3 text-center text-sm">Logo</div>
                      <div className="bg-purple-500/20 rounded-lg p-3 text-center text-sm">Branding</div>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-white/5 p-3 rounded-lg text-center">
                    <div className="text-2xl mb-1">🎨</div>
                    <div className="text-xs">Photoshop</div>
                  </div>
                  <div className="bg-white/5 p-3 rounded-lg text-center">
                    <div className="text-2xl mb-1">✏️</div>
                    <div className="text-xs">Illustrator</div>
                  </div>
                  <div className="bg-white/5 p-3 rounded-lg text-center">
                    <div className="text-2xl mb-1">📐</div>
                    <div className="text-xs">Figma</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What's Included Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-10 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">What's Included</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive graphic design services to elevate your brand's visual identity
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: '🎯',
                title: 'Logo Design',
                description: 'Memorable logos that represent your brand perfectly',
                features: ['3 unique concepts', 'Unlimited revisions', 'All file formats']
              },
              {
                icon: '📱',
                title: 'Social Media Graphics',
                description: 'Eye-catching designs for all social platforms',
                features: ['Post templates', 'Story designs', 'Cover images']
              },
              {
                icon: '📄',
                title: 'Marketing Materials',
                description: 'Professional print and digital marketing assets',
                features: ['Brochures & flyers', 'Business cards', 'Presentations']
              },
              {
                icon: '🎨',
                title: 'Brand Identity',
                description: 'Complete brand identity packages',
                features: ['Color palette', 'Typography', 'Brand guidelines']
              },
              {
                icon: '📊',
                title: 'Infographics',
                description: 'Data visualization that tells your story',
                features: ['Custom illustrations', 'Interactive elements', 'Print & web formats']
              },
              {
                icon: '🛍️',
                title: 'Packaging Design',
                description: 'Product packaging that stands out on shelves',
                features: ['3D mockups', 'Die-line creation', 'Print-ready files']
              },
              {
                icon: '📷',
                title: 'Photo Editing',
                description: 'Professional photo retouching and enhancement',
                features: ['Color correction', 'Background removal', 'Photo manipulation']
              },
              {
                icon: '🎬',
                title: 'Motion Graphics',
                description: 'Animated designs for video and social media',
                features: ['Logo animations', 'Explainer videos', 'Social media animations']
              },
              {
                icon: '💬',
                title: 'Ongoing Support',
                description: 'Continuous design support for your brand',
                features: ['Design revisions', 'New asset creation', 'Brand consistency']
              }
            ].map((item, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{item.description}</p>
                <ul className="space-y-2">
                  {item.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start text-sm text-gray-700">
                      <svg className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Design Tools Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-10 bg-gradient-to-br from-gray-900 via-gray-800 to-charcoal text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">Professional Design Tools</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Industry-standard software for creating stunning visuals
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-6 mb-12">
            <div className="text-center">
              <h3 className="text-lg font-bold mb-6 text-pink-400">Adobe Creative Cloud</h3>
              <div className="space-y-4">
                {[
                  { name: 'Photoshop', icon: '🎨', desc: 'Photo Editing' },
                  { name: 'Illustrator', icon: '✏️', desc: 'Vector Graphics' },
                  { name: 'InDesign', icon: '📄', desc: 'Layout Design' },
                  { name: 'After Effects', icon: '🎬', desc: 'Motion Graphics' }
                ].map((tech, index) => (
                  <div key={index} className="bg-white/5 backdrop-blur-sm p-4 rounded-xl border border-white/10 hover:border-pink-400/50 hover:bg-white/10 transition-all">
                    <div className="text-3xl mb-2">{tech.icon}</div>
                    <div className="font-semibold">{tech.name}</div>
                    <div className="text-xs text-gray-400">{tech.desc}</div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="text-center">
              <h3 className="text-lg font-bold mb-6 text-pink-400">Design Platforms</h3>
              <div className="space-y-4">
                {[
                  { name: 'Figma', icon: '📐', desc: 'UI/UX Design' },
                  { name: 'Sketch', icon: '💎', desc: 'Interface Design' },
                  { name: 'Canva Pro', icon: '🎯', desc: 'Quick Designs' },
                  { name: 'CorelDRAW', icon: '🖌️', desc: 'Vector Design' }
                ].map((tech, index) => (
                  <div key={index} className="bg-white/5 backdrop-blur-sm p-4 rounded-xl border border-white/10 hover:border-pink-400/50 hover:bg-white/10 transition-all">
                    <div className="text-3xl mb-2">{tech.icon}</div>
                    <div className="font-semibold">{tech.name}</div>
                    <div className="text-xs text-gray-400">{tech.desc}</div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="text-center">
              <h3 className="text-lg font-bold mb-6 text-pink-400">3D & Animation</h3>
              <div className="space-y-4">
                {[
                  { name: 'Blender', icon: '🎥', desc: '3D Modeling' },
                  { name: 'Cinema 4D', icon: '🎭', desc: '3D Animation' },
                  { name: 'Procreate', icon: '✍️', desc: 'Digital Painting' },
                  { name: 'Adobe XD', icon: '📱', desc: 'Prototyping' }
                ].map((tech, index) => (
                  <div key={index} className="bg-white/5 backdrop-blur-sm p-4 rounded-xl border border-white/10 hover:border-pink-400/50 hover:bg-white/10 transition-all">
                    <div className="text-3xl mb-2">{tech.icon}</div>
                    <div className="font-semibold">{tech.name}</div>
                    <div className="text-xs text-gray-400">{tech.desc}</div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="text-center">
              <h3 className="text-lg font-bold mb-6 text-pink-400">Assets & Resources</h3>
              <div className="space-y-4">
                {[
                  { name: 'Adobe Stock', icon: '📸', desc: 'Stock Photos' },
                  { name: 'Envato Elements', icon: '🎨', desc: 'Design Assets' },
                  { name: 'FontAwesome', icon: '🔤', desc: 'Icon Library' },
                  { name: 'Unsplash', icon: '🖼️', desc: 'Free Images' }
                ].map((tech, index) => (
                  <div key={index} className="bg-white/5 backdrop-blur-sm p-4 rounded-xl border border-white/10 hover:border-pink-400/50 hover:bg-white/10 transition-all">
                    <div className="text-3xl mb-2">{tech.icon}</div>
                    <div className="font-semibold">{tech.name}</div>
                    <div className="text-xs text-gray-400">{tech.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Plans Section */}
      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-10 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Transparent Pricing</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Affordable graphic design packages for businesses of all sizes
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Basic',
                price: '₹14,999',
                period: 'One-time',
                description: 'Perfect for startups',
                features: [
                  'Logo design (3 concepts)',
                  'Business card design',
                  '10 social media posts',
                  'Basic brand guidelines',
                  'Source files included',
                  '3 rounds of revisions',
                  '5 day delivery'
                ],
                popular: false,
                color: 'gray'
              },
              {
                name: 'Professional',
                price: '₹34,999',
                period: 'One-time',
                description: 'Most popular for growing brands',
                features: [
                  'Complete brand identity',
                  'Logo + variations',
                  '30 social media templates',
                  'Marketing materials (3 designs)',
                  'Brand style guide',
                  'Email signature design',
                  'Presentation template',
                  'All source files',
                  'Unlimited revisions',
                  '10 day delivery'
                ],
                popular: true,
                color: 'pink'
              },
              {
                name: 'Enterprise',
                price: '₹69,999+',
                period: 'Custom',
                description: 'For established businesses',
                features: [
                  'Complete brand overhaul',
                  'Advanced logo design',
                  'Unlimited design assets',
                  'Packaging design',
                  'Motion graphics',
                  'Video editing',
                  'Photography editing',
                  'Ongoing design support',
                  'Dedicated designer',
                  'Priority delivery',
                  'Unlimited revisions'
                ],
                popular: false,
                color: 'gray'
              }
            ].map((plan, index) => (
              <div key={index} className={`relative bg-white rounded-3xl shadow-xl ${plan.popular ? 'ring-4 ring-pink-600 transform scale-105' : 'border-2 border-gray-200'} p-8 hover:shadow-2xl transition-all duration-300`}>
                {plan.popular && (
                  <div className="absolute -top-5 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-pink-600 to-purple-600 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                      MOST POPULAR
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-gray-600 text-sm mb-4">{plan.description}</p>
                  <div className="mb-2">
                    <span className={`text-5xl font-bold ${plan.popular ? 'text-pink-600' : 'text-gray-900'}`}>{plan.price}</span>
                  </div>
                  <span className="text-gray-500 text-sm">{plan.period}</span>
                </div>
                
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start text-gray-700">
                      <svg className="w-5 h-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <a 
                  href="/contact" 
                  className={`block text-center py-4 px-6 rounded-xl font-bold transition-all duration-300 transform hover:scale-105 ${
                    plan.popular 
                      ? 'bg-gradient-to-r from-pink-600 to-purple-600 text-white shadow-lg hover:shadow-xl' 
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                >
                  Get Started
                </a>
              </div>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <p className="text-gray-600 mb-4">Need a custom solution? <a href="/contact" className="text-pink-600 font-semibold hover:underline">Contact us</a> for a personalized quote.</p>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-500">
              <span className="flex items-center">
                <svg className="w-4 h-4 mr-1 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                100% satisfaction guarantee
              </span>
              <span className="flex items-center">
                <svg className="w-4 h-4 mr-1 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                All source files included
              </span>
              <span className="flex items-center">
                <svg className="w-4 h-4 mr-1 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Commercial usage rights
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-10 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block bg-pink-600/10 px-4 py-2 rounded-full text-pink-600 font-semibold mb-4">
              🤖 AI-Powered FAQs
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">
              Get instant answers to common questions about our graphic design services
            </p>
          </div>
          
          <div className="space-y-4">
            {[
              {
                question: 'What file formats will I receive?',
                answer: 'You\'ll receive all major file formats including AI (Adobe Illustrator), PSD (Photoshop), PDF, SVG (vector), PNG (transparent and solid backgrounds), and JPG in various sizes. For web use, we provide optimized PNG and SVG files. For print, you\'ll get high-resolution PDF and EPS files. All source files are included so you have complete ownership and can make future edits.'
              },
              {
                question: 'How long does the design process take?',
                answer: 'Timelines vary by project complexity. Basic logos take 5-7 days, complete brand identity packages take 10-14 days, and comprehensive branding projects can take 3-4 weeks. We provide initial concepts within 2-3 business days. Rush delivery is available for an additional fee. We\'ll provide a detailed timeline during our initial consultation based on your specific needs.'
              },
              {
                question: 'Do you offer unlimited revisions?',
                answer: 'Our Professional and Enterprise packages include unlimited revisions until you\'re 100% satisfied. The Basic package includes 3 rounds of revisions. We believe in iterative design and want you to love the final result. Each revision round typically takes 2-3 business days. Major concept changes may be treated as new projects.'
              },
              {
                question: 'Can you match my existing brand style?',
                answer: 'Absolutely! We excel at creating designs that align with your existing brand identity. Just provide us with your brand guidelines, logos, color codes, and any reference materials. If you\'re looking to refresh or evolve your brand, we can modernize while maintaining brand recognition. We ensure consistency across all designed materials.'
              },
              {
                question: 'Do I own the rights to the designs?',
                answer: 'Yes! Upon final payment, you receive full commercial usage rights and complete ownership of all designs. This means you can use, modify, and reproduce the designs freely for your business. We transfer all copyrights to you. We may showcase the work in our portfolio unless you request confidentiality.'
              },
              {
                question: 'Can you design for both print and digital?',
                answer: 'Yes, we create designs optimized for both print and digital use. Print designs are created in CMYK color mode at 300 DPI or higher for crystal-clear printing. Digital designs use RGB color mode and are optimized for web and mobile screens. We ensure designs look perfect whether printed on business cards, billboards, or displayed on websites and social media.'
              },
              {
                question: 'What if I don\'t like the initial concepts?',
                answer: 'It\'s rare, but if you\'re not satisfied with initial concepts, we\'ll schedule a detailed feedback session to understand your vision better. We\'ll then create completely new concepts at no additional charge. Our goal is your complete satisfaction. Most clients love at least one concept from the initial presentation, which we then refine based on feedback.'
              },
              {
                question: 'Do you provide brand guidelines?',
                answer: 'Yes! Our Professional and Enterprise packages include comprehensive brand style guides detailing proper logo usage, color palettes (with specific codes), typography, spacing rules, incorrect usage examples, and more. This ensures brand consistency across all future materials. The guide serves as a reference for you and anyone working with your brand in the future.'
              }
            ].map((faq, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden border border-gray-200">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-8 py-6 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-gray-900 text-lg pr-8">{faq.question}</span>
                  <svg 
                    className={`w-6 h-6 text-pink-600 flex-shrink-0 transform transition-transform duration-300 ${openFAQ === index ? 'rotate-180' : ''}`}
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <div 
                  className={`px-8 overflow-hidden transition-all duration-300 ${
                    openFAQ === index ? 'max-h-96 pb-6' : 'max-h-0'
                  }`}
                >
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-12 text-center bg-gradient-to-r from-pink-600/10 to-purple-600/10 rounded-2xl p-8 border border-pink-600/20">
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Still have questions?</h3>
            <p className="text-gray-600 mb-6">Our design team is here to help! Get in touch for personalized answers.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="/contact" className="bg-pink-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-pink-700 transition-all duration-300 inline-flex items-center">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                Chat with Us
              </a>
              <a href="tel:+919119142242" className="bg-white text-pink-600 border-2 border-pink-600 px-8 py-3 rounded-xl font-bold hover:bg-pink-600 hover:text-white transition-all duration-300 inline-flex items-center">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                Call Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-10 bg-gradient-to-br from-pink-600 via-purple-700 to-pink-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="absolute top-10 left-10 w-72 h-72 bg-purple-500 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-pink-500 rounded-full blur-3xl opacity-20"></div>
        
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Ready to Transform<br />Your Brand Visually?
          </h2>
          <p className="text-xl text-pink-100 mb-8 max-w-3xl mx-auto leading-relaxed">
            Join 500+ brands who have elevated their visual identity with Help Me Buddy. 
            Let's create designs that make you stand out!
          </p>
          
          <div className="flex flex-wrap justify-center gap-6 mb-12">
            <div className="bg-white/10 backdrop-blur-md px-6 py-4 rounded-xl border border-white/20">
              <div className="text-3xl font-bold mb-1">500+</div>
              <div className="text-sm text-pink-100">Brands Designed</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md px-6 py-4 rounded-xl border border-white/20">
              <div className="text-3xl font-bold mb-1">99%</div>
              <div className="text-sm text-pink-100">Satisfaction Rate</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md px-6 py-4 rounded-xl border border-white/20">
              <div className="text-3xl font-bold mb-1">24/7</div>
              <div className="text-sm text-pink-100">Support Available</div>
            </div>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <a href="/contact" className="bg-white text-pink-600 px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg inline-flex items-center text-lg">
              Start Your Project
              <svg className="w-6 h-6 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
            <a href="tel:+919119142242" className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-xl font-bold hover:bg-white/20 transition-all duration-300 border-2 border-white/30 inline-flex items-center text-lg">
              <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              +91 91191 42242
            </a>
          </div>
          
          <div className="flex items-center justify-center gap-2 text-pink-100">
            <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="text-sm">Free consultation • Portfolio samples • Quick turnaround</span>
          </div>
        </div>
      </section>
    </main>
  )
}