import { GITHUB_USERNAME } from "@/data/profile";

const API = `https://api.github.com/users/${GITHUB_USERNAME}`;
const TIMEOUT_MS = 10_000;
const cache = new Map();

// Repositories to leave out of the GitHub section.
const HIDDEN_REPOS = ["Machine_Learning_Projects"];

// One request per URL per page view, shared by every component that needs it.
function fetchJson(url) {
  if (!cache.has(url)) {
    const request = fetch(url, { signal: AbortSignal.timeout(TIMEOUT_MS) }).then((res) => {
      if (!res.ok) throw new Error(`GitHub responded with ${res.status}`);
      return res.json();
    });
    request.catch(() => cache.delete(url));
    cache.set(url, request);
  }
  return cache.get(url);
}

export const fetchProfile = () => fetchJson(API);
export const fetchRepos = () => fetchJson(`${API}/repos?per_page=100`);

const ownRepos = (repos) => repos.filter(({ fork, name }) => !fork && !HIDDEN_REPOS.includes(name));

const byPopularity = (repos) =>
  repos.toSorted(
    (a, b) =>
      b.stargazers_count - a.stargazers_count ||
      b.forks_count - a.forks_count ||
      a.name.localeCompare(b.name),
  );

export const topRepos = (repos, count) =>
  byPopularity(ownRepos(repos).filter((repo) => repo.description)).slice(0, count);

/** Every own repository in `language`; "Other" means the ones the breakdown folds together. */
export function reposIn(repos, language) {
  const named = languageBreakdown(repos).map(({ name }) => name);
  return byPopularity(
    ownRepos(repos).filter((repo) =>
      language === "Other" ? repo.language && !named.includes(repo.language) : repo.language === language,
    ),
  );
}

export const totalStars = (repos) =>
  ownRepos(repos).reduce((sum, { stargazers_count }) => sum + stargazers_count, 0);

/** Counts own repositories by main language, largest first, folding the tail into "Other". */
export function languageBreakdown(repos, maxSlices = 6) {
  const counts = new Map();
  for (const { language } of ownRepos(repos)) {
    if (language) counts.set(language, (counts.get(language) ?? 0) + 1);
  }
  const sorted = [...counts]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
  const head = sorted.slice(0, maxSlices);
  const other = sorted.slice(maxSlices).reduce((sum, item) => sum + item.count, 0);
  return other ? [...head, { name: "Other", count: other }] : head;
}

export const pluralize = (count, noun) => `${count} ${noun}${count === 1 ? "" : "s"}`;
