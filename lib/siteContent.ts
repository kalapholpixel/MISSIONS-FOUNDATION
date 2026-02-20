// Centralized site content management
// This file contains all website content that can be managed and updated

export interface SiteContent {
  // General site info
  siteName: string;
  siteDescription: string;
  
  // Navigation
  nav: {
    logo: string;
    links: Array<{ label: string; href: string }>;
  };

  // Home page
  home: {
    hero: {
      headline: string;
      subheadline: string;
      ctaButtons: Array<{ label: string; href: string; style: 'primary' | 'secondary' }>;
    };
    about: {
      title: string;
      description: Array<string>;
      ctaLabel: string;
      ctaHref: string;
      icon: string;
    };
    impact: {
      title: string;
      stats: Array<{ end: number; label: string }>;
    };
    services: {
      title: string;
      items: Array<{ title: string; description: string; icon: string }>;
    };
    testimonials: {
      title: string;
      items: Array<{ name: string; title: string; text: string; avatar: string }>;
    };
    cta: {
      heading: string;
      description: string;
      buttonLabel: string;
      buttonHref: string;
    };
  };

  // About page
  about: {
    hero: {
      title: string;
      subtitle: string;
    };
    story: {
      title: string;
      paragraphs: Array<string>;
      icon: string;
    };
    missionVision: {
      mission: {
        title: string;
        description: string;
      };
      vision: {
        title: string;
        description: string;
      };
    };
    values: {
      title: string;
      items: Array<{ title: string; description: string }>;
    };
    team: {
      title: string;
      members: Array<{ name: string; title: string; bio: string; avatar: string }>;
    };
  };

  // Contact page
  contact: {
    hero: {
      title: string;
      subtitle: string;
    };
    info: {
      phone: string;
      phoneForSms: string;
      phoneForWhatsApp: string;
      email: string;
      whatsapp: string;
      sms: string;
      address: string;
      hours: string;
    };
    form: {
      title: string;
      successMessage: string;
      errorMessage: string;
    };
    map: {
      title: string;
      embedUrl: string;
    };
  };

  // Donate page
  donate: {
    hero: {
      title: string;
      subtitle: string;
    };
    whyDonate: {
      title: string;
      items: Array<{ title: string; description: string; icon: string }>;
    };
    form: {
      title: string;
      presetAmounts: Array<{ value: number; label: string }>;
      successMessage: string;
      errorMessage: string;
    };
    faq: {
      title: string;
      items: Array<{ question: string; answer: string }>;
    };
  };

  // Footer
  footer: {
    brand: {
      name: string;
      description: string;
    };
    quickLinks: Array<{ label: string; href: string }>;
    contactInfo: string;
    socialLinks: Array<{ name: string; url: string; icon: string }>;
    copyright: string;
  };
}

// Default content
export const defaultContent: SiteContent = {
  siteName: 'MOUNTAINS FOUNDATION',
  siteDescription: 'Empowering individuals and communities through education, business support, and emergency assistance.',

  nav: {
    logo: 'M',
    links: [
      { label: 'Home', href: '/' },
      { label: 'About Us', href: '/about' },
      { label: 'Our Team', href: '/team' },
      { label: 'Contact', href: '/contact' },
    ],
  },

  home: {
    hero: {
      headline: 'Changing Lives,\nOne Step at a Time',
      subheadline: 'MOUNTAINS FOUNDATION is dedicated to helping the needy and supporting individuals in achieving meaningful goals through education, business support, and emergency assistance.',
      ctaButtons: [
        { label: 'Donate Now', href: '/donate', style: 'primary' },
        { label: 'Contact Us', href: '/contact', style: 'secondary' },
      ],
    },
    about: {
      title: 'About MOUNTAINS FOUNDATION',
      description: [
        'We are a compassionate non-profit organization committed to creating positive social impact. Our mission is to empower individuals and communities by providing essential support in education, business, healthcare, and emergency assistance.',
        'Since our inception, we\'ve helped thousands of individuals overcome challenges and achieve their dreams. We believe that everyone deserves a fair chance to succeed.',
      ],
      ctaLabel: 'Learn Our Story',
      ctaHref: '/about',
      icon: '🏔️',
    },
    impact: {
      title: 'Our Impact',
      stats: [
        { end: 5000, label: 'People Helped' },
        { end: 2500000, label: 'Funds Raised ($)' },
        { end: 450, label: 'Projects Completed' },
      ],
    },
    services: {
      title: 'How We Help',
      items: [
        {
          title: 'Educational Support',
          description: 'Scholarships, tuition assistance, and educational resources for deserving students.',
          icon: '📚',
        },
        {
          title: 'Business Support',
          description: 'Startup funding, business training, and mentorship for entrepreneurs.',
          icon: '💼',
        },
        {
          title: 'Emergency Assistance',
          description: 'Immediate financial aid for families facing unexpected crises.',
          icon: '🆘',
        },
        {
          title: 'Healthcare Support',
          description: 'Medical expense coverage and health awareness programs.',
          icon: '🏥',
        },
      ],
    },
    testimonials: {
      title: 'Stories of Impact',
      items: [
        {
          name: 'Sarah Johnson',
          title: 'Scholarship Recipient',
          text: 'MOUNTAINS FOUNDATION changed my life by sponsoring my education. I\'m now pursuing my dream career!',
          avatar: '👩',
        },
        {
          name: 'Michael Chen',
          title: 'Entrepreneur',
          text: 'With their business support, I launched my startup and now employ 10 people in my community.',
          avatar: '👨',
        },
        {
          name: 'Emma Williams',
          title: 'Community Leader',
          text: 'The foundation\'s impact on our community is undeniable. They truly care about making a difference.',
          avatar: '👩‍🦰',
        },
      ],
    },
    cta: {
      heading: 'Join Us in Making a Difference',
      description: 'Your generosity can transform lives. Every donation, no matter the size, helps us continue our mission to support those in need.',
      buttonLabel: 'Make a Donation',
      buttonHref: '/donate',
    },
  },

  about: {
    hero: {
      title: 'About MOUNTAINS FOUNDATION',
      subtitle: 'Our Story, Mission, Vision, and the Team Behind the Movement',
    },
    story: {
      title: 'Our Story',
      paragraphs: [
        'MOUNTAINS FOUNDATION was founded in 2015 with a simple yet powerful vision: to make a tangible difference in the lives of those facing financial hardship. What started as a small group of passionate individuals has grown into a thriving organization touching thousands of lives.',
        'We\'ve witnessed firsthand the transformative power of education, financial support, and community. Our journey has taught us that when we invest in people, we invest in hope, progress, and sustainable change.',
        'Today, we continue to expand our reach, innovate our programs, and deepen our commitment to empowering individuals and communities worldwide.',
      ],
      icon: '📖',
    },
    missionVision: {
      mission: {
        title: 'Our Mission',
        description: 'To empower individuals and communities by providing comprehensive support in education, business development, healthcare, and emergency assistance. We are committed to breaking cycles of poverty and enabling every person to reach their full potential.',
      },
      vision: {
        title: 'Our Vision',
        description: 'A world where no one is left behind. Where every individual has access to opportunities for personal growth, financial security, and meaningful success. A world transformed through compassion, action, and collective responsibility.',
      },
    },
    values: {
      title: 'Our Core Values',
      items: [
        { title: 'Compassion', description: 'We care deeply about the well-being of those we serve.' },
        { title: 'Integrity', description: 'We operate with transparency and ethical practices.' },
        { title: 'Empowerment', description: 'We believe in enabling people to achieve their potential.' },
        { title: 'Community', description: 'We work collaboratively to create lasting change.' },
      ],
    },
    team: {
      title: 'Meet Our Team',
      members: [
        {
          name: 'John Smith',
          title: 'Founder & Executive Director',
          bio: 'John is a passionate advocate for social change with 15+ years of experience in non-profit management.',
          avatar: '👨‍💼',
        },
        {
          name: 'Maria Garcia',
          title: 'Director of Programs',
          bio: 'Maria leads our educational and business support programs, ensuring maximum impact in communities.',
          avatar: '👩‍💼',
        },
        {
          name: 'David Lee',
          title: 'Finance Manager',
          bio: 'David ensures transparent and ethical management of all donations and financial resources.',
          avatar: '👨‍💻',
        },
        {
          name: 'Jessica Brown',
          title: 'Community Outreach Lead',
          bio: 'Jessica connects us with communities and ensures our programs reach those who need them most.',
          avatar: '👩‍🤝‍👨',
        },
      ],
    },
  },

  contact: {
    hero: {
      title: 'Get In Touch',
      subtitle: 'Have questions or want to partner with us? We\'d love to hear from you.',
    },
    info: {
      phone: '+1 (234) 567-890',
      phoneForWhatsApp: '1234567890',
      phoneForSms: '1234567890',
      email: 'info@mountainsfoundation.org',
      whatsapp: 'Chat with us',
      sms: 'Text us',
      address: '123 Charity Street\nNew York, NY 10001\nUnited States',
      hours: 'Monday - Friday: 9:00 AM - 6:00 PM\nSaturday: 10:00 AM - 4:00 PM\nSunday: Closed',
    },
    form: {
      title: 'Send us a Message',
      successMessage: 'Thank you! We\'ve received your message and will get back to you soon.',
      errorMessage: 'Failed to send message. Please try again.',
    },
    map: {
      title: 'Find Us Here',
      embedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.2219901290355!2d-74.00601!3d40.71282!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a2396cc2f2b%3A0x9c49f1f7dccfb5d8!2s123%20Charity%20Street%2C%20New%20York%2C%20NY!5e0!3m2!1sen!2sus!4v1234567890',
    },
  },

  donate: {
    hero: {
      title: 'Make a Donation',
      subtitle: 'Your generosity helps us transform lives and create lasting impact.',
    },
    whyDonate: {
      title: 'Why Your Donation Matters',
      items: [
        {
          title: 'Education',
          description: 'Your donation provides scholarships and educational resources to deserving students.',
          icon: '📚',
        },
        {
          title: 'Business Growth',
          description: 'Help entrepreneurs launch their dreams and create employment opportunities.',
          icon: '💼',
        },
        {
          title: 'Emergency Help',
          description: 'Provide immediate assistance to families facing unexpected hardships.',
          icon: '🆘',
        },
        {
          title: 'Healthcare',
          description: 'Support medical expenses and health awareness programs in communities.',
          icon: '🏥',
        },
      ],
    },
    form: {
      title: 'Select Donation Amount',
      presetAmounts: [
        { value: 1000, label: '$10' },
        { value: 2500, label: '$25' },
        { value: 5000, label: '$50' },
        { value: 10000, label: '$100' },
      ],
      successMessage: 'Thank you for your donation!',
      errorMessage: 'Failed to process donation. Please try again.',
    },
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        {
          question: 'Is my donation secure?',
          answer: 'Yes! We use Paystack, a trusted payment gateway, to securely process all donations.',
        },
        {
          question: 'Can I get a receipt?',
          answer: 'Absolutely! A receipt will be sent to your email immediately after donation.',
        },
        {
          question: 'Can I donate anonymously?',
          answer: 'We require a name and email for record-keeping, but you can request anonymity in your message.',
        },
        {
          question: 'Is my information kept private?',
          answer: 'Your information is kept confidential and used only for donation receipt and communication purposes.',
        },
      ],
    },
  },

  footer: {
    brand: {
      name: 'MOUNTAINS FOUNDATION',
      description: 'Empowering individuals and communities through education, business support, and emergency assistance.',
    },
    quickLinks: [
      { label: 'Home', href: '/' },
      { label: 'About Us', href: '/about' },
      { label: 'Our Team', href: '/team' },
      { label: 'Contact', href: '/contact' },
    ],
    contactInfo: 'info@mountainsfoundation.org\n+1 (234) 567-890',
    socialLinks: [
      { name: 'Facebook', url: 'https://facebook.com', icon: '👍' },
      { name: 'Twitter', url: 'https://twitter.com', icon: '🐦' },
      { name: 'Instagram', url: 'https://instagram.com', icon: '📷' },
      { name: 'LinkedIn', url: 'https://linkedin.com', icon: '💼' },
    ],
    copyright: '© 2024 MOUNTAINS FOUNDATION. All rights reserved.',
  },
};

// Store content in memory (with persistence to localStorage in browser)
let siteContentCache: SiteContent = defaultContent;

export function getSiteContent(): SiteContent {
  // In a real app, this would fetch from a database or file
  return siteContentCache;
}

export function setSiteContent(content: SiteContent): void {
  siteContentCache = content;
}

export function resetContent(): void {
  siteContentCache = defaultContent;
}
