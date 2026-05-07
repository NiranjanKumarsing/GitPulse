import axios from "axios";

const BASE_URL = "https://api.github.com";

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    Accept: "application/vnd.github.v3+json",
  },
  timeout: 10000,
});

/**
 * Fetch a GitHub user's public profile.
 * @param {string} username
 */
export async function getUser(username) {
  try {
    const { data } = await api.get(`/users/${username}`);
    return { data, error: null };
  } catch (err) {
    return { data: null, error: parseError(err) };
  }
}

/**
 * Fetch all public repos for a user (up to 100).
 * @param {string} username
 */
export async function getRepos(username) {
  try {
    const { data } = await api.get(`/users/${username}/repos`, {
      params: { per_page: 100, sort: "updated" },
    });
    return { data, error: null };
  } catch (err) {
    return { data: null, error: parseError(err) };
  }
}

/**
 * Parse Axios errors into human-readable messages.
 */
function parseError(err) {
  if (err.response) {
    const status = err.response.status;
    if (status === 404) return { status, message: "User not found on GitHub." };
    if (status === 403)
      return {
        status,
        message: "GitHub API rate limit exceeded. Try again in a few minutes.",
      };
    return {
      status,
      message: `GitHub API error: ${err.response.data?.message || "Unknown error"}`,
    };
  }
  if (err.code === "ECONNABORTED")
    return {
      status: 0,
      message: "Request timed out. Check your internet connection.",
    };
  return { status: 0, message: "Network error. Please check your connection." };
}
