import { Shield, Sparkles, Hammer, Moon, Smile, Activity } from 'lucide-react';
import { TeamMember, ServiceItem, Testimonial, FAQItem } from './types';

export const CONTACT_INFO = {
  phone: "(907) 745-8122",
  phoneRaw: "9077458122",
  email: "palmerdentalcenter@mtaonline.net",
  address: "561 S. Denali Street, Suite B, Palmer, AK 99645",
  bookingUrl: "https://patient.modento.io",
  scratchpayUrl: "https://scratchpay.com",
  straumannUrl: "https://www.straumann.com",
  hours: "Mon–Thu 8:30 AM – 4:30 PM; Fri–Sun Closed"
};

export const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'Meet the Team', path: '/team' },
  { name: 'Services', path: '/services' },
  { name: 'Patients', path: '/patients' },
  { name: 'Financial', path: '/financial' },
  { name: 'Contact', path: '/contact' },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'dr-lindstrom',
    name: "Dr. Lynsey Lindstrom",
    role: "Dentist",
    bio: "Born and raised in Anchorage. Undergraduate: University of Nevada, Reno (2004). DDS: Marquette University (2010). Completed general practice residency at University of Utah Hospital. Moved back to Alaska in 2011 with husband; two boys. Hobbies: downhill skiing, fishing, running, lake time.",
    imageUrl: "https://picsum.photos/seed/lynsey/400/500"
  },
  {
    id: 'dr-solis',
    name: "Dr. Ricardo Solis",
    role: "Dentist",
    bio: "Moved to Palmer from Charlottesville, VA. Undergraduate: University of Virginia (1999). DDS: Virginia Commonwealth University (2003). General Practice Residency at Carolinas Medical Center (2004). Practiced in central Virginia — public health clinics, associate, practice owner. Enjoys outdoors with family, coaching youth baseball, dogs.",
    imageUrl: "https://picsum.photos/seed/ricardo/400/500"
  },
  {
    id: 'tress',
    name: "Tress Whitfield",
    role: "Hygienist",
    bio: "Born & raised in Palmer. Graduate of Palmer High School; undergraduate at UAA; Dental Hygiene Associate from Carrington College. Worked in WA and Aleutians. Hobbies: hiking, running, fishing, hunting, gardening, travel.",
    imageUrl: "https://picsum.photos/seed/tress/400/500"
  },
  {
    id: 'taylor',
    name: "Taylor Branham",
    role: "Hygienist",
    bio: "Born in Salem, OR. Studied at Chemeketa CC; BS in Dental Hygiene at Oregon Institute of Technology. Pediatric dental experience, now in general dentistry. Family: husband Cole, son Dutton. Hobbies: fishing, hunting, hiking with dogs.",
    imageUrl: "https://picsum.photos/seed/taylor/400/500"
  }
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'preventative',
    title: "Preventative Care",
    description: "Maintain a healthy smile for a lifetime with regular cleanings and exams.",
    icon: Shield,
    details: ["Dental cleanings (ultrasonic scaler, hand scaling)", "Exams with Digital Radiographs", "Oral Cancer Screening", "Sealants", "Fluoride Treatments"]
  },
  {
    id: 'cerec',
    title: "Same Day Crowns (CEREC®)",
    description: "No more temporary crowns. Computer-aided technology for single-visit restorations.",
    icon: Sparkles,
    details: ["3D scanning & CAD/CAM design", "On-site milling", "No messy impressions", "Restores with crown/bridge/denture"]
  },
  {
    id: 'restorative',
    title: "Restorative Dentistry",
    description: "Improving oral health and chewing function with modern techniques.",
    icon: Hammer,
    details: ["Composite (tooth-colored) fillings", "Veneers", "Dental Implants (Straumann)", "Crowns & Bridges"]
  },
  {
    id: 'sleep',
    title: "Oral Appliances",
    description: "Solutions for Sleep Apnea, Snoring, and Bruxism (Grinding).",
    icon: Moon,
    details: ["Sleep appliances (ProSomnus)", "Nightguards for bruxism", "NTI devices for migraines"]
  },
  {
    id: 'more',
    title: "More Services",
    description: "Comprehensive care for all your dental needs.",
    icon: Smile,
    details: ["Digital Impressions", "Extractions", "Complete & Partial Dentures", "Nitrous Oxide", "Whitening"]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    quote: "Lynsey and staff are great! She takes the time to do things right and she actually cares about your well being.",
    author: "Patient Testimonial"
  },
  {
    id: '2',
    quote: "I highly recommend Palmer Dental Center. I actually enjoy going to the dentist now... imagine that!",
    author: "Patient Testimonial"
  },
  {
    id: '3',
    quote: "The best dental experience I've had. Professional, clean, and very friendly staff.",
    author: "Patient Testimonial"
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "Do you accept my insurance?",
    answer: "We are a preferred provider for Blue Cross Blue Shield of Alaska and Delta Dental Premier. We file claims as a courtesy but patients are ultimately responsible for payment."
  },
  {
    question: "How do same-day crowns (CEREC) work?",
    answer: "We scan your tooth with a digital camera, design the restoration with CAD, and mill an all-ceramic crown on-site — typically completed in about two hours. No goopy impressions and no temporary crown."
  },
  {
    question: "What if I grind my teeth at night?",
    answer: "We offer nightguards, NTI devices, and other bruxism appliances to protect your teeth and reduce muscle tension. Your dentist will recommend the best option."
  },
  {
    question: "Do you treat sleep apnea?",
    answer: "We offer oral appliance therapy (ProSomnus) for obstructive sleep apnea and snoring for patients who cannot tolerate CPAP. A screening can determine suitability."
  },
  {
    question: "What payment options are available?",
    answer: "Full payment is due at time of service. We accept insurance assignments, and we offer Scratchpay monthly financing for eligible procedures."
  },
  {
    question: "What should I bring to my first visit?",
    answer: "Completed new patient forms (we can email/text), a list of medications, and any recent dental x-rays if available."
  }
];
