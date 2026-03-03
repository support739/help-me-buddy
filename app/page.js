
'use client';

import Link from 'next/link';
import Head from 'next/head';
import Image from 'next/image';
import { useRef } from 'react';

export default function Home() {
  const chatScrollRef = useRef(null);
  const handleChatbotClick = () => {
    const chatButton = document.querySelector('[data-chat-toggle]');
    if (chatButton) {
      chatButton.click();
    } else if (chatScrollRef.current) {
      chatScrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };
  return (
    <>
      <Head>
        <title>Website Development, IT Solutions, Services & Support | Help Me Buddy IT Pvt Ltd</title>
        <meta
          name="description"
          content="Help Me Buddy IT Pvt Ltd specializes in website development, IT solutions, digital marketing, and support services. Discover our expert web development, business solutions, and ongoing support for your website and IT services needs."
        />
        {/* Facebook Open Graph Meta Tags */}
        <meta property="og:title" content="Website Development, IT Solutions, Services & Support | Help Me Buddy IT Pvt Ltd" />
        <meta property="og:description" content="Help Me Buddy IT Pvt Ltd specializes in website development, IT solutions, digital marketing, and support services. Discover our expert web development, business solutions, and ongoing support for your website and IT services needs." />
        <meta property="og:image" content="https://helpmebuddy.in/assets/optimized/home-og-image.png" />
        <meta property="og:url" content="https://helpmebuddy.in/" />
        {/* Twitter Meta Tags */}
        <meta name="twitter:title" content="Website Development, IT Solutions, Services & Support | Help Me Buddy IT Pvt Ltd" />
        <meta name="twitter:description" content="Help Me Buddy IT Pvt Ltd specializes in website development, IT solutions, digital marketing, and support services. Discover our expert web development, business solutions, and ongoing support for your website and IT services needs." />
        <meta name="twitter:image" content="https://helpmebuddy.in/assets/optimized/home-og-image.png" />
        <meta name="twitter:url" content="https://helpmebuddy.in/" />
        <meta name="twitter:card" content="summary" />
      </Head>
      <main className="min-h-screen">
      {/* Hero Section */}
      <section
        className="text-secondary px-4 sm:px-6 lg:px-10 py-12 sm:py-16 lg:py-20 animate-fade-in relative overflow-hidden min-h-screen flex items-center"
      >
        <div className="absolute inset-0 z-0">
          {/* Background image removed, color gradient retained */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/95 to-charcoal/90" />
        </div>
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Headline & CTAs */}
            <div className="animate-slide-in-left">
              <h1 className="text-2xl md:text-3xl lg:text-5xl font-heading font-bold mb-4 md:mb-6 drop-shadow-sm md:drop-shadow-lg leading-tight">
                <span className="text-white">Build & Grow Your</span><br />
                <span className="text-white">Online Presence</span>
              </h1>
              <p className="text-xl md:text-2xl mb-2 drop-shadow-md leading-relaxed">
                Professional web development, digital marketing, and SEO services to help your business thrive online.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={handleChatbotClick}
                  className="bg-primary text-secondary px-8 py-4 rounded-xl font-semibold hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 shadow-soft hover:shadow-glow text-lg flex items-center justify-center"
                >
                  🤖 Talk to Help Me Buddy
                </button>
                <a
                  href="/contact"
                  className="border-2 border-secondary text-secondary px-8 py-4 rounded-xl font-semibold hover:bg-secondary hover:text-primary transition-all duration-300 transform hover:scale-105 shadow-soft hover:shadow-glow text-lg text-center"
                >
                  Get Instant Quote
                </a>
              </div>
            </div>

            {/* Right Side - AI Illustration/Dashboard Mockup */}
            <div className="animate-slide-in-right relative">
              <div className="relative">
                {/* Main Dashboard Mockup */}
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 shadow-2xl border border-white/20 relative overflow-hidden">
                  {/* Animated background elements */}
                  <div className="absolute top-0 left-0 w-full h-full">
                    <div className="absolute top-4 right-4 w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                    <div className="absolute top-4 right-12 w-3 h-3 bg-yellow-400 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
                    <div className="absolute top-4 right-20 w-3 h-3 bg-red-400 rounded-full animate-pulse" style={{animationDelay: '2s'}}></div>
                  </div>

                  {/* Header */}
                  <div className="flex items-center justify-between mb-6 relative z-10">
                    <div className="flex items-center space-x-3">

                      <div>
                        <h2 className="text-white font-semibold">Help Me Buddy Dashboard</h2>
                        <p className="text-white/70 text-sm">Smart Business Solutions</p>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z"/>
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* Analytics Cards */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm border border-white/10">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-white/70 text-sm">Projects</p>
                          <p className="text-white font-bold text-2xl">500+</p>
                        </div>
                        <div className="w-8 h-8 bg-green-500/20 rounded-lg flex items-center justify-center">
                          <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                          </svg>
                        </div>
                      </div>
                    </div>
                    <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm border border-white/10">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-white/70 text-sm">Clients</p>
                          <p className="text-white font-bold text-2xl">1900+</p>
                        </div>
                        <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center">
                          <svg className="w-4 h-4 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Progress Bars */}
                  <div className="space-y-3 mb-6">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-white/70">Web Development</span>
                        <span className="text-white">100%</span>
                      </div>
                      <div className="w-full bg-white/20 rounded-full h-2">
                        <div className="bg-primary h-2 rounded-full animate-pulse" style={{width: '100%'}}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-white/70">Mobile Apps</span>
                        <span className="text-white">95%</span>
                      </div>
                      <div className="w-full bg-white/20 rounded-full h-2">
                        <div className="bg-green-500 h-2 rounded-full animate-pulse" style={{width: '95%', animationDelay: '0.5s'}}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-white/70">AI Solution</span>
                        <span className="text-white">99%</span>
                      </div>
                      <div className="w-full bg-white/20 rounded-full h-2">
                        <div className="bg-purple-500 h-2 rounded-full animate-pulse" style={{width: '99%', animationDelay: '1s'}}></div>
                      </div>
                    </div>
                  </div>

                  {/* AI Chat Preview */}
                  <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-white text-xs font-bold">AI</span>
                      </div>
                      <div className="flex-1">
                        <p className="text-white text-sm leading-relaxed">
                          "Tell me about your business — I'll suggest the best solution."
                        </p>
                        <div className="flex items-center mt-2 space-x-1">
                          <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                          <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Elements */}
                <div className="absolute -top-4 -right-4 w-16 h-16 bg-primary/20 rounded-full animate-bounce" style={{animationDelay: '0.5s'}}></div>
                <div className="absolute -bottom-6 -left-6 w-12 h-12 bg-green-500/20 rounded-full animate-bounce" style={{animationDelay: '1.5s'}}></div>
                <div className="absolute top-1/2 -left-8 w-8 h-8 bg-purple-500/20 rotate-45 animate-bounce" style={{animationDelay: '2.5s'}}></div>
              </div>
            </div>
          </div>
        </div>
      </section>
{/* About Snapshot */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-10 animate-fade-in-up">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2 animate-slide-in-left">
              <Image
                src="/assets/optimized/photo-1522071820081-009f0129c71c.webp"
                alt="Professional IT team collaborating on technology solutions"
                width={552}
                height={368}
                sizes="(max-width: 600px) 100vw, 552px"
                quality={70}
                className="w-full h-80 object-cover rounded-2xl shadow-soft hover:shadow-glow transition-all duration-500 transform hover:scale-105"
              />
            </div>
            <div className="md:w-1/2 animate-slide-in-right">
              <h2 className="text-3xl font-heading font-bold mb-6 text-charcoal">About Help Me Buddy IT Pvt Ltd</h2>
              <p className="text-lg text-charcoal mb-6 leading-relaxed">
                Founded with a passion for technology, Help Me Buddy IT Pvt Ltd is your trusted partner in navigating the digital landscape. We specialize in creating innovative solutions that help businesses thrive in the modern world.
              </p>
              <p className="text-lg text-charcoal mb-8 leading-relaxed">
                Our team of experienced professionals combines technical expertise with creative vision to deliver exceptional results. From web development to digital marketing, we provide comprehensive IT services tailored to your unique needs.
              </p>
              <a href="/about" className="inline-block bg-primary text-secondary px-6 py-3 rounded-xl font-semibold hover:opacity-90 transition-all duration-300 transform hover:scale-105 shadow-soft hover:shadow-glow">
                Learn More About Us
              </a>
            </div>
          </div>
        </div>
      </section>

        {/* Services Overview */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-10 animate-fade-in-up animate-delay-100">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-heading font-bold text-center mb-10 text-charcoal">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <a href="/services/web-development" className="bg-secondary p-6 rounded-2xl shadow-soft hover:shadow-glow transition-all duration-500 transform hover:scale-105 hover:-translate-y-1 animate-fade-in-up animate-delay-200 block" aria-label="Learn more about Web Development services">
              <div className="text-4xl mb-4">💻</div>
              <strong className="block text-xl font-semibold mb-2 text-charcoal">Web Development</strong>
              <p className="text-gray-600 leading-relaxed">Custom websites and web applications tailored to your needs.</p>
            </a>
            <a href="/services/app-development" className="bg-secondary p-6 rounded-2xl shadow-soft hover:shadow-glow transition-all duration-500 transform hover:scale-105 hover:-translate-y-1 animate-fade-in-up animate-delay-300 block" aria-label="Learn more about App Development services">
              <div className="text-4xl mb-4">📱</div>
              <strong className="block text-xl font-semibold mb-2 text-charcoal">App Development</strong>
              <p className="text-gray-600 leading-relaxed">Native and cross-platform mobile applications.</p>
            </a>
            <a href="/services/digital-marketing" className="bg-secondary p-6 rounded-2xl shadow-soft hover:shadow-glow transition-all duration-500 transform hover:scale-105 hover:-translate-y-1 animate-fade-in-up animate-delay-400 block" aria-label="Learn more about Digital Marketing services">
              <div className="text-4xl mb-4">📈</div>
              <strong className="block text-xl font-semibold mb-2 text-charcoal">Digital Marketing</strong>
              <p className="text-gray-600 leading-relaxed">SEO, social media, and marketing strategies to grow your brand.</p>
            </a>
            <a href="/services/seo" className="bg-secondary p-6 rounded-2xl shadow-soft hover:shadow-glow transition-all duration-500 transform hover:scale-105 hover:-translate-y-1 animate-fade-in-up animate-delay-500 block" aria-label="Learn more about SEO services">
              <div className="text-4xl mb-4">🔍</div>
              <strong className="block text-xl font-semibold mb-2 text-charcoal">SEO</strong>
              <p className="text-gray-600 leading-relaxed">Optimize your site for better search engine rankings.</p>
            </a>
            <a href="/services/graphics-designing" className="bg-secondary p-6 rounded-2xl shadow-soft hover:shadow-glow transition-all duration-500 transform hover:scale-105 hover:-translate-y-1 animate-fade-in-up animate-delay-600 block" aria-label="Learn more about Graphics Designing services">
              <div className="text-4xl mb-4">🎨</div>
              <strong className="block text-xl font-semibold mb-2 text-charcoal">Graphics Designing</strong>
              <p className="text-gray-600 leading-relaxed">Creative designs for branding and visual communication.</p>
            </a>
            <a href="/services/website-maintenance" className="bg-secondary p-6 rounded-2xl shadow-soft hover:shadow-glow transition-all duration-500 transform hover:scale-105 hover:-translate-y-1 animate-fade-in-up animate-delay-700 block" aria-label="Learn more about Website Maintenance services">
              <div className="text-4xl mb-4">🔧</div>
              <strong className="block text-xl font-semibold mb-2 text-charcoal">Website Maintenance</strong>
              <p className="text-gray-600 leading-relaxed">Keep your website updated, secure, and performing well.</p>
            </a>
            <a href="/services/website-optimization" className="bg-secondary p-6 rounded-2xl shadow-soft hover:shadow-glow transition-all duration-500 transform hover:scale-105 hover:-translate-y-1 animate-fade-in-up animate-delay-800 block" aria-label="Learn more about Website Optimization services">
              <div className="text-4xl mb-4">⚡</div>
              <strong className="block text-xl font-semibold mb-2 text-charcoal">Website Optimization</strong>
              <p className="text-gray-600 leading-relaxed">Enhance speed, usability, and conversion rates.</p>
            </a>
            <a href="/services/social-media-management" className="bg-secondary p-6 rounded-2xl shadow-soft hover:shadow-glow transition-all duration-500 transform hover:scale-105 hover:-translate-y-1 animate-fade-in-up animate-delay-900 block" aria-label="Learn more about Social Media Management services">
              <div className="text-4xl mb-4">📱</div>
              <strong className="block text-xl font-semibold mb-2 text-charcoal">Social Media Management</strong>
              <p className="text-gray-600 leading-relaxed">Manage and grow your social media presence effectively.</p>
            </a>
            <a href="/services/it-consulting" className="bg-secondary p-6 rounded-2xl shadow-soft hover:shadow-glow transition-all duration-500 transform hover:scale-105 hover:-translate-y-1 animate-fade-in-up animate-delay-1000 block" aria-label="Learn more about IT Consulting services">
              <div className="text-4xl mb-4">🛠️</div>
              <strong className="block text-xl font-semibold mb-2 text-charcoal">IT Consulting</strong>
              <p className="text-gray-600 leading-relaxed">Expert advice and support for your IT infrastructure.</p>
            </a>
          </div>
        </div>
      </section>
      
      {/* Video Showcase Section - Drive Growth */}
      <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-10 bg-gradient-to-br from-gray-900 via-charcoal to-gray-900 relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-600 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Heading */}
          <div className="text-center mb-12">
            <h3 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6 leading-tight">
              Drive Growth Through Our <br />
              <span className="text-primary">Next-Generation IT Solutions</span>
            </h3>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Transform your business with cutting-edge technology and creative excellence
            </p>
          </div>

          {/* Video Container */}
         

          <div className="mb-12"></div>

          {/* Contact Info Bar */}
          <div className="bg-gradient-to-r from-primary/90 to-blue-700/90 backdrop-blur-md rounded-2xl p-8 border border-primary/30 shadow-2xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              {/* Phone */}
              <div className="flex items-center gap-4 justify-center md:justify-start">
                <div className="bg-white/20 p-3 rounded-xl">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <p className="text-white/80 text-xs">Call Us</p>
                  <a href="tel:+919119142242" className="text-white font-bold hover:text-gray-200 transition-colors">+91 91191 42242</a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-center gap-4 justify-center">
                <div className="bg-white/20 p-3 rounded-xl">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-white/80 text-xs">Email Us</p>
                  <a href="mailto:support@helpmebuddy.in" className="text-white font-bold hover:text-gray-200 transition-colors">support@helpmebuddy.in</a>
                </div>
              </div>

              {/* CTA Button */}
              <div className="flex justify-center md:justify-end">
                <a href="/contact" className="bg-white text-primary px-8 py-3 rounded-xl font-bold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg inline-flex items-center gap-2">
                  Get Started Today
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      

      {/* Technology Expertise */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 animate-fade-in-up">
        <div className="max-w-6xl mx-auto text-center">
          {/* Star Icon & Tagline */}
          <div className="flex items-center justify-center mb-6">
            <svg className="w-6 h-6 text-primary mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
            </svg>
            <span className="text-primary text-lg sm:text-xl font-serif italic">We are The Master</span>
          </div>

          {/* Heading */}
          <h3 className="text-2xl sm:text-3xl font-heading font-bold mb-4 text-charcoal px-4">
            Designers & developers for all coded & CMS built websites
          </h3>

          {/* Subheading */}
          <p className="text-xl sm:text-2xl text-charcoal mb-12 font-semibold px-4">
            Hire Local Full-stack Web Developers, Web Designers & App Developers In Seconds!
          </p>

          {/* Technology Logos */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-10 gap-6 mt-12">
            {/* Wix */}
            <div className="flex flex-col items-center group">
              <div className="w-20 h-20 sm:w-24 sm:h-24 bg-white rounded-full shadow-lg hover:shadow-2xl transition-all duration-300 flex items-center justify-center transform group-hover:scale-110">
                {/* Wix SVG */}
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Wix">
                  <rect width="48" height="48" rx="8" fill="#F6F6F6"/>
                  <text x="24" y="28" textAnchor="middle" fontSize="16" fill="#222">Wix</text>
                </svg>
              </div>
            </div>

            {/* Magento */}
            <div className="flex flex-col items-center group">
              <div className="w-20 h-20 sm:w-24 sm:h-24 bg-white rounded-full shadow-lg hover:shadow-2xl transition-all duration-300 flex items-center justify-center transform group-hover:scale-110">
                {/* Magento SVG */}
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Magento">
                  <rect width="48" height="48" rx="8" fill="#F6F6F6"/>
                  <text x="24" y="28" textAnchor="middle" fontSize="12" fill="#F46F25">Magento</text>
                </svg>
              </div>
            </div>

            {/* PHP */}
            <div className="flex flex-col items-center group">
              <div className="w-20 h-20 sm:w-24 sm:h-24 bg-white rounded-full shadow-lg hover:shadow-2xl transition-all duration-300 flex items-center justify-center transform group-hover:scale-110">
                {/* PHP SVG */}
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="PHP">
                  <rect width="48" height="48" rx="8" fill="#F6F6F6"/>
                  <text x="24" y="28" textAnchor="middle" fontSize="16" fill="#777BB4">PHP</text>
                </svg>
              </div>
            </div>

            {/* .NET */}
            <div className="flex flex-col items-center group">
              <div className="w-20 h-20 sm:w-24 sm:h-24 bg-white rounded-full shadow-lg hover:shadow-2xl transition-all duration-300 flex items-center justify-center transform group-hover:scale-110">
                {/* .NET SVG */}
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label=".NET">
                  <rect width="48" height="48" rx="8" fill="#F6F6F6"/>
                  <text x="24" y="28" textAnchor="middle" fontSize="16" fill="#512BD4">.NET</text>
                </svg>
              </div>
            </div>

            {/* Rails */}
            <div className="flex flex-col items-center group">
              <div className="w-20 h-20 sm:w-24 sm:h-24 bg-white rounded-full shadow-lg hover:shadow-2xl transition-all duration-300 flex items-center justify-center transform group-hover:scale-110">
                {/* Rails SVG */}
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Rails">
                  <rect width="48" height="48" rx="8" fill="#F6F6F6"/>
                  <text x="24" y="28" textAnchor="middle" fontSize="14" fill="#CC0000">Rails</text>
                </svg>
              </div>
            </div>

            {/* Python */}
            <div className="flex flex-col items-center group">
              <div className="w-20 h-20 sm:w-24 sm:h-24 bg-white rounded-full shadow-lg hover:shadow-2xl transition-all duration-300 flex items-center justify-center transform group-hover:scale-110">
                {/* Python SVG */}
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Python">
                  <rect width="48" height="48" rx="8" fill="#F6F6F6"/>
                  <text x="24" y="28" textAnchor="middle" fontSize="14" fill="#3776AB">Python</text>
                </svg>
              </div>
            </div>

            {/* Node.js */}
            <div className="flex flex-col items-center group">
              <div className="w-20 h-20 sm:w-24 sm:h-24 bg-white rounded-full shadow-lg hover:shadow-2xl transition-all duration-300 flex items-center justify-center transform group-hover:scale-110">
                {/* Node.js SVG */}
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Node.js">
                  <rect width="48" height="48" rx="8" fill="#F6F6F6"/>
                  <text x="24" y="28" textAnchor="middle" fontSize="13" fill="#339933">Node.js</text>
                </svg>
              </div>
            </div>

            {/* WordPress */}
            <div className="flex flex-col items-center group">
              <div className="w-20 h-20 sm:w-24 sm:h-24 bg-white rounded-full shadow-lg hover:shadow-2xl transition-all duration-300 flex items-center justify-center transform group-hover:scale-110">
                {/* WordPress SVG */}
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="WordPress">
                  <rect width="48" height="48" rx="8" fill="#F6F6F6"/>
                  <text x="24" y="28" textAnchor="middle" fontSize="10" fill="#21759B">WordPress</text>
                </svg>
              </div>
            </div>

            {/* Shopify */}
            <div className="flex flex-col items-center group">
              <div className="w-20 h-20 sm:w-24 sm:h-24 bg-white rounded-full shadow-lg hover:shadow-2xl transition-all duration-300 flex items-center justify-center transform group-hover:scale-110">
                {/* Shopify SVG */}
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Shopify">
                  <rect width="48" height="48" rx="8" fill="#F6F6F6"/>
                  <text x="24" y="28" textAnchor="middle" fontSize="13" fill="#95BF47">Shopify</text>
                </svg>
              </div>
            </div>

            {/* Drupal */}
            <div className="flex flex-col items-center group">
              <div className="w-20 h-20 sm:w-24 sm:h-24 bg-white rounded-full shadow-lg hover:shadow-2xl transition-all duration-300 flex items-center justify-center transform group-hover:scale-110">
                {/* Drupal SVG */}
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Drupal">
                  <rect width="48" height="48" rx="8" fill="#F6F6F6"/>
                  <text x="24" y="28" textAnchor="middle" fontSize="13" fill="#0678BE">Drupal</text>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

    

      {/* Why Choose Us Section */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-10 animate-fade-in-up animate-delay-100">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-heading font-bold text-center mb-12 text-charcoal">Why Choose Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center animate-fade-in-up animate-delay-200">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-secondary" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-charcoal">AI-Driven Approach</h3>
              <p className="text-gray-600 leading-relaxed">Leveraging cutting-edge AI technology to deliver smarter, more efficient solutions tailored to your business needs.</p>
            </div>
            <div className="text-center animate-fade-in-up animate-delay-300">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-secondary" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.293l-3-3a1 1 0 00-1.414 0l-3 3a1 1 0 001.414 1.414L9 9.414V13a1 1 0 102 0V9.414l1.293 1.293a1 1 0 001.414-1.414z" clipRule="evenodd"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-charcoal">Local + Global Experience</h3>
              <p className="text-gray-600 leading-relaxed">Combining deep local market understanding with international best practices for comprehensive solutions.</p>
            </div>
            <div className="text-center animate-fade-in-up animate-delay-400">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-secondary" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-charcoal">Transparent Pricing</h3>
              <p className="text-gray-600 leading-relaxed">Clear, upfront pricing with no hidden costs. Get detailed quotes and understand exactly what you're paying for.</p>
            </div>
            <div className="text-center animate-fade-in-up animate-delay-500">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-secondary" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v3a1 1 0 002 0V7zm-1 8a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" clipRule="evenodd"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-charcoal">Dedicated Support</h3>
              <p className="text-gray-600 leading-relaxed">Round-the-clock support from our expert team. We're here when you need us, ensuring your success every step of the way.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Industries You Serve Section */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-10 animate-fade-in-up animate-delay-100">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-heading font-bold text-center mb-12 text-charcoal">Industries You Serve</h2>
          <p className="text-lg text-gray-600 text-center mb-12 max-w-3xl mx-auto">
            We serve diverse industries with tailored solutions. Select your industry to see AI-recommended services.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-12">
            <Link href="/industries/clinics-labs" className="bg-secondary p-6 rounded-2xl shadow-soft hover:shadow-glow transition-all duration-500 transform hover:scale-105 hover:-translate-y-1 animate-fade-in-up animate-delay-200 text-center cursor-pointer group">
              <div className="text-4xl mb-3">🏥</div>
              <h3 className="text-lg font-semibold text-charcoal group-hover:text-primary transition-colors">Clinics & Labs</h3>
            </Link>
            <Link href="/industries/restaurants" className="bg-secondary p-6 rounded-2xl shadow-soft hover:shadow-glow transition-all duration-500 transform hover:scale-105 hover:-translate-y-1 animate-fade-in-up animate-delay-300 text-center cursor-pointer group">
              <div className="text-4xl mb-3">🍽️</div>
              <h3 className="text-lg font-semibold text-charcoal group-hover:text-primary transition-colors">Restaurants</h3>
            </Link>
            <Link href="/industries/salons-spas" className="bg-secondary p-6 rounded-2xl shadow-soft hover:shadow-glow transition-all duration-500 transform hover:scale-105 hover:-translate-y-1 animate-fade-in-up animate-delay-400 text-center cursor-pointer group">
              <div className="text-4xl mb-3">💄</div>
              <h3 className="text-lg font-semibold text-charcoal group-hover:text-primary transition-colors">Salons & Spas</h3>
            </Link>
            <Link href="/industries/coaching-institutes" className="bg-secondary p-6 rounded-2xl shadow-soft hover:shadow-glow transition-all duration-500 transform hover:scale-105 hover:-translate-y-1 animate-fade-in-up animate-delay-500 text-center cursor-pointer group">
              <div className="text-4xl mb-3">📚</div>
              <h3 className="text-lg font-semibold text-charcoal group-hover:text-primary transition-colors">Coaching Institutes</h3>
            </Link>
            <Link href="/industries/manufacturing" className="bg-secondary p-6 rounded-2xl shadow-soft hover:shadow-glow transition-all duration-500 transform hover:scale-105 hover:-translate-y-1 animate-fade-in-up animate-delay-600 text-center cursor-pointer group">
              <div className="text-4xl mb-3">🏭</div>
              <h3 className="text-lg font-semibold text-charcoal group-hover:text-primary transition-colors">Manufacturing</h3>
            </Link>
            <Link href="/industries/startups" className="bg-secondary p-6 rounded-2xl shadow-soft hover:shadow-glow transition-all duration-500 transform hover:scale-105 hover:-translate-y-1 animate-fade-in-up animate-delay-700 text-center cursor-pointer group">
              <div className="text-4xl mb-3">🚀</div>
              <h3 className="text-lg font-semibold text-charcoal group-hover:text-primary transition-colors">Startups</h3>
            </Link>
          </div>

          <div className="text-center">
            <div className="inline-flex items-center bg-primary text-secondary px-6 py-3 rounded-xl font-semibold shadow-soft hover:shadow-glow transition-all duration-300">
              <span className="mr-2">🤖</span>
              Select your industry → See recommended services
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-10 animate-fade-in-up animate-delay-100">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-heading font-bold text-center mb-12 text-charcoal">Our Achievements</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center animate-fade-in-up animate-delay-200 bg-secondary p-6 rounded-2xl shadow-soft hover:shadow-glow transition-all duration-500 transform hover:scale-105">
              <div className="text-5xl font-bold text-primary mb-2">500+</div>
              <p className="text-charcoal leading-relaxed">Projects Completed</p>
            </div>
            <div className="text-center animate-fade-in-up animate-delay-300 bg-secondary p-6 rounded-2xl shadow-soft hover:shadow-glow transition-all duration-500 transform hover:scale-105">
              <div className="text-5xl font-bold text-primary mb-2">200+</div>
              <p className="text-charcoal leading-relaxed">Happy Clients</p>
            </div>
            <div className="text-center animate-fade-in-up animate-delay-500 bg-secondary p-6 rounded-2xl shadow-soft hover:shadow-glow transition-all duration-500 transform hover:scale-105">
              <div className="text-5xl font-bold text-primary mb-2">5+</div>
              <p className="text-charcoal leading-relaxed">Years Experience</p>
            </div>
            <div className="text-center animate-fade-in-up animate-delay-500 bg-secondary p-6 rounded-2xl shadow-soft hover:shadow-glow transition-all duration-500 transform hover:scale-105">
              <div className="text-5xl font-bold text-primary mb-2">24/7</div>
              <p className="text-charcoal leading-relaxed">Support Available</p>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features Section */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-10 animate-fade-in-up animate-delay-100">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-3xl font-heading font-bold text-center mb-12 text-charcoal">
            Key Features Of Our Web Development Services
          </h3>

          {/* First Row - 2 Columns */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-6 lg:mb-8">
            
            {/* Column 1 - Mobile-First Interface (Tall Box) */}
            <div className="bg-gray-50 text-charcoal p-10 rounded-2xl shadow-soft hover:shadow-lg transition-all duration-500 transform hover:-translate-y-2 animate-fade-in-up animate-delay-200 relative overflow-hidden group flex flex-col justify-center min-h-[600px] lg:min-h-[700px]">
              <div className="relative z-10 text-center">
                <div className="mb-8 flex justify-center">
                  <div className="w-40 h-40 relative">
                    <svg className="w-full h-full transform group-hover:scale-110 transition-transform duration-300" viewBox="0 0 150 150" fill="none" xmlns="http://www.w3.org/2000/svg">
                      {/* Mobile device background */}
                      <rect x="35" y="20" width="80" height="100" rx="8" fill="#0673D6" opacity="0.1"/>
                      {/* Mobile device main */}
                      <rect x="40" y="25" width="70" height="90" rx="6" fill="#0673D6"/>
                      {/* Screen */}
                      <rect x="45" y="32" width="60" height="76" rx="3" fill="white"/>
                      {/* Status bar */}
                      <rect x="48" y="35" width="20" height="3" rx="1.5" fill="#0673D6" opacity="0.3"/>
                      <circle cx="72" cy="36.5" r="1.5" fill="#0673D6" opacity="0.3"/>
                      {/* Content boxes */}
                      <rect x="50" y="45" width="50" height="8" rx="2" fill="#3B82F6" opacity="0.2"/>
                      <rect x="50" y="58" width="35" height="5" rx="2" fill="#0673D6" opacity="0.3"/>
                      <rect x="50" y="66" width="45" height="5" rx="2" fill="#0673D6" opacity="0.3"/>
                      {/* Chart representation */}
                      <rect x="52" y="80" width="8" height="15" rx="1" fill="#10B981"/>
                      <rect x="62" y="75" width="8" height="20" rx="1" fill="#3B82F6"/>
                      <rect x="72" y="78" width="8" height="17" rx="1" fill="#F59E0B"/>
                      <rect x="82" y="72" width="8" height="23" rx="1" fill="#EF4444"/>
                      {/* Bottom button */}
                      <circle cx="75" cy="112" r="3" fill="white" opacity="0.3"/>
                    </svg>
                  </div>
                </div>
                <h3 className="text-3xl lg:text-4xl font-bold mb-6 text-charcoal">Mobile-First Interface</h3>
                <p className="text-gray-600 leading-relaxed text-lg">Create responsive designs with a mobile-first interface for seamless user experiences across devices. Optimize performance, accessibility, and engagement on smartphones, tablets, and desktops.</p>
              </div>
            </div>

            {/* Column 2 - Live Chat and Reporting & Analytics (Stacked) */}
            <div className="flex flex-col gap-6 lg:gap-8">
              
              {/* Feature 2 - Live Chat */}
              <div className="bg-gradient-to-br from-indigo-900 to-indigo-700 text-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 animate-fade-in-up animate-delay-300 relative overflow-hidden group flex-1 flex flex-col justify-center min-h-[340px]">
              <div className="relative z-10 text-center">
                <div className="mb-6 flex justify-center">
                  <div className="w-32 h-32 relative">
                    <svg className="w-full h-full transform group-hover:scale-110 transition-transform duration-300" viewBox="0 0 150 150" fill="none" xmlns="http://www.w3.org/2000/svg">
                      {/* Chat window 1 */}
                      <rect x="20" y="30" width="60" height="35" rx="8" fill="white" opacity="0.95"/>
                      <circle cx="32" cy="42" r="8" fill="#0673D6"/>
                      <rect x="44" y="38" width="30" height="4" rx="2" fill="#E5E7EB"/>
                      <rect x="44" y="46" width="25" height="3" rx="1.5" fill="#D1D5DB"/>
                      <rect x="25" y="55" width="50" height="6" rx="3" fill="#F59E0B" opacity="0.2"/>
                      
                      {/* Chat window 2 */}
                      <rect x="70" y="50" width="60" height="35" rx="8" fill="white" opacity="0.95"/>
                      <circle cx="82" cy="62" r="8" fill="#10B981"/>
                      <rect x="94" y="58" width="30" height="4" rx="2" fill="#E5E7EB"/>
                      <rect x="94" y="66" width="25" height="3" rx="1.5" fill="#D1D5DB"/>
                      <rect x="75" y="75" width="50" height="6" rx="3" fill="#0673D6" opacity="0.2"/>
                      
                      {/* Chat bubbles decoration */}
                      <circle cx="100" cy="25" r="6" fill="#F59E0B" opacity="0.8"/>
                      <circle cx="115" cy="30" r="5" fill="#EF4444" opacity="0.8"/>
                      
                      {/* Chat indicator */}
                      <circle cx="125" cy="45" r="4" fill="#10B981"/>
                      <circle cx="125" cy="45" r="2" fill="white"/>
                    </svg>
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-4">Live Chat</h3>
                <p className="text-white opacity-90 leading-relaxed">Incorporate live chat functionality for instant customer support and interactive user experiences.</p>
              </div>
            </div>

            {/* Feature 3 - Reporting & Analytics */}
            <div className="bg-white border-2 border-primary text-charcoal p-8 rounded-2xl shadow-soft hover:shadow-lg transition-all duration-500 transform hover:-translate-y-2 animate-fade-in-up animate-delay-400 relative overflow-hidden group flex-1 flex flex-col justify-center min-h-[340px]">
              <div className="relative z-10 text-center">
                <div className="mb-6 flex justify-center">
                  <div className="w-32 h-32 relative">
                    <svg className="w-full h-full transform group-hover:scale-110 transition-transform duration-300" viewBox="0 0 150 150" fill="none" xmlns="http://www.w3.org/2000/svg">
                      {/* Laptop base */}
                      <rect x="25" y="65" width="100" height="60" rx="4" fill="#0673D6" opacity="0.1"/>
                      {/* Laptop screen */}
                      <rect x="30" y="40" width="90" height="55" rx="3" fill="#0673D6"/>
                      {/* Screen content */}
                      <rect x="35" y="45" width="80" height="45" rx="2" fill="white"/>
                      
                      {/* World map representation */}
                      <circle cx="55" cy="58" r="3" fill="#3B82F6" opacity="0.3"/>
                      <circle cx="70" cy="55" r="4" fill="#3B82F6" opacity="0.3"/>
                      <circle cx="90" cy="60" r="3" fill="#3B82F6" opacity="0.3"/>
                      
                      {/* Chart bars */}
                      <rect x="40" y="75" width="8" height="10" rx="1" fill="#0673D6"/>
                      <rect x="52" y="70" width="8" height="15" rx="1" fill="#3B82F6"/>
                      <rect x="64" y="72" width="8" height="13" rx="1" fill="#10B981"/>
                      <rect x="76" y="68" width="8" height="17" rx="1" fill="#F59E0B"/>
                      
                      {/* Line chart */}
                      <path d="M 85 82 L 90 78 L 95 80 L 100 75 L 105 77" stroke="#EF4444" strokeWidth="2" fill="none"/>
                      <circle cx="85" cy="82" r="2" fill="#EF4444"/>
                      <circle cx="90" cy="78" r="2" fill="#EF4444"/>
                      <circle cx="95" cy="80" r="2" fill="#EF4444"/>
                      <circle cx="100" cy="75" r="2" fill="#EF4444"/>
                      <circle cx="105" cy="77" r="2" fill="#EF4444"/>
                      
                      {/* Laptop keyboard */}
                      <rect x="35" y="96" width="80" height="8" rx="1" fill="#0673D6" opacity="0.2"/>
                    </svg>
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-charcoal">Reporting & Analytics</h3>
                <p className="text-gray-600 leading-relaxed">Implement robust reporting and analytics tools to gain insights into website performance and user behavior.</p>
              </div>
            </div>

            </div>
          </div>

          {/* Second Row - 3 Columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            
            {/* Feature 4 - Web Push Notification */}
            <div className="bg-gray-50 text-charcoal p-8 rounded-2xl shadow-soft hover:shadow-lg transition-all duration-500 transform hover:-translate-y-2 animate-fade-in-up animate-delay-500 relative overflow-hidden group min-h-[340px] flex flex-col justify-center">
              <div className="relative z-10 text-center">
                <div className="mb-6 flex justify-center">
                  <div className="w-32 h-32 relative">
                    <svg className="w-full h-full transform group-hover:scale-110 transition-transform duration-300" viewBox="0 0 150 150" fill="none" xmlns="http://www.w3.org/2000/svg">
                      {/* Notification icon background */}
                      <rect x="40" y="50" width="70" height="50" rx="8" fill="#3B82F6" opacity="0.1"/>
                      
                      {/* Notification bell */}
                      <path d="M 75 30 C 85 30, 90 35, 90 45 L 90 65 C 90 72, 87 76, 95 80 L 95 85 L 55 85 L 55 80 C 63 76, 60 72, 60 65 L 60 45 C 60 35, 65 30, 75 30 Z" fill="#3B82F6"/>
                      
                      {/* Bell bottom */}
                      <rect x="70" y="82" width="10" height="15" rx="3" fill="#3B82F6" opacity="0.8"/>
                      <ellipse cx="75" cy="93" rx="8" ry="5" fill="#3B82F6"/>
                      
                      {/* Notification badge */}
                      <circle cx="90" cy="35" r="8" fill="#EF4444"/>
                      <circle cx="90" cy="35" r="4" fill="white"/>
                      
                      {/* Message lines */}
                      <rect x="50" y="95" width="50" height="4" rx="2" fill="#0673D6" opacity="0.3"/>
                      <rect x="55" y="102" width="40" height="3" rx="1.5" fill="#0673D6" opacity="0.2"/>
                    </svg>
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-charcoal">Web Push Notification</h3>
                <p className="text-gray-600 leading-relaxed">Utilize web push notifications to keep users informed and engaged with real-time updates.</p>
              </div>
            </div>

            {/* Feature 5 - Security (Dark Background) */}
            <div className="bg-gradient-to-br from-indigo-900 to-purple-900 text-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 animate-fade-in-up animate-delay-600 relative overflow-hidden group min-h-[340px] flex flex-col justify-center">
              <div className="relative z-10 text-center">
                <div className="mb-6 flex justify-center">
                  <div className="w-32 h-32 relative">
                    <svg className="w-full h-full transform group-hover:scale-110 transition-transform duration-300" viewBox="0 0 150 150" fill="none" xmlns="http://www.w3.org/2000/svg">
                      {/* Outer circle */}
                      <circle cx="75" cy="75" r="55" stroke="white" strokeWidth="2" opacity="0.2" fill="none" strokeDasharray="4 4"/>
                      
                      {/* Shield background */}
                      <path d="M 75 25 L 50 40 L 50 70 C 50 90, 60 105, 75 115 C 90 105, 100 90, 100 70 L 100 40 Z" fill="white" opacity="0.95"/>
                      
                      {/* Shield border */}
                      <path d="M 75 25 L 50 40 L 50 70 C 50 90, 60 105, 75 115 C 90 105, 100 90, 100 70 L 100 40 Z" stroke="#0673D6" strokeWidth="3" fill="none"/>
                      
                      {/* Inner shield detail */}
                      <path d="M 75 35 L 57 45 L 57 68 C 57 83, 64 95, 75 103 C 86 95, 93 83, 93 68 L 93 45 Z" fill="#0673D6" opacity="0.1"/>
                      
                      {/* Checkmark */}
                      <path d="M 65 70 L 72 80 L 88 55" stroke="#10B981" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                      
                      {/* Decorative elements */}
                      <circle cx="75" cy="75" r="60" stroke="white" strokeWidth="1" opacity="0.1" fill="none"/>
                    </svg>
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-4">Security</h3>
                <p className="text-white opacity-90 leading-relaxed">Advanced security measures to protect your data and ensure safe browsing for all users.</p>
              </div>
            </div>

            {/* Feature 6 - Web Payments */}
            <div className="bg-gray-50 text-charcoal p-8 rounded-2xl shadow-soft hover:shadow-lg transition-all duration-500 transform hover:-translate-y-2 animate-fade-in-up animate-delay-700 relative overflow-hidden group min-h-[340px] flex flex-col justify-center">
              <div className="relative z-10 text-center">
                <div className="mb-6 flex justify-center">
                  <div className="w-32 h-32 relative">
                    <svg className="w-full h-full transform group-hover:scale-110 transition-transform duration-300" viewBox="0 0 150 150" fill="none" xmlns="http://www.w3.org/2000/svg">
                      {/* Mobile device 1 */}
                      <rect x="35" y="40" width="45" height="70" rx="6" fill="#3B82F6" opacity="0.8"/>
                      <rect x="40" y="47" width="35" height="56" rx="3" fill="white"/>
                      
                      {/* Payment form */}
                      <rect x="43" y="52" width="29" height="6" rx="2" fill="#0673D6" opacity="0.3"/>
                      <rect x="43" y="62" width="20" height="4" rx="2" fill="#E5E7EB"/>
                      <rect x="43" y="70" width="24" height="4" rx="2" fill="#E5E7EB"/>
                      
                      {/* Payment button */}
                      <rect x="43" y="80" width="29" height="8" rx="4" fill="#10B981"/>
                      
                      {/* Checkmark on payment */}
                      <circle cx="57.5" cy="84" r="2.5" fill="white"/>
                      <path d="M 55 84 L 56.5 85.5 L 59 82.5" stroke="white" strokeWidth="1" fill="none"/>
                      
                      {/* Mobile device 2 (smaller, overlapping) */}
                      <rect x="70" y="50" width="45" height="70" rx="6" fill="#0673D6"/>
                      <rect x="75" y="57" width="35" height="56" rx="3" fill="white"/>
                      
                      {/* Payment details */}
                      <rect x="78" y="62" width="29" height="5" rx="2" fill="#3B82F6" opacity="0.2"/>
                      <rect x="78" y="70" width="20" height="3" rx="1.5" fill="#D1D5DB"/>
                      <rect x="78" y="76" width="24" height="3" rx="1.5" fill="#D1D5DB"/>
                      <rect x="78" y="82" width="15" height="3" rx="1.5" fill="#D1D5DB"/>
                      
                      {/* Confirmation icon */}
                      <circle cx="92.5" cy="95" r="8" fill="#10B981"/>
                      <path d="M 88 95 L 91 98 L 97 92" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round"/>
                    </svg>
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-charcoal">Web Payments</h3>
                <p className="text-gray-600 leading-relaxed">Enable secure and convenient web payment options to facilitate seamless online transactions.</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Portfolio Showcase */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-10 animate-fade-in-up animate-delay-200">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Our Portfolio</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition transform hover:-translate-y-2 animate-fade-in-up animate-delay-300">
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 h-48 flex items-center justify-center">
                <div className="text-6xl text-white">💼</div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">E-commerce Platform</h3>
                <p className="text-gray-600 mb-4">Custom online store with advanced features and seamless user experience.</p>
                <a href="/portfolio" className="text-blue-600 hover:underline transition transform hover:scale-105">View Project</a>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition transform hover:-translate-y-2 animate-fade-in-up animate-delay-500">
              <div className="bg-gradient-to-r from-green-500 to-blue-600 h-48 flex items-center justify-center">
                <div className="text-6xl text-white">📱</div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">Mobile Application</h3>
                <p className="text-gray-600 mb-4">Cross-platform app delivering exceptional performance and user engagement.</p>
                <a href="/portfolio" className="text-blue-600 hover:underline transition transform hover:scale-105">View Project</a>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition transform hover:-translate-y-2 animate-fade-in-up animate-delay-500">
              <div className="bg-gradient-to-r from-purple-500 to-pink-600 h-48 flex items-center justify-center">
                <div className="text-6xl text-white">🎨</div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">Brand Identity Design</h3>
                <p className="text-gray-600 mb-4">Complete branding solution including logo, website, and marketing materials.</p>
                <a href="/portfolio" className="text-blue-600 hover:underline transition transform hover:scale-105">View Project</a>
              </div>
            </div>
          </div>
          <div className="text-center mt-8 animate-fade-in-up animate-delay-500">
            <a href="/portfolio" className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition transform hover:scale-105">View All Projects</a>
          </div>
        </div>
      </section>

      {/* Pricing Plans Section */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-10 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal mb-4">
              Transparent Pricing Plans
            </h3>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
              Choose the perfect plan for your business needs. All plans include our premium support and quality assurance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            
            {/* Basic Plan */}
            <div className="bg-white rounded-2xl shadow-soft hover:shadow-xl transition-all duration-300 p-8 border-2 border-gray-100 hover:border-primary transform hover:-translate-y-2">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-charcoal mb-2">Starter</h3>
                <p className="text-gray-600 text-sm mb-4">Perfect for small businesses & startups</p>
                <div className="flex items-baseline justify-center">
                  <span className="text-4xl font-bold text-primary">₹18,000</span>
                  <span className="text-gray-600 ml-2">/month</span>
                </div>
                <p className="text-sm text-gray-500 mt-2">Billed monthly</p>
              </div>
              
              <ul className="space-y-4 mb-8">
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                  </svg>
                  <span className="text-gray-700">5-10 Page Website</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                  </svg>
                  <span className="text-gray-700">Responsive Design</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                  </svg>
                  <span className="text-gray-700">Basic SEO Setup</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                  </svg>
                  <span className="text-gray-700">Contact Form Integration</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                  </svg>
                  <span className="text-gray-700">Social Media Integration</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                  </svg>
                  <span className="text-gray-700">SSL Certificate</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                  </svg>
                  <span className="text-gray-700">1 Month Free Support</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                  </svg>
                  <span className="text-gray-700">Mobile Optimization</span>
                </li>
              </ul>

              <a href="/contact" className="block w-full text-center bg-gray-100 text-charcoal px-6 py-3 rounded-xl font-semibold hover:bg-primary hover:text-white transition-all duration-300">
                Get Started
              </a>
            </div>

            {/* Professional Plan - Popular */}
            <div className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 p-8 border-2 border-primary transform hover:-translate-y-2 relative lg:scale-105">
              <div className="absolute top-0 right-6 -translate-y-1/2">
                <span className="bg-gradient-to-r from-primary to-blue-700 text-white px-4 py-1 rounded-full text-sm font-semibold shadow-lg">
                  Most Popular
                </span>
              </div>
              
              <div className="text-center mb-6 mt-4">
                <h3 className="text-2xl font-bold text-charcoal mb-2">Professional</h3>
                <p className="text-gray-600 text-sm mb-4">Ideal for growing businesses</p>
                <div className="flex items-baseline justify-center">
                  <span className="text-4xl font-bold text-primary">₹40,000</span>
                  <span className="text-gray-600 ml-2">/month</span>
                </div>
                <p className="text-sm text-gray-500 mt-2">Billed monthly</p>
              </div>
              
              <ul className="space-y-4 mb-8">
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                  </svg>
                  <span className="text-gray-700 font-medium">Everything in Starter, plus:</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                  </svg>
                  <span className="text-gray-700">20-30 Page Website</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                  </svg>
                  <span className="text-gray-700">Advanced SEO Optimization</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                  </svg>
                  <span className="text-gray-700">E-commerce Integration</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                  </svg>
                  <span className="text-gray-700">Payment Gateway Setup</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                  </svg>
                  <span className="text-gray-700">CMS Integration (WordPress/Custom)</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                  </svg>
                  <span className="text-gray-700">Analytics & Reporting Dashboard</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                  </svg>
                  <span className="text-gray-700">Email Marketing Setup</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                  </svg>
                  <span className="text-gray-700">3 Months Priority Support</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                  </svg>
                  <span className="text-gray-700">Free Logo Design</span>
                </li>
              </ul>

              <a href="/contact" className="block w-full text-center bg-primary text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-all duration-300 shadow-lg">
                Get Started
              </a>
            </div>

            {/* Enterprise Plan */}
            <div className="bg-white rounded-2xl shadow-soft hover:shadow-xl transition-all duration-300 p-8 border-2 border-gray-100 hover:border-primary transform hover:-translate-y-2">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-charcoal mb-2">Enterprise</h3>
                <p className="text-gray-600 text-sm mb-4">For large-scale businesses</p>
                <div className="flex items-baseline justify-center">
                  <span className="text-4xl font-bold text-primary">Custom</span>
                </div>
                <p className="text-sm text-gray-500 mt-2">Tailored to your needs</p>
              </div>
              
              <ul className="space-y-4 mb-8">
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                  </svg>
                  <span className="text-gray-700 font-medium">Everything in Professional, plus:</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                  </svg>
                  <span className="text-gray-700">Unlimited Pages</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                  </svg>
                  <span className="text-gray-700">Custom Web Portal Development</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                  </svg>
                  <span className="text-gray-700">Mobile App Development (iOS/Android)</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                  </svg>
                  <span className="text-gray-700">AI & Chatbot Integration</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                  </svg>
                  <span className="text-gray-700">Cloud Infrastructure Setup</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                  </svg>
                  <span className="text-gray-700">API Development & Integration</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                  </svg>
                  <span className="text-gray-700">Advanced Security Features</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                  </svg>
                  <span className="text-gray-700">Dedicated Account Manager</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                  </svg>
                  <span className="text-gray-700">24/7 Premium Support</span>
                </li>
              </ul>

              <a href="/contact" className="block w-full text-center bg-gray-100 text-charcoal px-6 py-3 rounded-xl font-semibold hover:bg-primary hover:text-white transition-all duration-300">
                Contact Sales
              </a>
            </div>

          </div>

          {/* Additional Info */}
          <div className="mt-12 text-center">
            <p className="text-gray-600 mb-4">💡 All plans include free consultation and project planning</p>
            <p className="text-sm text-gray-500">Prices are subject to project scope and requirements. GST applicable as per Indian tax laws.</p>
          </div>
        </div>
      </section>

      {/* Our Web Design/Development Tools Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal mb-4">
              Our Web Design/Development Tools
            </h3>
            <p className="text-lg sm:text-xl text-gray-600">
              We leverage cutting-edge technologies to build exceptional digital solutions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            
            {/* GRAPHIC/WEB DESIGN TOOLS */}
            <div className="bg-white rounded-2xl shadow-soft hover:shadow-lg transition-all duration-300 p-8">
              <h3 className="text-xl font-bold text-center mb-6 text-charcoal uppercase tracking-wide">
                Graphic/Web Design Tools
              </h3>
              <div className="grid grid-cols-3 gap-4">
                <div className="flex flex-col items-center p-3 bg-gray-50 rounded-lg hover:bg-primary hover:scale-110 transition-all duration-300 group">
                  <Image src="/assets/optimized/adobephotoshop.webp" alt="Photoshop" width={48} height={48} />
                  <span className="text-xs font-medium text-gray-700 group-hover:text-white">Photoshop</span>
                </div>
                <div className="flex flex-col items-center p-3 bg-gray-50 rounded-lg hover:bg-primary hover:scale-110 transition-all duration-300 group">
                  <Image src="/assets/optimized/adobexd.webp" alt="Adobe XD" width={48} height={48} />
                  <span className="text-xs font-medium text-gray-700 group-hover:text-white">Adobe XD</span>
                </div>
                <div className="flex flex-col items-center p-3 bg-gray-50 rounded-lg hover:bg-primary hover:scale-110 transition-all duration-300 group">
                  <Image src="/assets/optimized/adobeillustrator.webp" alt="Illustrator" width={48} height={48} />
                  <span className="text-xs font-medium text-gray-700 group-hover:text-white">Illustrator</span>
                </div>
                <div className="flex flex-col items-center p-3 bg-gray-50 rounded-lg hover:bg-primary hover:scale-110 transition-all duration-300 group">
                  <Image src="/assets/optimized/figma-original-2.webp" alt="Figma" width={48} height={48} />
                  <span className="text-xs font-medium text-gray-700 group-hover:text-white">Figma</span>
                </div>
                <div className="flex flex-col items-center p-3 bg-gray-50 rounded-lg hover:bg-primary hover:scale-110 transition-all duration-300 group">
                  <Image src="/assets/optimized/canva.webp" alt="Canva" width={48} height={48} />
                  <span className="text-xs font-medium text-gray-700 group-hover:text-white">Canva</span>
                </div>
                <div className="flex flex-col items-center p-3 bg-gray-50 rounded-lg hover:bg-primary hover:scale-110 transition-all duration-300 group">
                  <Image src="/assets/optimized/sketch.webp" alt="Sketch" width={48} height={48} />
                  <span className="text-xs font-medium text-gray-700 group-hover:text-white">Sketch</span>
                </div>
              </div>
            </div>

            {/* FRONTEND DESIGN TOOLS */}
            <div className="bg-white rounded-2xl shadow-soft hover:shadow-lg transition-all duration-300 p-8">
              <h3 className="text-xl font-bold text-center mb-6 text-charcoal uppercase tracking-wide">
                Frontend Design Tools
              </h3>
              <div className="grid grid-cols-3 gap-4">
                <div className="flex flex-col items-center p-3 bg-gray-50 rounded-lg hover:bg-primary hover:scale-110 transition-all duration-300 group">
                  <Image src="/assets/optimized/html5-original-2.webp" alt="HTML5" width={48} height={48} />
                  <span className="text-xs font-medium text-gray-700 group-hover:text-white">HTML5</span>
                </div>
                <div className="flex flex-col items-center p-3 bg-gray-50 rounded-lg hover:bg-primary hover:scale-110 transition-all duration-300 group">
                  <Image src="/assets/optimized/css3-original-2.webp" alt="CSS3" width={48} height={48} />
                  <span className="text-xs font-medium text-gray-700 group-hover:text-white">CSS3</span>
                </div>
                <div className="flex flex-col items-center p-3 bg-gray-50 rounded-lg hover:bg-primary hover:scale-110 transition-all duration-300 group">
                  <Image src="/assets/optimized/bootstrap-original-2.webp" alt="Bootstrap" width={48} height={48} />
                  <span className="text-xs font-medium text-gray-700 group-hover:text-white">Bootstrap</span>
                </div>
                <div className="flex flex-col items-center p-3 bg-gray-50 rounded-lg hover:bg-primary hover:scale-110 transition-all duration-300 group">
                  <Image src="/assets/optimized/tailwindcss-plain.webp" alt="Tailwind" width={48} height={48} />
                  <span className="text-xs font-medium text-gray-700 group-hover:text-white">Tailwind</span>
                </div>
                <div className="flex flex-col items-center p-3 bg-gray-50 rounded-lg hover:bg-primary hover:scale-110 transition-all duration-300 group">
                  <Image src="/assets/optimized/javascript-original.webp" alt="JavaScript" width={48} height={48} />
                  <span className="text-xs font-medium text-gray-700 group-hover:text-white">JavaScript</span>
                </div>
                <div className="flex flex-col items-center p-3 bg-gray-50 rounded-lg hover:bg-primary hover:scale-110 transition-all duration-300 group">
                  <img src="/assets/optimized/sass-original.webp" alt="SASS" className="w-12 h-12 mb-2" />
                  <span className="text-xs font-medium text-gray-700 group-hover:text-white">SASS</span>
                </div>
              </div>
            </div>

            {/* FRONTEND DEVELOPMENT TOOLS */}
            <div className="bg-white rounded-2xl shadow-soft hover:shadow-lg transition-all duration-300 p-8">
              <h3 className="text-xl font-bold text-center mb-6 text-charcoal uppercase tracking-wide">
                Frontend Development Tools
              </h3>
              <div className="grid grid-cols-3 gap-4">
                <div className="flex flex-col items-center p-3 bg-gray-50 rounded-lg hover:bg-primary hover:scale-110 transition-all duration-300 group">
                  {/* React SVG */}
                  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="React">
                    <rect width="48" height="48" rx="8" fill="#F6F6F6"/>
                    <text x="24" y="28" textAnchor="middle" fontSize="14" fill="#61DAFB">React</text>
                  </svg>
                  <span className="text-xs font-medium text-gray-700 group-hover:text-white">React</span>
                </div>
                <div className="flex flex-col items-center p-3 bg-gray-50 rounded-lg hover:bg-primary hover:scale-110 transition-all duration-300 group">
                  {/* Vue.js SVG */}
                  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Vue.js">
                    <rect width="48" height="48" rx="8" fill="#F6F6F6"/>
                    <text x="24" y="28" textAnchor="middle" fontSize="14" fill="#42B883">Vue.js</text>
                  </svg>
                  <span className="text-xs font-medium text-gray-700 group-hover:text-white">Vue.js</span>
                </div>
                <div className="flex flex-col items-center p-3 bg-gray-50 rounded-lg hover:bg-primary hover:scale-110 transition-all duration-300 group">
                  {/* Angular SVG */}
                  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Angular">
                    <rect width="48" height="48" rx="8" fill="#F6F6F6"/>
                    <text x="24" y="28" textAnchor="middle" fontSize="14" fill="#DD0031">Angular</text>
                  </svg>
                  <span className="text-xs font-medium text-gray-700 group-hover:text-white">Angular</span>
                </div>
                <div className="flex flex-col items-center p-3 bg-gray-50 rounded-lg hover:bg-primary hover:scale-110 transition-all duration-300 group">
                  {/* Next.js SVG */}
                  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Next.js">
                    <rect width="48" height="48" rx="8" fill="#F6F6F6"/>
                    <text x="24" y="28" textAnchor="middle" fontSize="14" fill="#000">Next.js</text>
                  </svg>
                  <span className="text-xs font-medium text-gray-700 group-hover:text-white">Next.js</span>
                </div>
                <div className="flex flex-col items-center p-3 bg-gray-50 rounded-lg hover:bg-primary hover:scale-110 transition-all duration-300 group">
                  {/* VS Code SVG */}
                  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="VS Code">
                    <rect width="48" height="48" rx="8" fill="#F6F6F6"/>
                    <text x="24" y="28" textAnchor="middle" fontSize="12" fill="#007ACC">VS Code</text>
                  </svg>
                  <span className="text-xs font-medium text-gray-700 group-hover:text-white">VS Code</span>
                </div>
                <div className="flex flex-col items-center p-3 bg-gray-50 rounded-lg hover:bg-primary hover:scale-110 transition-all duration-300 group">
                  {/* Node.js SVG */}
                  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Node.js">
                    <rect width="48" height="48" rx="8" fill="#F6F6F6"/>
                    <text x="24" y="28" textAnchor="middle" fontSize="13" fill="#339933">Node.js</text>
                  </svg>
                  <span className="text-xs font-medium text-gray-700 group-hover:text-white">Node.js</span>
                </div>
              </div>
            </div>

            {/* BACKEND DEVELOPMENT TOOLS */}
            <div className="bg-white rounded-2xl shadow-soft hover:shadow-lg transition-all duration-300 p-8">
              <h3 className="text-xl font-bold text-center mb-6 text-charcoal uppercase tracking-wide">
                Backend Development Tools
              </h3>
              <div className="grid grid-cols-3 gap-4">
                <div className="flex flex-col items-center p-3 bg-gray-50 rounded-lg hover:bg-primary hover:scale-110 transition-all duration-300 group">
                  {/* PHP SVG */}
                  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="PHP">
                    <rect width="48" height="48" rx="8" fill="#F6F6F6"/>
                    <text x="24" y="28" textAnchor="middle" fontSize="14" fill="#777BB4">PHP</text>
                  </svg>
                  <span className="text-xs font-medium text-gray-700 group-hover:text-white">PHP</span>
                </div>
                <div className="flex flex-col items-center p-3 bg-gray-50 rounded-lg hover:bg-primary hover:scale-110 transition-all duration-300 group">
                  {/* Node.js SVG */}
                  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Node.js">
                    <rect width="48" height="48" rx="8" fill="#F6F6F6"/>
                    <text x="24" y="28" textAnchor="middle" fontSize="13" fill="#339933">Node.js</text>
                  </svg>
                  <span className="text-xs font-medium text-gray-700 group-hover:text-white">Node.js</span>
                </div>
                <div className="flex flex-col items-center p-3 bg-gray-50 rounded-lg hover:bg-primary hover:scale-110 transition-all duration-300 group">
                  {/* Laravel SVG */}
                  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Laravel">
                    <rect width="48" height="48" rx="8" fill="#F6F6F6"/>
                    <text x="24" y="28" textAnchor="middle" fontSize="13" fill="#FF2D20">Laravel</text>
                  </svg>
                  <span className="text-xs font-medium text-gray-700 group-hover:text-white">Laravel</span>
                </div>
                <div className="flex flex-col items-center p-3 bg-gray-50 rounded-lg hover:bg-primary hover:scale-110 transition-all duration-300 group">
                  {/* ASP.NET SVG */}
                  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="ASP.NET">
                    <rect width="48" height="48" rx="8" fill="#F6F6F6"/>
                    <text x="24" y="28" textAnchor="middle" fontSize="13" fill="#512BD4">ASP.NET</text>
                  </svg>
                  <span className="text-xs font-medium text-gray-700 group-hover:text-white">ASP.NET</span>
                </div>
                <div className="flex flex-col items-center p-3 bg-gray-50 rounded-lg hover:bg-primary hover:scale-110 transition-all duration-300 group">
                  {/* Java SVG */}
                  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Java">
                    <rect width="48" height="48" rx="8" fill="#F6F6F6"/>
                    <text x="24" y="28" textAnchor="middle" fontSize="13" fill="#007396">Java</text>
                  </svg>
                  <span className="text-xs font-medium text-gray-700 group-hover:text-white">Java</span>
                </div>
                <div className="flex flex-col items-center p-3 bg-gray-50 rounded-lg hover:bg-primary hover:scale-110 transition-all duration-300 group">
                  <img src="/assets/optimized/rails-plain-2.webp" alt="Rails" className="w-12 h-12 mb-2" />
                  <span className="text-xs font-medium text-gray-700 group-hover:text-white">Rails</span>
                </div>
              </div>
            </div>

            {/* CMS FRAMEWORKS */}
            <div className="bg-white rounded-2xl shadow-soft hover:shadow-lg transition-all duration-300 p-8">
              <h3 className="text-xl font-bold text-center mb-6 text-charcoal uppercase tracking-wide">
                CMS Frameworks
              </h3>
              <div className="grid grid-cols-3 gap-4">
                <div className="flex flex-col items-center p-3 bg-gray-50 rounded-lg hover:bg-primary hover:scale-110 transition-all duration-300 group">
                  <img src="/assets/optimized/wordpress-plain-2.webp" alt="WordPress" className="w-12 h-12 mb-2" />
                  <span className="text-xs font-medium text-gray-700 group-hover:text-white">WordPress</span>
                </div>
                <div className="flex flex-col items-center p-3 bg-gray-50 rounded-lg hover:bg-primary hover:scale-110 transition-all duration-300 group">
                  <img src="/assets/optimized/shopify.webp" alt="Shopify" className="w-12 h-12 mb-2" />
                  <span className="text-xs font-medium text-gray-700 group-hover:text-white">Shopify</span>
                </div>
                <div className="flex flex-col items-center p-3 bg-gray-50 rounded-lg hover:bg-primary hover:scale-110 transition-all duration-300 group">
                  <img src="/assets/optimized/wix.webp" alt="Wix" className="w-12 h-12 mb-2" />
                  <span className="text-xs font-medium text-gray-700 group-hover:text-white">Wix</span>
                </div>
                <div className="flex flex-col items-center p-3 bg-gray-50 rounded-lg hover:bg-primary hover:scale-110 transition-all duration-300 group">
                  <img src="/assets/optimized/joomla-original.webp" alt="Joomla" className="w-12 h-12 mb-2" />
                  <span className="text-xs font-medium text-gray-700 group-hover:text-white">Joomla</span>
                </div>
                <div className="flex flex-col items-center p-3 bg-gray-50 rounded-lg hover:bg-primary hover:scale-110 transition-all duration-300 group">
                  <img src="/assets/optimized/magento-original-2.webp" alt="Magento" className="w-12 h-12 mb-2" />
                  <span className="text-xs font-medium text-gray-700 group-hover:text-white">Magento</span>
                </div>
                <div className="flex flex-col items-center p-3 bg-gray-50 rounded-lg hover:bg-primary hover:scale-110 transition-all duration-300 group">
                  <img src="/assets/optimized/squarespace.webp" alt="Squarespace" className="w-12 h-12 mb-2" />
                  <span className="text-xs font-medium text-gray-700 group-hover:text-white">Squarespace</span>
                </div>
              </div>
            </div>

            {/* DATABASE TECHNOLOGIES */}
            <div className="bg-white rounded-2xl shadow-soft hover:shadow-lg transition-all duration-300 p-8">
              <h3 className="text-xl font-bold text-center mb-6 text-charcoal uppercase tracking-wide">
                Database Technologies
              </h3>
              <div className="grid grid-cols-3 gap-4">
                <div className="flex flex-col items-center p-3 bg-gray-50 rounded-lg hover:bg-primary hover:scale-110 transition-all duration-300 group">
                  <img src="/assets/optimized/mysql-original.webp" alt="MySQL" className="w-12 h-12 mb-2" />
                  <span className="text-xs font-medium text-gray-700 group-hover:text-white">MySQL</span>
                </div>
                <div className="flex flex-col items-center p-3 bg-gray-50 rounded-lg hover:bg-primary hover:scale-110 transition-all duration-300 group">
                  <img src="/assets/optimized/mongodb-original.webp" alt="MongoDB" className="w-12 h-12 mb-2" />
                  <span className="text-xs font-medium text-gray-700 group-hover:text-white">MongoDB</span>
                </div>
                <div className="flex flex-col items-center p-3 bg-gray-50 rounded-lg hover:bg-primary hover:scale-110 transition-all duration-300 group">
                  <img src="/assets/optimized/oracle-original.webp" alt="Oracle" className="w-12 h-12 mb-2" />
                  <span className="text-xs font-medium text-gray-700 group-hover:text-white">Oracle</span>
                </div>
                <div className="flex flex-col items-center p-3 bg-gray-50 rounded-lg hover:bg-primary hover:scale-110 transition-all duration-300 group">
                  <img src="/assets/optimized/postgresql-original.webp" alt="PostgreSQL" className="w-12 h-12 mb-2" />
                  <span className="text-xs font-medium text-gray-700 group-hover:text-white">PostgreSQL</span>
                </div>
                <div className="flex flex-col items-center p-3 bg-gray-50 rounded-lg hover:bg-primary hover:scale-110 transition-all duration-300 group">
                  <img src="/assets/optimized/firebase-plain.webp" alt="Firebase" className="w-12 h-12 mb-2" />
                  <span className="text-xs font-medium text-gray-700 group-hover:text-white">Firebase</span>
                </div>
                <div className="flex flex-col items-center p-3 bg-gray-50 rounded-lg hover:bg-primary hover:scale-110 transition-all duration-300 group">
                  <img src="/assets/optimized/redis-original.webp" alt="Redis" className="w-12 h-12 mb-2" />
                  <span className="text-xs font-medium text-gray-700 group-hover:text-white">Redis</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-10 bg-gray-50 animate-fade-in-up animate-delay-200">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition animate-fade-in-up animate-delay-300">
              <h3 className="text-xl font-semibold mb-2">How long does a typical project take?</h3>
              <p className="text-gray-600">Project timelines vary depending on complexity, but most web development projects take 4-8 weeks, while mobile apps may take 8-12 weeks.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition animate-fade-in-up animate-delay-500">
              <h3 className="text-xl font-semibold mb-2">Do you provide ongoing support?</h3>
              <p className="text-gray-600">Yes, we offer comprehensive maintenance and support packages to ensure your digital solutions continue to perform optimally.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition animate-fade-in-up animate-delay-500">
              <h3 className="text-xl font-semibold mb-2">What technologies do you use?</h3>
              <p className="text-gray-600">We use cutting-edge technologies including React, Next.js, Node.js, Python, and cloud platforms like AWS and Azure.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition animate-fade-in-up animate-delay-500">
              <h3 className="text-xl font-semibold mb-2">Can you work with existing systems?</h3>
              <p className="text-gray-600">Absolutely! We specialize in integrating new solutions with existing systems and migrating legacy applications.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials / Client Trust */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-10 animate-fade-in-up animate-delay-100">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl font-bold mb-10">Trusted by Businesses</h3>
          <p className="text-lg text-gray-700 mb-6">
            Join hundreds of satisfied clients who have transformed their businesses with our solutions.
          </p>
          {/* Placeholder for logos or testimonials */}
          <div className="flex justify-center space-x-8 animate-fade-in-up animate-delay-200">
            <div className="bg-gray-200 p-4 rounded hover:scale-105 transition">Company A</div>
            <div className="bg-gray-200 p-4 rounded hover:scale-105 transition">Company B</div>
            <div className="bg-gray-200 p-4 rounded hover:scale-105 transition">Company C</div>
          </div>
        </div>
      </section>

      {/* Testimonials + Stats Section */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-10 bg-secondary animate-fade-in-up animate-delay-100">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-3xl font-heading font-bold text-center mb-16 text-charcoal">What Our Clients Say</h3>

          {/* Testimonials */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="bg-secondary p-6 rounded-2xl shadow-soft hover:shadow-glow transition-all duration-500 animate-fade-in-up animate-delay-200">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mr-4">
                  <span className="text-secondary font-bold">R</span>
                </div>
                <div>
                  <h4 className="font-semibold text-charcoal">Rajesh Kumar</h4>
                  <p className="text-gray-600 text-sm">Restaurant Owner</p>
                </div>
              </div>
              <div className="flex text-yellow-400 mb-3">
                ★★★★★
              </div>
              <p className="text-gray-700 italic">"Help Me Buddy transformed our restaurant's online presence. Our bookings increased by 300% within 3 months!"</p>
            </div>

            <div className="bg-secondary p-6 rounded-2xl shadow-soft hover:shadow-glow transition-all duration-500 animate-fade-in-up animate-delay-300">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mr-4">
                  <span className="text-secondary font-bold">P</span>
                </div>
                <div>
                  <h4 className="font-semibold text-charcoal">Priya Sharma</h4>
                  <p className="text-gray-600 text-sm">Clinic Director</p>
                </div>
              </div>
              <div className="flex text-yellow-400 mb-3">
                ★★★★★
              </div>
              <p className="text-gray-700 italic">"The website they built for our clinic is beautiful and user-friendly. Patient appointments have never been easier!"</p>
            </div>

            <div className="bg-secondary p-6 rounded-2xl shadow-soft hover:shadow-glow transition-all duration-500 animate-fade-in-up animate-delay-400">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mr-4">
                  <span className="text-secondary font-bold">A</span>
                </div>
                <div>
                  <h4 className="font-semibold text-charcoal">Amit Patel</h4>
                  <p className="text-gray-600 text-sm">Startup Founder</p>
                </div>
              </div>
              <div className="flex text-yellow-400 mb-3">
                ★★★★★
              </div>
              <p className="text-gray-700 italic">"As a startup, we needed affordable yet professional IT solutions. Help Me Buddy delivered beyond our expectations!"</p>
            </div>
          </div>

          {/* Video Testimonials Placeholder */}
          <div className="text-center mb-16">
            <div className="bg-gray-100 p-8 rounded-2xl inline-block">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-secondary" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z"/>
                </svg>
              </div>
              <p className="text-gray-600">Video testimonials coming soon</p>
            </div>
          </div>
        </div>
      </section>

      {/* Google Reviews Section */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-10 bg-gray-50 animate-fade-in-up">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-3xl sm:text-4xl font-heading font-bold mb-4 text-charcoal">
              What Our Clients Say
            </h3>
            <p className="text-lg text-gray-600 mb-6">
              Trusted by businesses across India
            </p>
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-8 h-8 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-2xl font-bold text-charcoal ml-2">5.0</span>
              <span className="text-gray-600 ml-2">Based on 127 reviews</span>
            </div>
            <a 
              href="https://g.page/r/Ccnev7kqCiRnEAE/review" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary hover:text-blue-700 font-semibold transition-colors"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Write a Review on Google
            </a>
          </div>

          {/* Reviews Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            
            {/* Review 1 */}
            <div className="bg-white p-6 rounded-xl shadow-soft hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xl">
                  R
                </div>
                <div className="ml-3">
                  <h4 className="font-bold text-charcoal">Rajesh Kumar</h4>
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed">
                "Excellent service! Help Me Buddy transformed our business with their innovative web solutions. Their AI-powered approach is truly next-generation."
              </p>
              <p className="text-sm text-gray-700 mt-4">2 weeks ago</p>
            </div>

            {/* Review 2 */}
            <div className="bg-white p-6 rounded-xl shadow-soft hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xl">
                  P
                </div>
                <div className="ml-3">
                  <h4 className="font-bold text-charcoal">Priya Sharma</h4>
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed">
                "Professional team with exceptional technical skills. Our e-commerce platform is running smoothly and sales have increased by 40%. Highly recommend!"
              </p>
              <p className="text-sm text-gray-700 mt-4">1 month ago</p>
            </div>

            {/* Review 3 */}
            <div className="bg-white p-6 rounded-xl shadow-soft hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xl">
                  A
                </div>
                <div className="ml-3">
                  <h4 className="font-bold text-charcoal">Amit Patel</h4>
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed">
                "Outstanding digital marketing services! They helped us reach our target audience effectively. The ROI has been phenomenal. Best decision we made!"
              </p>
              <p className="text-sm text-gray-700 mt-4">3 weeks ago</p>
            </div>

            {/* Review 4 */}
            <div className="bg-white p-6 rounded-xl shadow-soft hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xl">
                  S
                </div>
                <div className="ml-3">
                  <h4 className="font-bold text-charcoal">Sneha Desai</h4>
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed">
                "Great experience working with Help Me Buddy! They delivered our mobile app ahead of schedule with excellent features. Support team is very responsive."
              </p>
              <p className="text-sm text-gray-700 mt-4">2 months ago</p>
            </div>

            {/* Review 5 */}
            <div className="bg-white p-6 rounded-xl shadow-soft hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xl">
                  V
                </div>
                <div className="ml-3">
                  <h4 className="font-bold text-charcoal">Vikram Singh</h4>
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed">
                "Impressed with their SEO services! Our website traffic increased significantly within 3 months. They really know what they're doing."
              </p>
              <p className="text-sm text-gray-700 mt-4">1 month ago</p>
            </div>

            {/* Review 6 */}
            <div className="bg-white p-6 rounded-xl shadow-soft hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xl">
                  M
                </div>
                <div className="ml-3">
                  <h4 className="font-bold text-charcoal">Meera Joshi</h4>
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed">
                "Reliable and trustworthy partner for all our IT needs. From website maintenance to cloud solutions, they handle everything professionally."
              </p>
              <p className="text-sm text-gray-700 mt-4">3 weeks ago</p>
            </div>

          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-10 bg-gradient-to-r from-primary to-blue-700 text-secondary animate-fade-in-up animate-delay-100">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-4xl md:text-5xl font-heading font-bold mb-6">
            Not sure what you need?
          </h3>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Let AI guide you to the perfect solution for your business
          </p>
          <button
            onClick={handleChatbotClick}
            className="bg-secondary text-primary px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-soft hover:shadow-glow text-lg"
          >
            🤖 Start AI Chat
          </button>
        </div>
      </section>
    {/* Scroll target for chatbot fallback */}
    <div ref={chatScrollRef} tabIndex={-1} aria-hidden="true" style={{ position: 'absolute', bottom: 0, width: 0, height: 0 }} />
  </main>
  </>
);
}