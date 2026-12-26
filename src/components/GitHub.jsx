"use client";

import { useState } from "react";
import { FaCodeFork, FaRegStar } from "react-icons/fa6";
import { GITHUB_USERNAME } from "@/data/profile";
import { fetchProfile, fetchRepos, pluralize, reposIn, topRepos, totalStars } from "@/lib/github";
import { useAsync } from "@/lib/useAsync";
import CountUp from "./CountUp";
import ExternalLink from "./ExternalLink";
import LanguageChart, { colorOf } from "./LanguageChart";
import SectionHeading from "./SectionHeading";

const PROFILE_URL = `https://github.com/${GITHUB_USERNAME}`;
const REPO_COUNT = 4;
const MAX_FILTERED = 8;

function ProfileCard({ profile, repos }) {
  const stats = [
    ["Repositories", profile.public_repos],
    ["Followers", profile.followers],
    ["Following", profile.following],
    ...(repos ? [["Stars earned", totalStars(repos)]] : []),
  ];
  return (
    <ExternalLink className="profile-card" href={PROFILE_URL}>
      <div className="profile-card-header">
        {/* eslint-disable-next-line @next/next/no-img-element -- remote avatar on a static export */}
        <img className="profile-avatar" src={profile.avatar_url} alt="" width="48" height="48" loading="lazy" />
        <div>
          <span className="profile-badge">GitHub</span>
          <p className="profile-url">github.com/{GITHUB_USERNAME}</p>
        </div>
      </div>
      <dl className="profile-stats-grid">
        {stats.map(([label, value]) => (
          <div key={label}>
            <dt className="stat-label">{label}</dt>
            <dd className="stat-value">
              <CountUp value={value} />
            </dd>
          </div>
        ))}
      </dl>
    </ExternalLink>
  );
}

function RepoCard({ repo, index }) {
  return (
    <li style={{ "--tile-index": index * 2 }}>
      <ExternalLink className="repo-card card" href={repo.html_url} data-glow="" data-tilt="">
        <div className="repo-card-top">
          <span className="kicker">
            <span className="language-dot" style={{ background: colorOf(repo.language) }} aria-hidden="true" />
            {repo.language ?? "Repository"}
          </span>
          <span className="repo-stars">
            <FaRegStar aria-hidden="true" />
            <span className="visually-hidden">Stars:</span>
            {repo.stargazers_count}
          </span>
        </div>
        <h3 className="repo-name">{repo.name}</h3>
        <p className="repo-description">{repo.description}</p>
        <p className="repo-stats">
          <span className="repo-stat">
            <FaCodeFork aria-hidden="true" />
            {pluralize(repo.forks_count, "fork")}
          </span>
        </p>
      </ExternalLink>
    </li>
  );
}

/** The most popular repositories, or the ones in the language picked on the donut. */
function RepoExplorer({ repos, language, onReset }) {
  const matching = language ? reposIn(repos, language) : topRepos(repos, REPO_COUNT);
  const shown = matching.slice(0, MAX_FILTERED);
  return (
    <div className="repo-explorer">
      <div className="repo-explorer-head">
        <h3>{language ? `${language} repositories` : "Top repositories"}</h3>
        <p role="status">
          {language ? `Showing ${shown.length} of ${matching.length}` : "Pick a language above to explore more."}
        </p>
        {language && (
          <button type="button" onClick={onReset}>
            Back to top repositories
          </button>
        )}
      </div>
      {/* The key replays the entrance when the filter changes. */}
      <ul className="repo-grid" key={language}>
        {shown.map((repo, index) => (
          <RepoCard key={repo.id} repo={repo} index={index} />
        ))}
      </ul>
    </div>
  );
}

/** Skeleton while loading, a short message on failure, children(data) once ready. */
function Async({ state, height, children }) {
  if (state.status === "loading") return <div className="skeleton" style={{ height }} />;
  if (state.status === "error") return <p className="fetch-error">Could not load data from GitHub.</p>;
  return children(state.data);
}

export default function GitHub() {
  const profile = useAsync(fetchProfile);
  const repos = useAsync(fetchRepos);
  const [language, setLanguage] = useState(null);
  const pick = (name) => setLanguage(name === language ? null : name);

  return (
    <section id="github" className="section section-white" aria-labelledby="github-title">
      <div className="container">
        <SectionHeading id="github-title" eyebrow="Open Source" title="GitHub Profile">
          Live from <ExternalLink href={PROFILE_URL}>github.com/{GITHUB_USERNAME}</ExternalLink>.
        </SectionHeading>

        <div className="profile-stats-row">
          <div className="profile-card-shell card" data-reveal>
            <Async state={profile} height={160}>
              {(data) => <ProfileCard profile={data} repos={repos.data} />}
            </Async>
          </div>
          <figure className="profile-card-shell card" data-reveal style={{ "--reveal-index": 1 }}>
            <figcaption className="kicker">Profile languages</figcaption>
            <Async state={repos} height={160}>
              {(data) => <LanguageChart repos={data} picked={language} onPick={pick} />}
            </Async>
          </figure>
        </div>

        <Async state={repos} height={180}>
          {(data) => <RepoExplorer repos={data} language={language} onReset={() => setLanguage(null)} />}
        </Async>

        <figure className="contribution-graph card" data-reveal tabIndex={0}>
          <figcaption className="kicker">Contribution activity</figcaption>
          {/* eslint-disable-next-line @next/next/no-img-element -- remote SVG generated per request */}
          <img
            src={`https://ghchart.rshah.org/B9A3FB/${GITHUB_USERNAME}`}
            alt={`GitHub contribution graph for ${GITHUB_USERNAME}`}
            loading="lazy"
            width="663"
            height="104"
          />
        </figure>

        <div className="section-cta" data-reveal>
          <ExternalLink className="btn btn-dark ripple" href={`${PROFILE_URL}?tab=repositories`}>
            See all repositories <span className="btn-arrow" aria-hidden="true">→</span>
          </ExternalLink>
        </div>
      </div>
    </section>
  );
}
