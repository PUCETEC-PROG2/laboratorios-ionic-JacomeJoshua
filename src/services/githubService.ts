import axios from 'axios';


const GITHUB_TOKEN = 'holass';

const githubClient = axios.create({
  baseURL: 'https://api.github.com',
  headers: {
    Authorization: `Bearer ${GITHUB_TOKEN}`,
    Accept: 'application/vnd.github+json',
  },
});

export const getGitHubRepos = async () => {
  const response = await githubClient.get('/user/repos');
  return response.data;
};

export const getGitHubProfile = async () => {
  const response = await githubClient.get('/user');
  return response.data;
};

export const createGitHubRepo = async (repoData: { name: string; description?: string; private?: boolean }) => {
  const response = await githubClient.post('/user/repos', repoData);
  return response.data;
};