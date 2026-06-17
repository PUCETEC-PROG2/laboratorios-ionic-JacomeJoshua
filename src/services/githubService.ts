import axios from 'axios';

const GITHUB_TOKEN = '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';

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