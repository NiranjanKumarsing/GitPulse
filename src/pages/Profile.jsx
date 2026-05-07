import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import ProfileCard from "../components/ProfileCard";
import RepoList from "../components/RepoList";
import { Loader, ErrorMessage } from "../components/UI";
import { getUser, getRepos } from "../services/githubApi";

export default function Profile() {
  const { username } = useParams();
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState(null);
  const [loading, setLoading] = useState(true);
  const [userError, setUserError] = useState(null);
  const [reposError, setReposError] = useState(null);

  useEffect(() => {
    if (!username) return;

    async function loadProfile() {
      setUser(null);
      setRepos(null);
      setUserError(null);
      setReposError(null);
      setLoading(true);

      const [userRes, reposRes] = await Promise.all([
        getUser(username),
        getRepos(username),
      ]);

      if (userRes.error) {
        setUserError(userRes.error);
      } else {
        setUser(userRes.data);
      }

      if (reposRes.error) {
        setReposError(reposRes.error);
      } else {
        setRepos(reposRes.data);
      }
      setLoading(false);
    }

    loadProfile();
  }, [username]);

  const retry = () => {
    navigate(0);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      <nav
        className="flex items-center gap-2 text-xs text-slate-500"
        aria-label="Breadcrumb"
      >
        <Link to="/" className="hover:text-slate-300 transition-colors">
          Home
        </Link>
        <span>/</span>
        <span className="text-slate-300 font-mono">{username}</span>
      </nav>

      {loading ? (
        <Loader type="profile" />
      ) : userError ? (
        <ErrorMessage error={userError} onRetry={retry} />
      ) : user ? (
        <ProfileCard user={user} />
      ) : null}

      {user && !loading && (
        <div className="flex flex-wrap gap-2 animate-fade-in">
          <Link
            to="/compare"
            state={{ userA: username }}
            className="btn-secondary text-xs py-1.5 px-3"
          >
            ⚔️ Compare with someone
          </Link>
          <a
            href={`https://github.com/${username}?tab=followers`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary text-xs py-1.5 px-3"
          >
            👥 View Followers
          </a>
          <a
            href={`https://github.com/${username}?tab=stars`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary text-xs py-1.5 px-3"
          >
            ⭐ Starred Repos
          </a>
        </div>
      )}

      {user && (
        <>
          {reposError ? (
            <ErrorMessage error={reposError} onRetry={retry} />
          ) : (
            <RepoList repos={repos} />
          )}
        </>
      )}
    </div>
  );
}
