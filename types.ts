
export interface SocialLink {
  name: string;
  url: string;
  icon: string;
  isCustom?: boolean;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface PortfolioData {
  name: string;
  titles: string[];
  bio: string;
  shortBio: string;
  education: string;
  skills: string[];
}
