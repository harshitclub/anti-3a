export interface GlobalDesk {
  country: string;
  phone: string;
  label: string;
}

export const COMPANY_INFO = {
  name: "3A Learning Solutions India Pvt. Ltd",
  shortName: "3A Learning Solutions",
  tagline: "Enterprise Digital Learning & Custom Content Studio",
  establishedYear: 2014,
  inception: "August 2014",
  certification: "ISO 9001:2015 Certified Company",
  dpiitStatus: "DPIIT Recognized Startup (Govt. of India)",
  email: "info@3alearningsolutions.com",
  phonePrimary: "+1 724 648 0542",
  phonePrimaryLabel: "Global 24/7 Helpline",
  phoneIndia: "+91 7505394360",
  phoneIndiaLabel: "India Corporate Desk",
  metrics: {
    professionalsTrained: "100,000+",
    trainingHours: "50,000+",
    corporateClients: "200+",
    industriesServed: "15+",
    clientSatisfaction: "100%",
  },
  globalDesks: [
    { country: "India", phone: "+91 7505394360", label: "HQ & Development Center" },
    { country: "United States", phone: "+1 724 648 0542", label: "North America Desk" },
    { country: "United Kingdom", phone: "+1 724 648 0542", label: "Europe Desk" },
    { country: "Canada", phone: "+1 724 648 0542", label: "Canada Desk" },
    { country: "UAE", phone: "+91 7505394360", label: "Middle East Desk" },
    { country: "Nigeria", phone: "+91 7505394360", label: "Africa Regional Desk" },
    { country: "Rwanda", phone: "+91 7505394360", label: "East Africa Desk" },
  ] as GlobalDesk[],
  socialLinks: {
    linkedin: "https://www.linkedin.com/company/3a-learning",
    facebook: "https://www.facebook.com/3ALearning/",
  },
};

