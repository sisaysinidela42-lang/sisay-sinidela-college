export interface Department {
  id: string;
  name: string;
  shortDesc: string;
  longDesc: string;
  iconName: string;
  curriculum: string[];
  careers: string[];
}

export interface CollegeEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  category: 'academic' | 'sports' | 'seminar' | 'arts';
  description: string;
  speaker?: string;
}

export interface Stat {
  label: string;
  value: string;
  suffix?: string;
  iconName: string;
}

export interface CoreValue {
  title: string;
  description: string;
  iconName: string;
}
