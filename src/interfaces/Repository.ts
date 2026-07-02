export interface Repository {
  id?: number;
  name: string;
  full_name?: string;
  owner?: {
    login: string;
    avatar_url: string;
  };
  avatarurl?: string;       
  description: string | null;
  language?: string | null;
  private?: boolean;
  html_url?: string;
  stargazers_count?: number;
  forks_count?: number;
  updated_at?: string;
}

export const repositoryList: Repository[] = [];