export interface Project {
  id: string;
  title: string;
  description: string;
  link?: string;
  tools?: string[];
  isEssential: boolean;
}

export interface Stage {
  id: number;
  title: string;
  duration: string;
  goal: string;
  description: string;
  projects: Project[];
  papers: string[];
  skills: string[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

export type ProgressState = Record<string, boolean>; // ProjectId -> Completed