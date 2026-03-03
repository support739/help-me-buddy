"use client"
import './globals.css'
import { Inter, Sora } from 'next/font/google';
import Link from 'next/link'
import Image from 'next/image'
import Chatbot from './components/Chatbot'
import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'

const inter = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-inter' });
const sora = Sora({ subsets: ['latin'], display: 'swap', variable: '--font-sora' });

export default function RootLayout({ children }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false)
  const [industriesDropdownOpen, setIndustriesDropdownOpen] = useState(false)
  const servicesCloseTimeoutRef = useRef(null)
  const industriesCloseTimeoutRef = useRef(null)
  const pathname = usePathname()

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen)
  }

  const closeMobileMenu = () => {
    setMobileMenuOpen(false)
    setServicesDropdownOpen(false)
    setIndustriesDropdownOpen(false)
  }

  const toggleServicesDropdown = () => {
    setServicesDropdownOpen(!servicesDropdownOpen)
  }

  const openServicesDropdown = () => {
    if (servicesCloseTimeoutRef.current) {
      clearTimeout(servicesCloseTimeoutRef.current)
    }
    setServicesDropdownOpen(true)
  }

  const closeServicesDropdown = () => {
    if (servicesCloseTimeoutRef.current) {
      clearTimeout(servicesCloseTimeoutRef.current)
    }
    servicesCloseTimeoutRef.current = setTimeout(() => {
      setServicesDropdownOpen(false)
    }, 150)
  }

  const openIndustriesDropdown = () => {
    if (industriesCloseTimeoutRef.current) {
      clearTimeout(industriesCloseTimeoutRef.current)
    }
    setIndustriesDropdownOpen(true)
  }

  const closeIndustriesDropdown = () => {
    if (industriesCloseTimeoutRef.current) {
      clearTimeout(industriesCloseTimeoutRef.current)
    }
    industriesCloseTimeoutRef.current = setTimeout(() => {
      setIndustriesDropdownOpen(false)
    }, 150)
  }

  useEffect(() => {
    setMobileMenuOpen(false)
    setServicesDropdownOpen(false)
    setIndustriesDropdownOpen(false)
  }, [pathname])

  useEffect(() => {
    return () => {
      if (servicesCloseTimeoutRef.current) {
        clearTimeout(servicesCloseTimeoutRef.current)
      }
      if (industriesCloseTimeoutRef.current) {
        clearTimeout(industriesCloseTimeoutRef.current)
      }
    }
  }, [])

  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`}> 
      <head>
        <link rel="icon" href="/hmb-favicon-icon-32x32.webp" sizes="32x32" type="image/webp" />
        <link rel="preconnect" href="https://helpmebuddy.in" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link rel="preconnect" href="https://cdn.jsdelivr.net" />
        <link rel="preload" as="image" href="/assets/optimized/photo-1551434678-e076c223a692-2.webp" imagesrcset="/assets/optimized/photo-1551434678-e076c223a692-2.webp 1x" />
        <link rel="apple-touch-icon" href="/hmb-favicon-icon-32x32.webp" sizes="180x180" />
        <title>Help Me Buddy IT Pvt Ltd</title>
        <meta name="description" content="Professional IT Services Company" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {/* Critical CSS for LCP element and hero section is inlined below. */}
        <style>
          {`
            /* Critical CSS for LCP element and hero section */
            .text-xl, .md\:text-2xl {
              font-size: 1.25rem;
              line-height: 1.75rem;
            }
            @media (min-width: 768px) {
              .md\:text-2xl {
                font-size: 1.5rem;
                line-height: 2rem;
              }
            }
            .mb-2 { margin-bottom: 0.5rem; }
            .drop-shadow-md { text-shadow: 0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.24); }
            .leading-relaxed { line-height: 1.625; }
            .hero-critical {
              min-height: 60vh;
              background: linear-gradient(135deg, #0673D6 95%, #1a1a1a 90%);
              color: #fff;
              display: flex;
              align-items: center;
              justify-content: center;
              font-family: var(--font-inter), var(--font-sora), sans-serif;
            }
          `}
        </style>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: `{
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "Help Me Buddy IT Pvt Ltd",
          "url": "https://helpmebuddy.in/",
          "logo": "https://helpmebuddy.in/helpmebuddy-pvt-ltd.webp",
          "contactPoint": [{
            "@type": "ContactPoint",
            "telephone": "+91 91191 42242",
            "contactType": "customer support",
            "email": "support@helpmebuddy.in"
          }],
          "sameAs": [
            "https://www.facebook.com/helpmebuddy.in",
            "https://www.instagram.com/helpmebuddy.in",
            "https://www.linkedin.com/company/helpmebuddy"
          ]
        }` }} />
      </head>
      <body className="bg-secondary text-charcoal font-sans leading-relaxed">
        {/* Header/Navigation */}
        <nav className="bg-white shadow-md sticky top-0 z-50 border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16 lg:h-20">
              {/* Logo */}
              <div className="flex items-center flex-shrink-0">
                <Link href="/" className="hover:opacity-80 transition-opacity duration-300">
                  <Image 
                    src="/helpmebuddylogo.webp" 
                    alt="Help Me Buddy IT Pvt Ltd" 
                    width={512} 
                    height={82}
                    className="h-8 lg:h-10 w-auto"
                    sizes="(max-width: 1024px) 200px, 320px"
                    priority
                    quality={100}
                    style={{ imageRendering: 'crisp-edges' }}
                  />
                </Link>
              </div>

              {/* Desktop Navigation */}
              <div className="hidden lg:flex items-center space-x-1">
                <Link href="/" className="text-gray-700 hover:text-primary transition-colors text-sm font-medium px-3 py-2 rounded-lg hover:bg-gray-100">
                  <span className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-3m0 0l7-4 7 4M5 9v10a1 1 0 001 1h12a1 1 0 001-1V9m-9 5h4" />
                    </svg>
                    Home
                  </span>
                </Link>
                <Link href="/about" className="text-gray-700 hover:text-primary transition-colors text-sm font-medium px-3 py-2 rounded-lg hover:bg-gray-100">
                  <span className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    About
                  </span>
                </Link>
                
                {/* Services Dropdown */}
                <div className="relative group" onMouseEnter={openServicesDropdown} onMouseLeave={closeServicesDropdown}>
                  <button
                    className="text-gray-700 hover:text-primary transition-colors text-sm font-medium px-3 py-2 rounded-lg hover:bg-gray-100 flex items-center group"
                  >
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                    Services
                    <svg className="w-4 h-4 ml-1 group-hover:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <div
                    className={`absolute left-0 mt-2 w-72 bg-white rounded-xl shadow-2xl border border-gray-100 py-3 transition-all duration-300 ${servicesDropdownOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}`}
                  >
                    <div className="px-4 py-2 border-b border-gray-100">
                      <p className="text-xs font-bold text-gray-500 uppercase tracking-wide">Our Services</p>
                    </div>
                    <Link href="/services/web-development" className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 hover:text-primary transition-colors group">
                      <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4z"></path>
                          <path fillRule="evenodd" d="M3 10a1 1 0 011-1h12a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6z" clipRule="evenodd"></path>
                        </svg>
                      </div>
                      <div>
                        <p className="font-semibold">Web Development</p>
                        <p className="text-xs text-gray-500">Modern responsive websites</p>
                      </div>
                    </Link>
                    <Link href="/services/app-development" className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-purple-50 hover:text-primary transition-colors group">
                      <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM15 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2h-2zM5 13a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5z"></path>
                        </svg>
                      </div>
                      <div>
                        <p className="font-semibold">App Development</p>
                        <p className="text-xs text-gray-500">iOS & Android apps</p>
                      </div>
                    </Link>
                    <Link href="/services/digital-marketing" className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-pink-50 hover:text-primary transition-colors group">
                      <div className="w-8 h-8 bg-pink-100 rounded-lg flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v1h8v-1zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-1a6 6 0 00-9-5.197V7a1 1 0 00-2 0v.01a6 6 0 00-6 5.996V18a1 1 0 001 1h14a1 1 0 001-1z"></path>
                        </svg>
                      </div>
                      <div>
                        <p className="font-semibold">Digital Marketing</p>
                        <p className="text-xs text-gray-500">Grow your online presence</p>
                      </div>
                    </Link>
                    <Link href="/services/seo" className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-green-50 hover:text-primary transition-colors group">
                      <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M3 1a1 1 0 011-1h12a1 1 0 011 1H3zm0 4h14v10a2 2 0 01-2 2H5a2 2 0 01-2-2V5zm5 6a1 1 0 10-2 0 1 1 0 002 0z" clipRule="evenodd"></path>
                        </svg>
                      </div>
                      <div>
                        <p className="font-semibold">SEO Services</p>
                        <p className="text-xs text-gray-500">Rank higher on Google</p>
                      </div>
                    </Link>
                    <Link href="/services/graphics-designing" className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-orange-50 hover:text-primary transition-colors group">
                      <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M4 3a1 1 0 011-1h10a1 1 0 011 1v14l-3-2-3 2-3-2-3 2V3z"></path>
                        </svg>
                      </div>
                      <div>
                        <p className="font-semibold">Graphics Designing</p>
                        <p className="text-xs text-gray-500">Creative visuals & branding</p>
                      </div>
                    </Link>
                    <Link href="/services/social-media-management" className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-indigo-50 hover:text-primary transition-colors group">
                      <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M2 5a2 2 0 012-2h12a2 2 0 012 2v1H2V5zm0 3h16v7a2 2 0 01-2 2H4a2 2 0 01-2-2V8z"></path>
                        </svg>
                      </div>
                      <div>
                        <p className="font-semibold">Social Media Management</p>
                        <p className="text-xs text-gray-500">Engage and grow audience</p>
                      </div>
                    </Link>
                    <Link href="/services/website-optimization" className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-cyan-50 hover:text-primary transition-colors group">
                      <div className="w-8 h-8 bg-cyan-100 rounded-lg flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M10 2a8 8 0 100 16 8 8 0 000-16zm1 4a1 1 0 10-2 0v4a1 1 0 00.293.707l2 2a1 1 0 001.414-1.414L11 9.586V6z"></path>
                        </svg>
                      </div>
                      <div>
                        <p className="font-semibold">Website Optimization</p>
                        <p className="text-xs text-gray-500">Speed & performance boost</p>
                      </div>
                    </Link>
                    <Link href="/services/website-maintenance" className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-amber-50 hover:text-primary transition-colors group">
                      <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M11.3 1.046a1 1 0 011.4.208l1.5 2.25a1 1 0 01-.208 1.4l-1.1.733 2.55 3.825 1.1-.734a1 1 0 011.4.208l1.5 2.25a1 1 0 01-.208 1.4l-7.5 5a1 1 0 01-1.4-.208l-1.5-2.25a1 1 0 01.208-1.4l1.1-.734-2.55-3.825-1.1.734a1 1 0 01-1.4-.208l-1.5-2.25a1 1 0 01.208-1.4l7.5-5z"></path>
                        </svg>
                      </div>
                      <div>
                        <p className="font-semibold">Website Maintenance</p>
                        <p className="text-xs text-gray-500">Ongoing updates & support</p>
                      </div>
                    </Link>
                    <Link href="/services/it-consulting" className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-teal-50 hover:text-primary transition-colors group">
                      <div className="w-8 h-8 bg-teal-100 rounded-lg flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M10 2a1 1 0 011 1v1.07a7.002 7.002 0 015.93 5.93H18a1 1 0 110 2h-1.07a7.002 7.002 0 01-5.93 5.93V19a1 1 0 11-2 0v-1.07A7.002 7.002 0 013.07 12H2a1 1 0 110-2h1.07A7.002 7.002 0 019 4.07V3a1 1 0 011-1zm0 5a3 3 0 100 6 3 3 0 000-6z"></path>
                        </svg>
                      </div>
                      <div>
                        <p className="font-semibold">IT Consulting</p>
                        <p className="text-xs text-gray-500">Smart technology strategy</p>
                      </div>
                    </Link>
                  </div>
                </div>
                
                {/* Industries Dropdown */}
                <div className="relative group" onMouseEnter={openIndustriesDropdown} onMouseLeave={closeIndustriesDropdown}>
                  <button
                    className="text-gray-700 hover:text-primary transition-colors text-sm font-medium px-3 py-2 rounded-lg hover:bg-gray-100 flex items-center group"
                  >
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z" />
                    </svg>
                    Industries
                    <svg className="w-4 h-4 ml-1 group-hover:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <div
                    className={`absolute left-0 mt-2 w-64 bg-white rounded-xl shadow-2xl border border-gray-100 py-3 transition-all duration-300 ${industriesDropdownOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}`}
                  >
                    <div className="px-4 py-2 border-b border-gray-100">
                      <p className="text-xs font-bold text-gray-500 uppercase tracking-wide">Industries</p>
                    </div>
                    <Link href="/industries" className="block px-4 py-3 text-sm font-semibold text-primary hover:bg-primary hover:text-white transition-colors rounded-lg mx-2">
                      All Industries
                    </Link>
                    <Link href="/industries/clinics-labs" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                      🏥 Clinics & Labs
                    </Link>
                    <Link href="/industries/restaurants" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                      🍽️ Restaurants
                    </Link>
                    <Link href="/industries/salons-spas" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                      💇 Salons & Spas
                    </Link>
                    <Link href="/industries/coaching-institutes" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                      📚 Coaching Institutes
                    </Link>
                    <Link href="/industries/manufacturing" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                      🏭 Manufacturing
                    </Link>
                    <Link href="/industries/startups" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                      🚀 Startups
                    </Link>
                  </div>
                </div>
                
                <Link href="/portfolio" className="text-gray-700 hover:text-primary transition-colors text-sm font-medium px-3 py-2 rounded-lg hover:bg-gray-100 flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Portfolio
                </Link>
                <Link href="/blog" className="text-gray-700 hover:text-primary transition-colors text-sm font-medium px-3 py-2 rounded-lg hover:bg-gray-100 flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2m2 2a2 2 0 002-2m-2 2v-5m-9 0a2 2 0 012-2m0 0V7a2 2 0 012-2m0 0V5a2 2 0 012-2" />
                  </svg>
                  Blog
                </Link>
                <Link href="/internship" className="text-gray-700 hover:text-primary transition-colors text-sm font-medium px-3 py-2 rounded-lg hover:bg-gray-100 flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C6.5 6.253 2 10.998 2 17.25c0 5.105 3.07 9.408 7.5 11.398m0-13c5.5 0 10 4.745 10 10.75 0 5.105-3.07 9.408-7.5 11.398m0 0A21.408 21.408 0 0112 19.75m0 0A21.408 21.408 0 0119.5 29.25M15 12a3 3 0 11-6 0 3 3 0 016 0zm6 0a1 1 0 11-2 0 1 1 0 012 0z" />
                  </svg>
                  Internship
                </Link>
                <Link href="/contact" className="bg-gradient-to-r from-primary to-blue-600 text-white px-5 py-2 rounded-lg hover:shadow-lg transition-all text-sm font-semibold ml-2 flex items-center gap-2 hover:scale-105 transform">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  Contact
                </Link>
              </div>

              {/* Mobile menu button */}
              <div className="lg:hidden">
                <button 
                  onClick={toggleMobileMenu}
                  className="text-gray-700 hover:text-primary focus:outline-none transition-all p-2 rounded-lg hover:bg-gray-100"
                  aria-label="Toggle menu"
                  aria-expanded={mobileMenuOpen}
                >
                  {!mobileMenuOpen ? (
                    <svg className="h-6 w-6 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                  ) : (
                    <svg className="h-6 w-6 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Menu */}
          <div className={`lg:hidden transition-all duration-300 ease-in-out overflow-hidden ${mobileMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'}`}>
            <div className="px-4 pt-2 pb-4 space-y-2 border-t border-gray-100 bg-white">
              <Link href="/" onClick={closeMobileMenu} className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-blue-50 hover:text-primary transition-colors font-medium">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-3m0 0l7-4 7 4M5 9v10a1 1 0 001 1h12a1 1 0 001-1V9m-9 5h4" />
                </svg>
                Home
              </Link>
              <Link href="/about" onClick={closeMobileMenu} className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-blue-50 hover:text-primary transition-colors font-medium">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                About Us
              </Link>
              
              {/* Mobile Services Submenu */}
              <div>
                <button 
                  onClick={toggleServicesDropdown}
                  className="w-full flex items-center justify-between px-4 py-3 rounded-lg text-gray-700 hover:bg-blue-50 hover:text-primary transition-colors font-medium"
                >
                  <span className="flex items-center gap-3">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                    Services
                  </span>
                  <svg className={`w-5 h-5 transition-transform duration-300 ${servicesDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <div className={`overflow-hidden transition-all duration-300 ${servicesDropdownOpen ? 'max-h-[640px]' : 'max-h-0'}`}>
                  <div className="pl-4 pr-2 pt-2 space-y-1 bg-gray-50 rounded-lg mt-1">
                    <Link href="/services/web-development" onClick={closeMobileMenu} className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:text-primary hover:bg-white rounded-lg transition-colors">
                      <span className="w-6 h-6 bg-blue-100 rounded flex items-center justify-center text-xs">🌐</span>
                      Web Development
                    </Link>
                    <Link href="/services/app-development" onClick={closeMobileMenu} className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:text-primary hover:bg-white rounded-lg transition-colors">
                      <span className="w-6 h-6 bg-purple-100 rounded flex items-center justify-center text-xs">📱</span>
                      App Development
                    </Link>
                    <Link href="/services/digital-marketing" onClick={closeMobileMenu} className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:text-primary hover:bg-white rounded-lg transition-colors">
                      <span className="w-6 h-6 bg-pink-100 rounded flex items-center justify-center text-xs">📈</span>
                      Digital Marketing
                    </Link>
                    <Link href="/services/seo" onClick={closeMobileMenu} className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:text-primary hover:bg-white rounded-lg transition-colors">
                      <span className="w-6 h-6 bg-green-100 rounded flex items-center justify-center text-xs">🔍</span>
                      SEO Services
                    </Link>
                    <Link href="/services/graphics-designing" onClick={closeMobileMenu} className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:text-primary hover:bg-white rounded-lg transition-colors">
                      <span className="w-6 h-6 bg-orange-100 rounded flex items-center justify-center text-xs">🎨</span>
                      Graphics Designing
                    </Link>
                    <Link href="/services/social-media-management" onClick={closeMobileMenu} className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:text-primary hover:bg-white rounded-lg transition-colors">
                      <span className="w-6 h-6 bg-indigo-100 rounded flex items-center justify-center text-xs">📣</span>
                      Social Media Management
                    </Link>
                    <Link href="/services/website-optimization" onClick={closeMobileMenu} className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:text-primary hover:bg-white rounded-lg transition-colors">
                      <span className="w-6 h-6 bg-cyan-100 rounded flex items-center justify-center text-xs">⚡</span>
                      Website Optimization
                    </Link>
                    <Link href="/services/website-maintenance" onClick={closeMobileMenu} className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:text-primary hover:bg-white rounded-lg transition-colors">
                      <span className="w-6 h-6 bg-amber-100 rounded flex items-center justify-center text-xs">🛠️</span>
                      Website Maintenance
                    </Link>
                    <Link href="/services/it-consulting" onClick={closeMobileMenu} className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:text-primary hover:bg-white rounded-lg transition-colors">
                      <span className="w-6 h-6 bg-teal-100 rounded flex items-center justify-center text-xs">💡</span>
                      IT Consulting
                    </Link>
                  </div>
                </div>
              </div>
              
              {/* Mobile Industries Submenu */}
              <div>
                <button 
                  onClick={() => setIndustriesDropdownOpen(!industriesDropdownOpen)}
                  className="w-full flex items-center justify-between px-4 py-3 rounded-lg text-gray-700 hover:bg-blue-50 hover:text-primary transition-colors font-medium"
                >
                  <span className="flex items-center gap-3">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z" />
                    </svg>
                    Industries
                  </span>
                  <svg className={`w-5 h-5 transition-transform duration-300 ${industriesDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <div className={`overflow-hidden transition-all duration-300 ${industriesDropdownOpen ? 'max-h-96' : 'max-h-0'}`}>
                  <div className="pl-4 pr-2 pt-2 space-y-1 bg-gray-50 rounded-lg mt-1">
                    <Link href="/industries/clinics-labs" onClick={closeMobileMenu} className="block px-4 py-2 text-sm text-gray-600 hover:text-primary hover:bg-white rounded-lg transition-colors">
                      🏥 Clinics & Labs
                    </Link>
                    <Link href="/industries/restaurants" onClick={closeMobileMenu} className="block px-4 py-2 text-sm text-gray-600 hover:text-primary hover:bg-white rounded-lg transition-colors">
                      🍽️ Restaurants
                    </Link>
                    <Link href="/industries/salons-spas" onClick={closeMobileMenu} className="block px-4 py-2 text-sm text-gray-600 hover:text-primary hover:bg-white rounded-lg transition-colors">
                      💇 Salons & Spas
                    </Link>
                    <Link href="/industries/coating-institutes" onClick={closeMobileMenu} className="block px-4 py-2 text-sm text-gray-600 hover:text-primary hover:bg-white rounded-lg transition-colors">
                      📚 Coaching Institutes
                    </Link>
                    <Link href="/industries/manufacturing" onClick={closeMobileMenu} className="block px-4 py-2 text-sm text-gray-600 hover:text-primary hover:bg-white rounded-lg transition-colors">
                      🏭 Manufacturing
                    </Link>
                    <Link href="/industries/startups" onClick={closeMobileMenu} className="block px-4 py-2 text-sm text-gray-600 hover:text-primary hover:bg-white rounded-lg transition-colors">
                      🚀 Startups
                    </Link>
                  </div>
                </div>
              </div>
              
              <Link href="/portfolio" onClick={closeMobileMenu} className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-blue-50 hover:text-primary transition-colors font-medium">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Portfolio
              </Link>
              <Link href="/blog" onClick={closeMobileMenu} className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-blue-50 hover:text-primary transition-colors font-medium">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2m2 2a2 2 0 002-2m-2 2v-5m-9 0a2 2 0 012-2m0 0V7a2 2 0 012-2m0 0V5a2 2 0 012-2" />
                </svg>
                Blog
              </Link>
              <Link href="/internship" onClick={closeMobileMenu} className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-blue-50 hover:text-primary transition-colors font-medium">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C6.5 6.253 2 10.998 2 17.25c0 5.105 3.07 9.408 7.5 11.398m0-13c5.5 0 10 4.745 10 10.75 0 5.105-3.07 9.408-7.5 11.398m0 0A21.408 21.408 0 0112 19.75m0 0A21.408 21.408 0 0119.5 29.25M15 12a3 3 0 11-6 0 3 3 0 016 0zm6 0a1 1 0 11-2 0 1 1 0 012 0z" />
                </svg>
                Internship
              </Link>
              <Link href="/contact" onClick={closeMobileMenu} className="flex items-center justify-center gap-2 px-4 py-3 mx-2 my-2 bg-gradient-to-r from-primary to-blue-600 text-white rounded-lg hover:shadow-lg transition-all font-semibold">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Contact Us
              </Link>
            </div>
          </div>
        </nav>
        {children}
        <Chatbot />
        
        {/* Footer */}
        <footer className="bg-gradient-to-b from-slate-900 via-slate-800 to-black text-white relative overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute top-0 left-0 w-96 h-96 bg-primary opacity-5 rounded-full blur-3xl -mt-40 -ml-40"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-600 opacity-5 rounded-full blur-3xl -mb-40 -mr-40"></div>
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            {/* Main Footer Content */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
              {/* Company Info */}
              <div className="group">
                <div className="mb-6">
                  <Link href="/" className="inline-block">
                    <Image 
                      src="/hmb-white.avif" 
                      alt="Help Me Buddy IT Pvt Ltd" 
                      width={256} 
                      height={41}
                      className="h-12 w-auto brightness-0 invert"
                    />
                  </Link>
                </div>
                <p className="text-gray-400 mb-8 leading-relaxed text-sm">
                  Your trusted partner for innovative digital solutions. We transform ideas into powerful web experiences and drive digital success.
                </p>
                <div className="flex space-x-3">
                  <a href="https://www.facebook.com/helpmebuddy.in" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300 shadow-lg">
                    <span className="sr-only">Facebook</span>
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  </a>
                  <a href="https://www.linkedin.com/company/helpmebuddy" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gradient-to-br from-blue-700 to-blue-800 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300 shadow-lg">
                    <span className="sr-only">LinkedIn</span>
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </a>
                  <a href="https://www.instagram.com/helpmebuddy.in" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gradient-to-br from-pink-600 to-purple-600 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300 shadow-lg">
                    <span className="sr-only">Instagram</span>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                      <rect x="3" y="3" width="18" height="18" rx="5" ry="5"></rect>
                      <circle cx="12" cy="12" r="4"></circle>
                      <circle cx="17.5" cy="6.5" r="1"></circle>
                    </svg>
                  </a>
                </div>
              </div>

              {/* Quick Links */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary to-blue-600 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.658 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold text-white">Navigation</h3>
                </div>
                <ul className="space-y-3">
                  <li>
                    <Link href="/" className="text-gray-400 hover:text-primary transition-colors flex items-center group">
                      <span className="w-7 h-7 mr-2 rounded-md bg-slate-800 group-hover:bg-primary/20 flex items-center justify-center transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-3m0 0l7-4 7 4M5 9v10a1 1 0 001 1h12a1 1 0 001-1V9m-9 5h4" />
                        </svg>
                      </span>
                      <span className="text-sm">Home</span>
                    </Link>
                  </li>
                  <li>
                    <Link href="/about" className="text-gray-400 hover:text-primary transition-colors flex items-center group">
                      <span className="w-7 h-7 mr-2 rounded-md bg-slate-800 group-hover:bg-primary/20 flex items-center justify-center transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </span>
                      <span className="text-sm">About Us</span>
                    </Link>
                  </li>
                  <li>
                    <Link href="/services" className="text-gray-400 hover:text-primary transition-colors flex items-center group">
                      <span className="w-7 h-7 mr-2 rounded-md bg-slate-800 group-hover:bg-primary/20 flex items-center justify-center transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                        </svg>
                      </span>
                      <span className="text-sm">Services</span>
                    </Link>
                  </li>
                  <li>
                    <Link href="/portfolio" className="text-gray-400 hover:text-primary transition-colors flex items-center group">
                      <span className="w-7 h-7 mr-2 rounded-md bg-slate-800 group-hover:bg-primary/20 flex items-center justify-center transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                      </span>
                      <span className="text-sm">Portfolio</span>
                    </Link>
                  </li>
                  <li>
                    <Link href="/contact" className="text-gray-400 hover:text-primary transition-colors flex items-center group">
                      <span className="w-7 h-7 mr-2 rounded-md bg-slate-800 group-hover:bg-primary/20 flex items-center justify-center transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      </span>
                      <span className="text-sm">Contact</span>
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Services */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.5a2 2 0 00-1 .268V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold text-white">Services</h3>
                </div>
                <ul className="space-y-3">
                  <li>
                    <Link href="/services/web-development" className="text-gray-400 hover:text-primary transition-colors flex items-center group">
                      <span className="w-7 h-7 mr-2 rounded-md bg-slate-800 group-hover:bg-primary/20 flex items-center justify-center transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" />
                        </svg>
                      </span>
                      <span className="text-sm">Web Development</span>
                    </Link>
                  </li>
                  <li>
                    <Link href="/services/app-development" className="text-gray-400 hover:text-primary transition-colors flex items-center group">
                      <span className="w-7 h-7 mr-2 rounded-md bg-slate-800 group-hover:bg-primary/20 flex items-center justify-center transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                        </svg>
                      </span>
                      <span className="text-sm">App Development</span>
                    </Link>
                  </li>
                  <li>
                    <Link href="/services/graphics-designing" className="text-gray-400 hover:text-primary transition-colors flex items-center group">
                      <span className="w-7 h-7 mr-2 rounded-md bg-slate-800 group-hover:bg-primary/20 flex items-center justify-center transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </span>
                      <span className="text-sm">Graphics Design</span>
                    </Link>
                  </li>
                  <li>
                    <Link href="/services/digital-marketing" className="text-gray-400 hover:text-primary transition-colors flex items-center group">
                      <span className="w-7 h-7 mr-2 rounded-md bg-slate-800 group-hover:bg-primary/20 flex items-center justify-center transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h6zm10 4a2 2 0 00-2-2h-2a2 2 0 00-2 2v4a2 2 0 002 2h2a2 2 0 002-2V9z" />
                        </svg>
                      </span>
                      <span className="text-sm">Digital Marketing</span>
                    </Link>
                  </li>
                  <li>
                    <Link href="/services/seo" className="text-gray-400 hover:text-primary transition-colors flex items-center group">
                      <span className="w-7 h-7 mr-2 rounded-md bg-slate-800 group-hover:bg-primary/20 flex items-center justify-center transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                      </span>
                      <span className="text-sm">SEO Services</span>
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Contact Info */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-gradient-to-br from-orange-600 to-red-600 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold text-white">Get In Touch</h3>
                </div>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-primary mr-3 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    </svg>
                    <span className="text-gray-400 text-sm leading-relaxed">
                      204 - Radhaswami Sayujya, Road, Vallabh Vidyanagar, Anand, Gujarat 388120
                    </span>
                  </li>
                  <li className="flex items-center">
                    <svg className="w-5 h-5 text-primary mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <a href="tel:+919119142242" className="text-gray-400 hover:text-primary transition-colors text-sm">
                      +91 91191 42242
                    </a>
                  </li>
                  <li className="flex items-center">
                    <svg className="w-5 h-5 text-primary mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <a href="mailto:support@helpmebuddy.in" className="text-gray-400 hover:text-primary transition-colors text-sm">
                      support@helpmebuddy.in
                    </a>
                  </li>
                  <li className="inline-block mt-4">
                    <a href="https://wa.me/919119142242" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-gradient-to-r from-green-600 to-green-700 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:shadow-lg transition-all hover:scale-105">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347"/>
                      </svg>
                      Chat with us
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-gray-700 pt-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <p className="text-gray-400 text-sm">
                  © {new Date().getFullYear()} <span className="text-primary font-semibold">Help Me Buddy IT Pvt Ltd</span>. All rights reserved.
                </p>
                <div className="flex flex-wrap justify-start md:justify-end gap-4 text-sm">
                  <Link href="/privacy-policy" className="text-gray-400 hover:text-primary transition-colors flex items-center gap-1">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                    </svg>
                    Privacy
                  </Link>
                  <Link href="/terms-conditions" className="text-gray-400 hover:text-primary transition-colors flex items-center gap-1">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.414l4.293 4.293a1 1 0 01.263.464l2 5A2 2 0 0120 12.5V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 011 1v6H6v-6z" clipRule="evenodd" />
                    </svg>
                    Terms
                  </Link>
                  <Link href="/refund-policy" className="text-gray-400 hover:text-primary transition-colors flex items-center gap-1">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                    Refund
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}