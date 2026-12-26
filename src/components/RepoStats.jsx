"use client";

import { FaCodeFork, FaRegStar } from "react-icons/fa6";
import { fetchRepos, pluralize } from "@/lib/github";
import { useAsync } from "@/lib/useAsync";

/** Live star and fork counts for one repository. Renders nothing if GitHub is unreachable. */
export default function RepoStats({ repo }) {
  const { data } = useAsync(fetchRepos);
  const match = data?.find((item) => item.name === repo);

  return (
    <p className="repo-stats">
      {match && (
        <>
          <span className="repo-stat">
            <FaRegStar aria-hidden="true" />
            {pluralize(match.stargazers_count, "star")}
          </span>
          <span className="repo-stat">
            <FaCodeFork aria-hidden="true" />
            {pluralize(match.forks_count, "fork")}
          </span>
        </>
      )}
    </p>
  );
}
