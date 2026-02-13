export interface Message {
  role: 'user' | 'model';
  text: string;
}

export interface ServiceItem {
  id: number;
  title: string;
  description: string;
  image: string;
  date: string;
}

export interface Partner {
  name: string;
  logo: string;
}