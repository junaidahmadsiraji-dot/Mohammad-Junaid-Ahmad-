
import React from 'react';
import { SocialLink, PortfolioData } from './types';

export const JUNAID_DATA: PortfolioData = {
  name: "MOHAMMAD JUNAID AHMAD",
  titles: ["SOFTWARE DEVELOPER", "VIDEO EDITOR", "DIGITAL MARKETER"],
  shortBio: "Student of Bangladesh Qawmi Education Board and International Digital Marketer, Video Editor, App & Website Developer.",
  bio: "Mohammad Junaid Ahmad is a dedicated student of Bangladesh Qawmi Education Board and Alia Madrasah, currently continuing his academic journey while actively building a professional career in the digital world. He has developed strong technical and creative skills including Video Editing, Photo Editing, App Development, Website Development, Digital Marketing, and content creation for online platforms. His long-term vision is to combine traditional education with modern innovation, support communities through technology, and inspire young learners.",
  education: "Bangladesh Qawmi Education Board & Alia Madrasah",
  skills: ["App Development", "Website Development", "Video Editing", "Photo Editing", "Digital Marketing", "Content Creation"]
};

export const SOCIAL_LINKS: SocialLink[] = [
  { name: 'YouTube', url: 'https://www.youtube.com/@Caption_Galary', icon: 'fa-youtube' },
  { name: 'TikTok', url: '#', icon: 'fa-tiktok' },
  { name: 'Facebook', url: 'https://www.facebook.com/share/18V1qsuDqt/', icon: 'fa-facebook-f' },
  { name: 'WhatsApp', url: 'https://whatsapp.com/channel/0029VbBZUMb7YSd58Z5E0J1F', icon: 'fa-whatsapp' },
  { name: 'imo', url: 'https://s.channelcom.tech/10oixT?from=copy_link', icon: 'imo', isCustom: true },
  { name: 'Telegram', url: 'https://t.me/junaid06684', icon: 'fa-telegram' },
];

export const MADRASA_DATA = {
  name: "Darul Ihsan Mahila Madrasa",
  email: "darulihsanmahilamadrasah@gmail.com",
  whatsapp: "+880 1813374719",
  facebookLink: "https://www.facebook.com/share/183exznQ25/",
  bkash: "01775101943",
  nagad: "01813374719",
  address: "Mr. Haji Mohammad Lal Mia Molla Bari, Uttar Kandi, Mathabhanga, Homna, Comilla."
};

export const FOUNDATION_DATA = {
  name: "VP IBRAHIM FOUNDATION",
  office: "Jaydebpur Saddam Bazar, Mathabhanga, Homna, Comilla, Bangladesh.",
  mission: "A humanitarian non-profit organization dedicated to helping the poor and helpless. Founded on February 1, 2025, with a mission to serve the community through social welfare and educational support.",
  founder: {
    name: "VP IBRAHIM",
    status: "Italy Expatriate 🇮🇹",
    whatsapp: "+39 389 887 5685"
  },
  members: [
    { name: "Md Alamgir Hossain", role: "Chairman", address: "Member Bari, Joydebpur, Mathabhanga, Homna, Comilla", phone: "01918026334" },
    { name: "Md Yeasin", role: "Vice Chairman", address: "Member Bari, Joydebpur, Mathabhanga, Homna, Comilla", phone: "01911053663" },
    { name: "Md Kamruzzaman", role: "General Secretary", address: "Kanu Dactor Bari, Joydebpur, Mathabhanga, Homna, Comilla", phone: "01775101943" },
    { name: "Nazmul Hoque", role: "Joint Secretary", address: "Doctor Bari, Majidpur, Titas, Comilla", phone: "01879060952" },
    { name: "Md Eman Hossain", role: "Treasurer", address: "Bhuiyan Bari, Keshabpur, Jagatpur, Batakandi, Titas, Comilla", phone: "01903368213" }
  ]
};
