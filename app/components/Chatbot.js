'use client';

import { useState, useEffect, useRef } from 'react';

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "👋 Hi! I'm Help Me Buddy. I can help you with:\n\n💼 Business Services (Web, App, Marketing)\n🎓 Student Internships\n💰 Pricing & Quotes\n📞 Booking Consultations\n💬 WhatsApp: +91 91191 42242\n\nHow can I assist you today?", sender: 'bot' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  // Lead collection state
  const [leadData, setLeadData] = useState({
    fullName: '',
    phone: '',
    phoneCountry: '',
    phoneCode: '',
    email: '',
    businessType: '',
    requiredService: '',
    budgetRange: '',
    source: 'AI Chatbot',
    timeline: '',
    city: '',
    notes: ''
  });
  const [collectingInfo, setCollectingInfo] = useState(false);
  const [collectedFields, setCollectedFields] = useState(new Set());

  const scrollToBottom = () => {
    if (messagesEndRef.current) {
      window.requestAnimationFrame(() => {
        messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
      });
    }
  };

  useEffect(scrollToBottom, [messages]);

  // Lead collection functions
  const updateLeadData = (field, value) => {
    setLeadData(prev => ({ ...prev, [field]: value }));
    setCollectedFields(prev => new Set([...prev, field]));
  };

  const generateChatSummary = () => {
    const conversation = messages.map(m => `${m.sender}: ${m.text}`).join('\n');
    return `Chat Summary: User inquired about ${leadData.requiredService || 'services'}. Conversation covered pricing, features, and consultation booking.`;
  };

  const getNextQuestion = () => {
    const missingFields = ['fullName', 'phone', 'email', 'businessType', 'requiredService', 'budgetRange', 'timeline', 'city'];
    const nextField = missingFields.find(field => !collectedFields.has(field));
    
    switch (nextField) {
      case 'fullName':
        return "May I know your full name to proceed?";
      case 'phone':
        return "Thanks! What's your phone number or WhatsApp number for easy communication?";
      case 'email':
        return "Perfect! What's your email address?";
      case 'businessType':
        return "What type of business do you run? (e.g., Retail, Healthcare, Consulting, etc.)";
      case 'requiredService':
        return "Which of our services interests you most? (Web Development, App Development, Digital Marketing, etc.)";
      case 'budgetRange':
        return "What's your approximate budget range for this project? (Under ₹50K, ₹50K-₹1L, ₹1L-₹5L, Above ₹5L)";
      case 'timeline':
        return "When would you like to start this project? (Urgent/Within 1 month, Within 3 months, Later)";
      case 'city':
        return "Which city are you located in?";
      default:
        return null;
    }
  };

  const isLeadComplete = () => {
    const requiredFields = ['fullName', 'phone', 'email', 'businessType', 'requiredService', 'budgetRange', 'timeline', 'city'];
    return requiredFields.every(field => collectedFields.has(field));
  };

  const submitLead = () => {
    const completeLead = {
      ...leadData,
      notes: generateChatSummary(),
      submittedAt: new Date().toISOString()
    };
    
    // In a real app, this would send to backend
    console.log('Lead Submitted:', completeLead);
    
    // Show confirmation
    setMessages(prev => [...prev, { 
      text: "✅ **Lead Submitted Successfully!**\n\nThank you for providing your details. Our team will contact you within 24 hours to discuss your project.\n\n📞 Phone: " + leadData.phone + "\n📧 Email: " + leadData.email + "\n\nIs there anything else I can help you with?", 
      sender: 'bot' 
    }]);
    
    // Reset for new conversation
    setLeadData({
      fullName: '',
      phone: '',
      phoneCountry: '',
      phoneCode: '',
      email: '',
      businessType: '',
      requiredService: '',
      budgetRange: '',
      source: 'AI Chatbot',
      timeline: '',
      city: '',
      notes: ''
    });
    setCollectedFields(new Set());
    setCollectingInfo(false);
  };

  const responses = {
    services: "We offer comprehensive IT services including:\n• Web Development\n• App Development\n• Digital Marketing\n• SEO\n• Graphics Designing\n• Website Maintenance\n• Website Optimization\n• Social Media Management\n• IT Consulting\n\nWhich service interests you most?",
    
    'web development': "🌐 **Web Development Services**\n\nWe create stunning, high-performance websites using cutting-edge technologies:\n\n**Technologies:** React, Next.js, Node.js, PHP, WordPress\n**Features:** Responsive design, SEO optimization, fast loading, secure\n**Types:** Business websites, E-commerce, Portals, Landing pages\n**Timeline:** 2-8 weeks depending on complexity\n**Pricing:** ₹25,000 - ₹2,50,000\n\n**Popular Packages:**\n• Basic Website: ₹25,000\n• Professional Site: ₹75,000\n• E-commerce: ₹1,25,000+\n\nWould you like a custom quote for your website project?",
    
    'app development': "📱 **App Development Services**\n\nNative and cross-platform mobile applications for iOS and Android:\n\n**Technologies:** React Native, Flutter, Swift, Kotlin\n**Features:** Offline support, push notifications, in-app purchases\n**Types:** Business apps, E-commerce apps, Utility apps\n**Timeline:** 4-12 weeks\n**Pricing:** ₹50,000 - ₹5,00,000\n\n**Popular Packages:**\n• Basic App: ₹75,000\n• Feature-rich App: ₹1,50,000\n• Enterprise App: ₹3,00,000+\n\nDo you have a specific app idea in mind? Let's discuss your requirements!",
    
    'digital marketing': "📈 **Digital Marketing Services**\n\nComprehensive online marketing strategies to grow your business:\n\n**Services Include:**\n• Social Media Marketing\n• PPC Advertising (Google Ads)\n• Content Marketing\n• Email Marketing\n• Influencer Partnerships\n\n**Platforms:** Facebook, Instagram, LinkedIn, Google, TikTok\n**Timeline:** Ongoing campaigns with monthly reporting\n**Pricing:** ₹15,000 - ₹1,00,000/month\n\n**Results:** Increased traffic, leads, and sales\n\nReady to boost your online presence? I can help you get started!",
    
    'seo': "🔍 **SEO (Search Engine Optimization)**\n\nImprove your search rankings and organic traffic:\n\n**Services:**\n• Keyword Research & Analysis\n• On-page SEO Optimization\n• Technical SEO Audits\n• Link Building\n• Local SEO\n• Monthly Reporting\n\n**Timeline:** 3-6 months for significant results\n**Pricing:** ₹10,000 - ₹50,000/month\n\n**Expected Results:**\n• 200-500% traffic increase\n• Higher search rankings\n• More qualified leads\n\nWant to rank higher on Google? Let's optimize your website!",
    
    'graphics designing': "🎨 **Graphics Designing Services**\n\nCreative visual solutions for your brand:\n\n**Services:**\n• Logo Design\n• Brand Identity\n• Social Media Graphics\n• Brochures & Flyers\n• Business Cards\n• Website Banners\n• Packaging Design\n\n**Software:** Adobe Creative Suite, Figma, Canva\n**Timeline:** 3-10 days per project\n**Pricing:** ₹5,000 - ₹50,000 per project\n\n**Deliverables:** Source files, multiple concepts, revisions\n\nNeed stunning visuals for your brand? Let's create something amazing!",
    
    'website maintenance': "🔧 **Website Maintenance Services**\n\nKeep your website secure, updated, and performing optimally:\n\n**Services:**\n• Security Updates & Patches\n• Performance Optimization\n• Content Updates\n• Backup & Recovery\n• Bug Fixes\n• 24/7 Monitoring\n\n**Timeline:** Monthly/Quarterly plans\n**Pricing:** ₹5,000 - ₹25,000/month\n\n**Benefits:** 99.9% uptime, fast loading, secure site\n\nDon't let your website become outdated! Choose a maintenance plan today.",
    
    'website optimization': "⚡ **Website Optimization Services**\n\nEnhance speed, usability, and conversion rates:\n\n**Services:**\n• Speed Optimization\n• Mobile Responsiveness\n• SEO Improvements\n• User Experience (UX) Enhancements\n• Conversion Rate Optimization (CRO)\n• A/B Testing\n\n**Timeline:** 1-4 weeks\n**Pricing:** ₹15,000 - ₹75,000\n\n**Results:** Faster loading, better user experience, higher conversions\n\nReady to optimize your website performance? Let's see what we can improve!",
    
    'social media management': "📱 **Social Media Management**\n\nGrow your brand presence across social platforms:\n\n**Services:**\n• Content Creation & Scheduling\n• Community Management\n• Social Media Strategy\n• Engagement Analytics\n• Influencer Collaborations\n• Ad Campaign Management\n\n**Platforms:** Instagram, Facebook, LinkedIn, Twitter, TikTok\n**Timeline:** Monthly campaigns\n**Pricing:** ₹10,000 - ₹75,000/month\n\n**Results:** Increased followers, engagement, brand awareness\n\nLet's build your social media presence! Which platforms are you most active on?",
    
    'it consulting': "🛠️ **IT Consulting Services**\n\nExpert advice and strategic IT solutions:\n\n**Services:**\n• Technology Assessment\n• Digital Transformation\n• Cloud Migration\n• Cybersecurity Consulting\n• IT Infrastructure Planning\n• Software Recommendations\n\n**Timeline:** Project-based\n**Pricing:** ₹25,000 - ₹2,00,000 per project\n\n**Benefits:** Cost savings, improved efficiency, future-proof solutions\n\nNeed expert IT guidance for your business? Let's discuss your challenges!",
    
    internship: "🎓 **Internship Programs for Students**\n\nGain real-world experience and kickstart your tech career!\n\n**Domains Available:**\n• Web Development (React, Next.js, Node.js)\n• App Development (React Native, Flutter)\n• Graphics Design (Adobe Suite, Figma)\n• Digital Marketing (SEO, Social Media)\n• SEO Specialist\n• Business Development\n\n**Programs:**\n✅ 1 Month FREE - Basic training + Certificate\n✅ 3 Month ₹2,999 - Real projects + Stipend + Placement support (MOST POPULAR)\n✅ 6 Month ₹4,999 - Advanced training + Guaranteed stipend + Team lead opportunity\n\n**What You Get:**\n• Work on real client projects\n• Industry mentorship from experts\n• Certificate + Experience letter\n• Portfolio building\n• Placement assistance (85% placement rate)\n• Flexible remote schedule\n• 10-15 hours/week commitment\n\n**Eligibility:** College students (any year/branch), recent graduates, career switchers - No prior experience needed!\n\n**Special Offer:** 20% student discount with valid college ID!\n\n**How to Apply:**\n📧 Email: internship@helpmebuddy.com\n📱 WhatsApp: +91 91191 42242\n🌐 Visit: /internship page\n\nReady to start? Type 'apply for internship' or ask me specific questions like:\n• Duration options\n• What will I learn?\n• Stipend details\n• Certificate validity\n• Placement support",
    
    pricing: "Our pricing depends on your specific needs. We offer:\n• Basic Package: ₹25,000 - ₹50,000\n• Professional Package: ₹50,000 - ₹1,50,000\n• Enterprise Package: ₹1,50,000+\n\nWould you like me to generate a custom quote for your project?",
    
    clinic: "🏥 **Clinic Website Package**\n\nPerfect for healthcare businesses:\n\n**Features:**\n• Appointment booking system\n• Doctor profiles & schedules\n• Patient portal\n• Telemedicine integration\n• HIPAA compliance\n• Mobile-responsive design\n\n**Timeline:** 3-6 weeks\n**Pricing:** ₹75,000 - ₹1,50,000\n\n**Why Choose Us:** Healthcare expertise, secure & compliant\n\nReady to digitize your clinic?",
    
    consultation: "I'd be happy to help you book a free consultation! Please provide your:\n• Name\n• Email\n• Phone number\n• Business type\n• Preferred date/time\n\nOr message us on WhatsApp: +91 91191 42242 for instant booking.",
    
    internship_apply: "🎯 **Ready to Apply for Internship?**\n\nGreat choice! Here's how to apply:\n\n**Quick Apply via WhatsApp:**\n📱 Message us: +91 91191 42242\nSay: 'I want to apply for [Domain] internship'\n\n**Or Email Application:**\n📧 Send to: internship@helpmebuddy.com\nInclude: Resume + Preferred domain + Availability\n\n**Or Fill Contact Form:**\n🌐 Visit: helpmebuddy.in/contact\nSelect 'Internship Program' in service\n\n**Application Process:**\n1️⃣ Submit application\n2️⃣ Quick interview (15 mins)\n3️⃣ Onboarding & mentor assignment\n4️⃣ Start learning & working on projects!\n\n**No application fees!** Just your enthusiasm to learn.\n\nShall I connect you to WhatsApp now?",
    
    internship_duration: "⏰ **Internship Duration Options:**\n\n**1 Month Program (FREE)**\n• Duration: 4 weeks\n• Commitment: 10 hrs/week\n• Best for: Exploring & basic learning\n\n**3 Month Program (₹2,999) - RECOMMENDED**\n• Duration: 12 weeks\n• Commitment: 10-15 hrs/week\n• Best for: Serious learners & job seekers\n• Includes: Real projects + Stipend + Placement\n\n**6 Month Program (₹4,999)**\n• Duration: 24 weeks\n• Commitment: 15+ hrs/week\n• Best for: Career builders & graduates\n• Includes: Team lead role + Guaranteed stipend\n\n**All programs are:**\n✅ Flexible schedule (work around college)\n✅ Remote/Work from home\n✅ Weekend batches available\n\nWhich duration interests you?",
    
    internship_certificate: "📜 **Certificate & Experience Letter:**\n\n**After Completion, You Get:**\n\n1️⃣ **Internship Completion Certificate**\n• Company letterhead\n• Signed & stamped\n• Domain/skills mentioned\n• Valid for college/university submission\n• Digital + Hard copy\n\n2️⃣ **Experience Letter (3 & 6 month programs)**\n• Professional format\n• Projects worked on\n• Skills acquired\n• Duration of internship\n• For job applications\n\n3️⃣ **LinkedIn Recommendation (6 month program)**\n• From senior team members\n• Boosts your profile\n\n**Certificate Validity:**\n✅ Recognized nationally\n✅ Accepted by most companies\n✅ Valid for college credit (check with your college)\n✅ Lifetime validity\n\n**Bonus:** Top performers get 'Letter of Recommendation' for job applications!\n\nWant to know more about any other aspect?",
    
    whatsapp: "Great! Message our team on WhatsApp: +91 91191 42242. 📱",
    
    quote: "I'll help you get a custom quotation. Please tell me about your project:\n• What type of website/app do you need?\n• Your budget range\n• Timeline\n• Specific features required\n\nOr I can send you to our contact form.",
    
    default: "I'm here to help with information about our IT services, pricing, or booking consultations. You can ask me about:\n• Our services (Web, App, Design, Marketing)\n• Internship programs for students\n• Pricing and packages\n• Custom quotations\n• Free consultations\n• Industry-specific solutions\n\nWhat would you like to know?"
  };

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const detectPhoneCountry = (phone) => {
    // Remove all non-digit characters except + and spaces
    const cleanPhone = phone.replace(/[^\d+\s-()]/g, '').replace(/\s+/g, ' ').trim();
    
    // Common country codes and their countries
    const countryCodes = {
      '+1': 'United States/Canada',
      '+7': 'Russia/Kazakhstan',
      '+20': 'Egypt',
      '+27': 'South Africa',
      '+30': 'Greece',
      '+31': 'Netherlands',
      '+32': 'Belgium',
      '+33': 'France',
      '+34': 'Spain',
      '+36': 'Hungary',
      '+39': 'Italy',
      '+40': 'Romania',
      '+41': 'Switzerland',
      '+43': 'Austria',
      '+44': 'United Kingdom',
      '+45': 'Denmark',
      '+46': 'Sweden',
      '+47': 'Norway',
      '+48': 'Poland',
      '+49': 'Germany',
      '+51': 'Peru',
      '+52': 'Mexico',
      '+53': 'Cuba',
      '+54': 'Argentina',
      '+55': 'Brazil',
      '+56': 'Chile',
      '+57': 'Colombia',
      '+58': 'Venezuela',
      '+60': 'Malaysia',
      '+61': 'Australia',
      '+62': 'Indonesia',
      '+63': 'Philippines',
      '+64': 'New Zealand',
      '+65': 'Singapore',
      '+66': 'Thailand',
      '+81': 'Japan',
      '+82': 'South Korea',
      '+84': 'Vietnam',
      '+86': 'China',
      '+90': 'Turkey',
      '+91': 'India',
      '+92': 'Pakistan',
      '+93': 'Afghanistan',
      '+94': 'Sri Lanka',
      '+95': 'Myanmar',
      '+98': 'Iran',
      '+212': 'Morocco',
      '+213': 'Algeria',
      '+216': 'Tunisia',
      '+218': 'Libya',
      '+220': 'Gambia',
      '+221': 'Senegal',
      '+222': 'Mauritania',
      '+223': 'Mali',
      '+224': 'Guinea',
      '+225': 'Ivory Coast',
      '+226': 'Burkina Faso',
      '+227': 'Niger',
      '+228': 'Togo',
      '+229': 'Benin',
      '+230': 'Mauritius',
      '+231': 'Liberia',
      '+232': 'Sierra Leone',
      '+233': 'Ghana',
      '+234': 'Nigeria',
      '+235': 'Chad',
      '+236': 'Central African Republic',
      '+237': 'Cameroon',
      '+238': 'Cape Verde',
      '+239': 'Sao Tome and Principe',
      '+240': 'Equatorial Guinea',
      '+241': 'Gabon',
      '+242': 'Republic of the Congo',
      '+243': 'Democratic Republic of the Congo',
      '+244': 'Angola',
      '+245': 'Guinea-Bissau',
      '+246': 'British Indian Ocean Territory',
      '+248': 'Seychelles',
      '+249': 'Sudan',
      '+250': 'Rwanda',
      '+251': 'Ethiopia',
      '+252': 'Somalia',
      '+253': 'Djibouti',
      '+254': 'Kenya',
      '+255': 'Tanzania',
      '+256': 'Uganda',
      '+257': 'Burundi',
      '+258': 'Mozambique',
      '+260': 'Zambia',
      '+261': 'Madagascar',
      '+262': 'Reunion/Mayotte',
      '+263': 'Zimbabwe',
      '+264': 'Namibia',
      '+265': 'Malawi',
      '+266': 'Lesotho',
      '+267': 'Botswana',
      '+268': 'Swaziland',
      '+269': 'Comoros',
      '+290': 'Saint Helena',
      '+291': 'Eritrea',
      '+297': 'Aruba',
      '+298': 'Faroe Islands',
      '+299': 'Greenland',
      '+350': 'Gibraltar',
      '+351': 'Portugal',
      '+352': 'Luxembourg',
      '+353': 'Ireland',
      '+354': 'Iceland',
      '+355': 'Albania',
      '+356': 'Malta',
      '+357': 'Cyprus',
      '+358': 'Finland',
      '+359': 'Bulgaria',
      '+370': 'Lithuania',
      '+371': 'Latvia',
      '+372': 'Estonia',
      '+373': 'Moldova',
      '+374': 'Armenia',
      '+375': 'Belarus',
      '+376': 'Andorra',
      '+377': 'Monaco',
      '+378': 'San Marino',
      '+380': 'Ukraine',
      '+381': 'Serbia',
      '+382': 'Montenegro',
      '+383': 'Kosovo',
      '+385': 'Croatia',
      '+386': 'Slovenia',
      '+387': 'Bosnia and Herzegovina',
      '+389': 'Macedonia',
      '+420': 'Czech Republic',
      '+421': 'Slovakia',
      '+423': 'Liechtenstein',
      '+500': 'Falkland Islands',
      '+501': 'Belize',
      '+502': 'Guatemala',
      '+503': 'El Salvador',
      '+504': 'Honduras',
      '+505': 'Nicaragua',
      '+506': 'Costa Rica',
      '+507': 'Panama',
      '+508': 'Saint Pierre and Miquelon',
      '+509': 'Haiti',
      '+590': 'Guadeloupe',
      '+591': 'Bolivia',
      '+592': 'Guyana',
      '+593': 'Ecuador',
      '+594': 'French Guiana',
      '+595': 'Paraguay',
      '+596': 'Martinique',
      '+597': 'Suriname',
      '+598': 'Uruguay',
      '+599': 'Netherlands Antilles',
      '+670': 'East Timor',
      '+672': 'Antarctica',
      '+673': 'Brunei',
      '+674': 'Nauru',
      '+675': 'Papua New Guinea',
      '+676': 'Tonga',
      '+677': 'Solomon Islands',
      '+678': 'Vanuatu',
      '+679': 'Fiji',
      '+680': 'Palau',
      '+681': 'Wallis and Futuna',
      '+682': 'Cook Islands',
      '+683': 'Niue',
      '+684': 'American Samoa',
      '+685': 'Samoa',
      '+686': 'Kiribati',
      '+687': 'New Caledonia',
      '+688': 'Tuvalu',
      '+689': 'French Polynesia',
      '+690': 'Tokelau',
      '+691': 'Micronesia',
      '+692': 'Marshall Islands',
      '+850': 'North Korea',
      '+852': 'Hong Kong',
      '+853': 'Macau',
      '+855': 'Cambodia',
      '+856': 'Laos',
      '+880': 'Bangladesh',
      '+886': 'Taiwan',
      '+960': 'Maldives',
      '+961': 'Lebanon',
      '+962': 'Jordan',
      '+963': 'Syria',
      '+964': 'Iraq',
      '+965': 'Kuwait',
      '+966': 'Saudi Arabia',
      '+967': 'Yemen',
      '+968': 'Oman',
      '+970': 'Palestine',
      '+971': 'United Arab Emirates',
      '+972': 'Israel',
      '+973': 'Bahrain',
      '+974': 'Qatar',
      '+975': 'Bhutan',
      '+976': 'Mongolia',
      '+977': 'Nepal',
      '+992': 'Tajikistan',
      '+993': 'Turkmenistan',
      '+994': 'Azerbaijan',
      '+995': 'Georgia',
      '+996': 'Kyrgyzstan',
      '+998': 'Uzbekistan'
    };

    // Check for country codes
    for (const [code, country] of Object.entries(countryCodes)) {
      if (cleanPhone.startsWith(code)) {
        return { country, code, isValid: true };
      }
    }

    // If no country code found, assume it's from India (most common for this business)
    if (/^\d{10}$/.test(cleanPhone.replace(/\D/g, ''))) {
      return { country: 'India', code: '+91', isValid: true };
    }

    // If it doesn't match any pattern, mark as unknown
    return { country: 'Unknown', code: '', isValid: cleanPhone.length >= 10 };
  };

  const getResponse = (userMessage) => {
    const msg = userMessage.toLowerCase();
    
    // Handle lead collection responses
    if (collectingInfo) {
      if (!collectedFields.has('fullName') && !leadData.fullName) {
        updateLeadData('fullName', userMessage);
        const nextQ = getNextQuestion();
        return nextQ ? nextQ : "Thanks! Now, what's your phone number or WhatsApp number?";
      }
      if (!collectedFields.has('phone') && !leadData.phone) {
        const phoneValidation = detectPhoneCountry(userMessage);
        if (!phoneValidation.isValid) {
          return "Please provide a valid phone number with country code (e.g., +91 for India, +1 for US, etc.) or 10-digit number.";
        }
        updateLeadData('phone', userMessage);
        updateLeadData('phoneCountry', phoneValidation.country);
        updateLeadData('phoneCode', phoneValidation.code);
        const nextQ = getNextQuestion();
        return nextQ ? nextQ : "Great! What's your email address?";
      }
      if (!collectedFields.has('email') && !leadData.email) {
        if (!validateEmail(userMessage)) {
          return "Please provide a valid email address (e.g., example@domain.com).";
        }
        updateLeadData('email', userMessage);
        const nextQ = getNextQuestion();
        return nextQ ? nextQ : "Perfect! What type of business do you have?";
      }
      if (!collectedFields.has('businessType') && !leadData.businessType) {
        updateLeadData('businessType', userMessage);
        const nextQ = getNextQuestion();
        return nextQ ? nextQ : "Excellent! Which service are you interested in?";
      }
      if (!collectedFields.has('requiredService') && !leadData.requiredService) {
        updateLeadData('requiredService', userMessage);
        const nextQ = getNextQuestion();
        return nextQ ? nextQ : "Got it! What's your budget range?";
      }
      if (!collectedFields.has('budgetRange') && !leadData.budgetRange) {
        updateLeadData('budgetRange', userMessage);
        const nextQ = getNextQuestion();
        return nextQ ? nextQ : "Understood! What's your preferred timeline?";
      }
      if (!collectedFields.has('timeline') && !leadData.timeline) {
        updateLeadData('timeline', userMessage);
        const nextQ = getNextQuestion();
        return nextQ ? nextQ : "Noted! What's your city?";
      }
      if (!collectedFields.has('city') && !leadData.city) {
        updateLeadData('city', userMessage);
        setTimeout(() => submitLead(), 1000);
        return "Thanks for sharing your information! Our team will get back to you soon with more details!";
      }
    }

    // Check for specific services first
    if (msg.includes('web') && (msg.includes('development') || msg.includes('site') || msg.includes('website'))) {
      return responses['web development'];
    } else if (msg.includes('app') && msg.includes('development')) {
      return responses['app development'];
    } else if (msg.includes('digital') && msg.includes('marketing')) {
      return responses['digital marketing'];
    } else if (msg.includes('seo') || (msg.includes('search') && msg.includes('optimization'))) {
      return responses['seo'];
    } else if (msg.includes('graphics') || msg.includes('design')) {
      return responses['graphics designing'];
    } else if (msg.includes('maintenance') || msg.includes('support')) {
      return responses['website maintenance'];
    } else if (msg.includes('optimization') || msg.includes('speed') || msg.includes('performance')) {
      return responses['website optimization'];
    } else if (msg.includes('social') && msg.includes('media')) {
      return responses['social media management'];
    } else if (msg.includes('consulting') || msg.includes('it') && msg.includes('consult')) {
      return responses['it consulting'];
    } else if (
      msg.includes('internship') || 
      msg.includes('intern') || 
      msg.includes('training') || 
      msg.includes('student') || 
      (msg.includes('learn') && (msg.includes('web') || msg.includes('app') || msg.includes('coding') || msg.includes('programming'))) ||
      msg.includes('college') || 
      msg.includes('fresher') || 
      msg.includes('graduate') ||
      msg.includes('beginner') ||
      msg.includes('certificate') ||
      msg.includes('experience letter') ||
      (msg.includes('career') && (msg.includes('start') || msg.includes('begin') || msg.includes('launch'))) ||
      (msg.includes('job') && (msg.includes('prepare') || msg.includes('ready'))) ||
      msg.includes('placement') ||
      msg.includes('mentorship') ||
      msg.includes('skill') && (msg.includes('learn') || msg.includes('develop') || msg.includes('build'))
    ) {
      return responses['internship'];
    }
    
    // Specific internship queries
    else if ((msg.includes('apply') || msg.includes('join') || msg.includes('enroll') || msg.includes('register')) && (msg.includes('internship') || msg.includes('intern') || msg.includes('program'))) {
      return responses['internship_apply'];
    } else if ((msg.includes('duration') || msg.includes('how long') || msg.includes('time') || msg.includes('month')) && (msg.includes('internship') || msg.includes('program'))) {
      return responses['internship_duration'];
    } else if ((msg.includes('certificate') || msg.includes('experience letter') || msg.includes('letter')) && (msg.includes('internship') || msg.includes('get') || msg.includes('receive'))) {
      return responses['internship_certificate'];
    }
    
    // General queries
    else if (msg.includes('service') || msg.includes('offer') || msg.includes('what do you')) {
      return responses.services;
    } else if (msg.includes('price') || msg.includes('cost') || msg.includes('package')) {
      if (msg.includes('clinic') || msg.includes('hospital') || msg.includes('medical')) return responses.clinic;
      return responses.pricing;
    } else if (msg.includes('consultation') || msg.includes('meeting') || msg.includes('book')) {
      setCollectingInfo(true);
      return "I'd be happy to help you book a free consultation! To get started, what's your full name?";
    } else if (msg.includes('whatsapp') || msg.includes('chat')) {
      return responses.whatsapp;
    } else if (msg.includes('quote') || msg.includes('quotation')) {
      setCollectingInfo(true);
      return "I'll help you get a custom quotation. To provide you with the best quote, what's your full name?";
    } else if (msg.toLowerCase().includes('yes') || msg.toLowerCase().includes('sure') || msg.toLowerCase().includes('okay') || msg.toLowerCase().includes('ok') || msg.toLowerCase().includes('interested') || msg.toLowerCase().includes('please')) {
      setCollectingInfo(true);
      return "Great! I'd be happy to help you get started with a customized solution. To begin, may I know your full name?";
    } else {
      return responses.default;
    }
  };

  const getServiceResponse = (msg) => {
    // Return appropriate service response based on message
    if (msg.includes('web')) return "Regarding web development, we can create a stunning website for you!";
    if (msg.includes('app')) return "For app development, we build both iOS and Android applications!";
    if (msg.includes('marketing')) return "Our digital marketing services will boost your online presence!";
    return "Our team will get back to you soon with more details!";
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = { text: input, sender: 'user' };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const botResponse = { text: getResponse(input), sender: 'bot' };
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000); // Random delay for realism
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  const handleQuickAction = (action) => {
    let message = '';
    let response = '';

    switch (action) {
      case 'services':
        message = 'What services do you offer?';
        response = responses.services;
        break;
      case 'webdev':
        message = 'Tell me about web development';
        response = responses['web development'];
        break;
      case 'appdev':
        message = 'Tell me about app development';
        response = responses['app development'];
        break;
      case 'digitalmarketing':
        message = 'Tell me about digital marketing';
        response = responses['digital marketing'];
        break;
      case 'seo':
        message = 'Tell me about SEO services';
        response = responses['seo'];
        break;
      case 'pricing':
        message = 'Tell me about your pricing';
        response = responses.pricing;
        break;
      case 'consultation':
        message = 'I want to book a consultation';
        response = responses.consultation;
        break;
      case 'whatsapp':
        message = 'Connect me to WhatsApp';
        response = responses.whatsapp;
        setTimeout(() => {
          window.open('https://wa.me/919119142242?text=Hi%20Help%20Me%20Buddy%20IT%20Team!', '_blank');
        }, 2000);
        break;
      case 'internship':
        message = 'Tell me about internship programs';
        response = responses['internship'];
        break;
    }

    if (message) {
      setMessages(prev => [...prev, { text: message, sender: 'user' }]);
      setIsTyping(true);
      setTimeout(() => {
        setMessages(prev => [...prev, { text: response, sender: 'bot' }]);
        setIsTyping(false);
      }, 1000);
    }
  };

  return (
    <>
      {/* Chatbot Button */}
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50">
        {!isOpen && (
          <button
            onClick={() => setIsOpen(true)}
            data-chat-toggle
            className="bg-primary text-secondary w-14 h-14 sm:w-16 sm:h-16 rounded-full shadow-glow hover:shadow-xl transition-all duration-300 transform hover:scale-110 flex items-center justify-center group"
            aria-label="Open chat support"
          >
            <img src="/chat.webp" alt="Help Me Buddy" className="w-6 h-6 sm:w-8 sm:h-8" />
            <div className="absolute -top-1 -right-1 w-3 h-3 sm:w-4 sm:h-4 bg-green-500 rounded-full animate-pulse"></div>
          </button>
        )}
      </div>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed inset-0 sm:inset-auto sm:bottom-4 sm:right-4 sm:w-96 sm:h-[500px] lg:w-96 lg:h-[600px] bg-secondary rounded-t-2xl sm:rounded-2xl shadow-glow z-50 flex flex-col">
          {/* Header */}
          <div className="bg-primary text-secondary px-4 py-3 sm:p-4 rounded-t-2xl flex items-center justify-between flex-shrink-0">
            <div className="flex items-center space-x-2 sm:space-x-3 min-w-0">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-secondary bg-opacity-20 rounded-full flex items-center justify-center flex-shrink-0">
                <img src="/chat.webp" alt="Help Me Buddy" className="w-6 h-6 sm:w-8 sm:h-8" />
              </div>
              <div className="min-w-0">
                <h3 className="font-heading font-bold text-sm sm:text-base truncate">Help Me Buddy</h3>
                <p className="text-xs sm:text-sm opacity-90 hidden sm:block">Online • Ready to help</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-secondary hover:opacity-70 transition-opacity flex-shrink-0"
            >
              <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-3 py-4 sm:px-4 sm:py-4 space-y-3 sm:space-y-4">
            {messages.map((message, index) => (
              <div key={index} className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] sm:max-w-xs px-3 py-2 sm:px-4 sm:py-2 rounded-2xl text-sm sm:text-sm ${
                  message.sender === 'user'
                    ? 'bg-primary text-secondary break-words'
                    : 'bg-gray-100 text-charcoal break-words'
                }`}>
                  <p className="whitespace-pre-line">{message.text}</p>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-gray-100 text-charcoal px-3 py-2 sm:px-4 sm:py-2 rounded-2xl">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Actions */}
          <div className="px-3 py-2 sm:px-4 sm:pb-3 flex-shrink-0">
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2">
              <button
                onClick={() => handleQuickAction('services')}
                className="text-xs bg-gray-100 text-charcoal px-2 py-1.5 sm:px-3 sm:py-1 rounded-full hover:bg-primary hover:text-secondary transition-colors truncate"
              >
                Services
              </button>
              <button
                onClick={() => handleQuickAction('webdev')}
                className="text-xs bg-gray-100 text-charcoal px-2 py-1.5 sm:px-3 sm:py-1 rounded-full hover:bg-primary hover:text-secondary transition-colors truncate"
              >
                Web Dev
              </button>
              <button
                onClick={() => handleQuickAction('appdev')}
                className="text-xs bg-gray-100 text-charcoal px-2 py-1.5 sm:px-3 sm:py-1 rounded-full hover:bg-primary hover:text-secondary transition-colors truncate"
              >
                App Dev
              </button>
              <button
                onClick={() => handleQuickAction('digitalmarketing')}
                className="text-xs bg-gray-100 text-charcoal px-2 py-1.5 sm:px-3 sm:py-1 rounded-full hover:bg-primary hover:text-secondary transition-colors truncate"
              >
                Marketing
              </button>
              <button
                onClick={() => handleQuickAction('seo')}
                className="text-xs bg-gray-100 text-charcoal px-2 py-1.5 sm:px-3 sm:py-1 rounded-full hover:bg-primary hover:text-secondary transition-colors truncate"
              >
                SEO
              </button>
              <button
                onClick={() => handleQuickAction('internship')}
                className="text-xs bg-gradient-to-r from-purple-500 to-indigo-600 text-white px-2 py-1.5 sm:px-3 sm:py-1 rounded-full hover:from-purple-600 hover:to-indigo-700 transition-all font-semibold truncate"
              >
                🎓 Internship
              </button>
              <button
                onClick={() => handleQuickAction('pricing')}
                className="text-xs bg-gray-100 text-charcoal px-2 py-1.5 sm:px-3 sm:py-1 rounded-full hover:bg-primary hover:text-secondary transition-colors truncate"
              >
                Pricing
              </button>
              <button
                onClick={() => handleQuickAction('consultation')}
                className="text-xs bg-gray-100 text-charcoal px-2 py-1.5 sm:px-3 sm:py-1 rounded-full hover:bg-primary hover:text-secondary transition-colors truncate"
              >
                Support
              </button>
              <button
                onClick={() => handleQuickAction('whatsapp')}
                className="text-xs bg-gray-100 text-charcoal px-2 py-1.5 sm:px-3 sm:py-1 rounded-full hover:bg-primary hover:text-secondary transition-colors truncate"
              >
                WhatsApp
              </button>
            </div>
          </div>

          {/* Input */}
          <div className="px-3 py-3 sm:p-4 border-t border-gray-200 flex-shrink-0 bg-secondary">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type message..."
                className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
              <button
                onClick={handleSend}
                className="bg-primary text-secondary px-3 py-2 sm:px-4 sm:py-2 rounded-xl hover:opacity-90 transition-opacity flex-shrink-0 flex items-center justify-center"
              >
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}