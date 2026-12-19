export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  photoUrl: string;
  coverUrl?: string;
  fontFamily?: string;
  themeColor?: string;
  achievements: string[];
  skills: string[];
  linkedin: string;
  instagram: string;
  github: string;
  phone: string;
  email: string;
}
