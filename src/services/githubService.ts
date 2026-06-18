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
  const response = await githubClient.get('/user/repos');
  return response.data;
};

export const getGitHubProfile = async () => {
  const response = await githubClient.get('/user');
  return response.data;
};