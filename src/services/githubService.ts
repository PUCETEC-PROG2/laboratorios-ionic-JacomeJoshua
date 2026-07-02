import axios from 'axios';


const GITHUB_TOKEN = '';   

const githubClient = axios.create({
  baseURL: 'https://api.github.com',
  headers: {
    Authorization: `Bearer ${GITHUB_TOKEN}`,
    Accept: 'application/vnd.github+json',
  },
});


export const getGitHubRepos = async () => {
  const response = await githubClient.get(`/user/repos?noCache=${new Date().getTime()}`);
  return response.data;
};

export const getGitHubProfile = async () => {
  const response = await githubClient.get('/user');
  return response.data;
};

export const createGitHubRepo = async (repoData: { 
  name: string; 
  description?: string; 
  private?: boolean 
}) => {
  const response = await githubClient.post('/user/repos', repoData);
  return response.data;
};

export const deleteGitHubRepo = async (owner: string, repoName: string) => {
  const response = await githubClient.delete(`/repos/${owner}/${repoName}`);
  return response.data;
};

export const updateGitHubRepo = async (
  owner: string, 
  repoName: string, 
  repoData: { 
    name?: string; 
    description?: string; 
    private?: boolean;
  }
) => {
  const response = await githubClient.patch(`/repos/${owner}/${repoName}`, repoData);
  return response.data;
};