'use client';
import { useState } from 'react';

export default function FAQs() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      category: "General",
      questions: [
        {
          q: "What services does Help Me Buddy IT provide?",
          a: "We offer comprehensive IT solutions including Web Development, App Development, Digital Marketing, SEO, Graphics Design, Website Maintenance, Website Optimization, IT Consulting, and Social Media Management."
        },
        {
          q: "Where is Help Me Buddy IT located?",
          a: "We are based in Anand, Gujarat, India, but we serve clients globally with our digital services."
        },
        {
          q: "How can I get a quote for my project?",
          a: "You can get an instant quote by contacting us through our website, chatbot, email at info@helpmebuddy.in, or by calling +91 91191 42242."
        },
        {
          q: "Do you work with startups and small businesses?",
          a: "Yes! We specialize in helping businesses of all sizes, from startups to established enterprises, with tailored IT solutions that fit their budget and requirements."
        }
      ]
    },
    {
      category: "Services & Pricing",
      questions: [
        {
          q: "What is the typical timeline for a website development project?",
          a: "The timeline varies based on complexity. A basic website takes 2-3 weeks, while complex e-commerce or custom applications can take 6-12 weeks. We provide detailed timelines after understanding your requirements."
        },
        {
          q: "Do you offer website maintenance services?",
          a: "Yes, we provide comprehensive website maintenance packages including updates, security patches, content updates, performance optimization, and technical support."
        },
        {
          q: "What are your payment terms?",
          a: "Typically, we require 25-40% advance payment to start the project, with the remaining amount due upon completion. We offer flexible payment plans for larger projects."
        },
        {
          q: "Do you provide custom solutions or use templates?",
          a: "We provide both options based on your needs and budget. Custom solutions are built from scratch for unique requirements, while template-based solutions offer faster delivery at lower costs."
        },
        {
          q: "What is included in your SEO packages?",
          a: "Our SEO packages include keyword research, on-page optimization, technical SEO, content optimization, backlink building, monthly reports, and ongoing optimization based on performance."
        }
      ]
    },
    {
      category: "Technical & Support",
      questions: [
        {
          q: "What technologies do you use for web development?",
          a: "We use modern technologies including React.js, Next.js, Node.js, PHP, Python, and popular CMS platforms like WordPress, Shopify, and Magento based on project requirements."
        },
        {
          q: "Will my website be mobile-friendly?",
          a: "Absolutely! All our websites are fully responsive and optimized for mobile devices, tablets, and desktops to ensure the best user experience across all platforms."
        },
        {
          q: "Do you provide hosting and domain services?",
          a: "Yes, we can help you with domain registration, hosting setup, SSL certificates, and ongoing server management. We work with reliable hosting providers to ensure optimal performance."
        },
        {
          q: "What kind of support do you offer after project completion?",
          a: "We provide post-launch support including bug fixes, technical assistance, and training. Extended support and maintenance packages are also available."
        },
        {
          q: "Can you help migrate my existing website?",
          a: "Yes, we offer website migration services including platform migrations, hosting transfers, and redesigns while preserving your data and SEO rankings."
        }
      ]
    },
    {
      category: "Digital Marketing",
      questions: [
        {
          q: "How long does it take to see results from SEO?",
          a: "SEO is a long-term strategy. You may start seeing improvements in 3-6 months, with significant results typically appearing after 6-12 months of consistent optimization."
        },
        {
          q: "Do you manage social media accounts?",
          a: "Yes, we offer complete social media management including content creation, posting schedules, engagement, advertising campaigns, and performance analytics."
        },
        {
          q: "What platforms do you advertise on?",
          a: "We run advertising campaigns on Google Ads, Facebook, Instagram, LinkedIn, Twitter, and other platforms based on where your target audience is most active."
        },
        {
          q: "Can you help with content creation?",
          a: "Yes, our team creates engaging content including blog posts, social media content, infographics, videos, and website copy tailored to your brand voice."
        }
      ]
    },
    {
      category: "Project Process",
      questions: [
        {
          q: "What is your development process?",
          a: "Our process includes: 1) Requirement Analysis, 2) Planning & Strategy, 3) Design & Prototyping, 4) Development, 5) Testing & QA, 6) Deployment, and 7) Post-launch Support."
        },
        {
          q: "Will I own the source code and designs?",
          a: "Yes, upon full payment, you will own all rights to the source code, designs, and content created for your project."
        },
        {
          q: "How do you handle revisions?",
          a: "Most packages include 2-3 rounds of revisions. Additional revisions can be accommodated based on the scope and may incur additional charges for major changes."
        },
        {
          q: "Can I see the progress during development?",
          a: "Absolutely! We provide regular updates, staging access, and progress reports so you can review and provide feedback throughout the development process."
        },
        {
          q: "What if I'm not satisfied with the final product?",
          a: "Your satisfaction is our priority. We work closely with you throughout the project and make necessary adjustments. Please refer to our refund policy for specific terms."
        }
      ]
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  let globalIndex = 0;

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-blue-700 text-secondary py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in-up">
              Frequently Asked Questions
            </h1>
            <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto">
              Find answers to common questions about our services, pricing, and process
            </p>
          </div>
        </div>
      </section>

      {/* FAQs Content */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {faqs.map((category, catIndex) => {
            return (
              <div key={catIndex} className="mb-12">
                <h2 className="text-3xl font-bold text-primary mb-6 flex items-center">
                  <span className="bg-primary text-white w-10 h-10 rounded-full flex items-center justify-center mr-3">
                    {catIndex + 1}
                  </span>
                  {category.category}
                </h2>
                <div className="space-y-4">
                  {category.questions.map((faq) => {
                    const currentIndex = globalIndex++;
                    return (
                      <div
                        key={currentIndex}
                        className="bg-white rounded-lg shadow-soft overflow-hidden transition-all duration-300 hover:shadow-lg"
                      >
                        <button
                          onClick={() => toggleFAQ(currentIndex)}
                          className="w-full text-left px-6 py-5 flex justify-between items-center focus:outline-none"
                        >
                          <h3 className="text-lg font-semibold text-charcoal pr-4">
                            {faq.q}
                          </h3>
                          <svg
                            className={`w-6 h-6 text-primary transition-transform duration-300 flex-shrink-0 ${
                              openIndex === currentIndex ? 'transform rotate-180' : ''
                            }`}
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M19 9l-7 7-7-7"
                            />
                          </svg>
                        </button>
                        <div
                          className={`transition-all duration-300 overflow-hidden ${
                            openIndex === currentIndex ? 'max-h-96' : 'max-h-0'
                          }`}
                        >
                          <div className="px-6 pb-5 text-gray-700 leading-relaxed">
                            {faq.a}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}

          {/* Still Have Questions */}
          <div className="mt-16 bg-gradient-to-r from-primary to-blue-700 text-secondary rounded-2xl p-8 md:p-12 text-center shadow-lg">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Still Have Questions?
            </h2>
            <p className="text-lg md:text-xl mb-8 opacity-90">
              Our team is here to help you with any questions or concerns
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-md"
              >
                Contact Us
              </a>
              <a
                href="tel:+919119142242"
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-primary transition-all duration-300 transform hover:scale-105"
              >
                📞 Call +91 91191 42242
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
