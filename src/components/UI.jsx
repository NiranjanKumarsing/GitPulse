import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

export function Navbar({ darkMode, toggleDarkMode }) {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/[0.06] bg-dark-950/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-primary to-brand-secondary flex items-center justify-center shadow-[0_0_16px_rgba(124,58,237,0.5)] group-hover:shadow-[0_0_24px_rgba(124,58,237,0.7)] transition-all duration-300">
            <svg
              className="w-4 h-4 text-white"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                fillRule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <span className="text-lg font-bold gradient-text">GitPulse</span>
        </Link>

        <div className="flex items-center gap-1">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${isActive ? "bg-brand-primary/20 text-brand-accent" : "text-slate-400 hover:text-slate-200 hover:bg-white/[0.06]"}`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/compare"
            className={({ isActive }) =>
              `px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${isActive ? "bg-brand-primary/20 text-brand-accent" : "text-slate-400 hover:text-slate-200 hover:bg-white/[0.06]"}`
            }
          >
            Compare
          </NavLink>

          <button
            id="dark-mode-toggle"
            onClick={toggleDarkMode}
            aria-label="Toggle dark mode"
            className="ml-2 w-9 h-9 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-200 hover:bg-white/[0.06] transition-all duration-200"
          >
            {darkMode ? (
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M17.657 17.657l-.707-.707M6.343 6.343l-.707-.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                />
              </svg>
            ) : (
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                />
              </svg>
            )}
          </button>

          <Link
            id="nav-search-btn"
            to="/"
            className="ml-1 btn-primary py-1.5 px-3 text-xs hidden sm:inline-flex"
          >
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z"
              />
            </svg>
            Search
          </Link>
        </div>
      </div>
    </nav>
  );
}

export function SearchBar({
  autoFocus = false,
  placeholder = "Search a GitHub username…",
  onSearch,
}) {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const navigate = useNavigate();

  function handleChange(e) {
    const value = e.target.value;
    setQuery(value);
    if (onSearch) onSearch(value.trim());
  }

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    navigate(`/profile/${trimmed}`);
    setQuery("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-xl mx-auto"
      role="search"
    >
      <div
        className={`relative flex items-center rounded-2xl border transition-all duration-300 ${focused ? "border-brand-primary/60 shadow-[0_0_0_3px_rgba(124,58,237,0.15),0_0_24px_rgba(124,58,237,0.1)]" : "border-white/[0.08]"} bg-dark-800/70 backdrop-blur-md`}
      >
        <div className="pl-4 pr-2 text-slate-500">
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z"
            />
          </svg>
        </div>

        <input
          id="github-search-input"
          type="text"
          value={query}
          onChange={handleChange}
          autoFocus={autoFocus}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder={placeholder}
          aria-label="Search GitHub username"
          className="flex-1 bg-transparent py-3.5 px-2 text-slate-100 placeholder-slate-500 outline-none text-sm"
          autoComplete="off"
          spellCheck="false"
        />

        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              if (onSearch) onSearch("");
            }}
            className="mr-2 p-1 rounded-lg text-slate-500 hover:text-slate-300 hover:bg-white/[0.06] transition-all"
            aria-label="Clear search"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        )}

        <button
          id="search-submit-btn"
          type="submit"
          disabled={!query.trim()}
          className="m-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-brand-primary to-violet-600 text-white text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:from-violet-600 hover:to-brand-primary shadow-[0_0_16px_rgba(124,58,237,0.4)] hover:shadow-[0_0_24px_rgba(124,58,237,0.6)] transition-all duration-300 active:scale-95 whitespace-nowrap"
        >
          Search
        </button>
      </div>
    </form>
  );
}

function formatNumber(value) {
  const number = Number(value ?? 0);
  if (number >= 1_000_000) return `${(number / 1_000_000).toFixed(1)}M`;
  if (number >= 1_000) return `${(number / 1_000).toFixed(1)}k`;
  return String(number);
}

export function UserCard({ user }) {
  if (!user) return null;

  return (
    <Link
      to={`/profile/${user.login}`}
      className="glass-card-hover p-4 text-left flex items-center gap-4 min-w-0"
    >
      <img
        src={user.avatar_url}
        alt={`${user.login}'s avatar`}
        className="w-14 h-14 rounded-xl object-cover ring-1 ring-brand-primary/30 flex-shrink-0"
      />
      <div className="min-w-0 flex-1">
        <p className="font-semibold text-white text-sm truncate">
          {user.name || user.login}
        </p>
        <p className="text-xs text-brand-secondary font-mono truncate">
          @{user.login}
        </p>
        {user.bio && (
          <p className="mt-1 text-xs text-slate-500 line-clamp-2">{user.bio}</p>
        )}
        <div className="mt-2 flex items-center gap-3 text-[11px] text-slate-500">
          <span>{formatNumber(user.followers)} followers</span>
          <span>{formatNumber(user.public_repos)} repos</span>
        </div>
      </div>
    </Link>
  );
}

export function Loader({ type = "profile" }) {
  if (type === "profile") return <ProfileSkeleton />;
  if (type === "repos") return <ReposSkeleton />;
  if (type === "compare") return <CompareSkeleton />;
  return <SpinnerLoader />;
}

function ProfileSkeleton() {
  return (
    <div className="glass-card p-6 sm:p-8 animate-pulse">
      <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start">
        <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl skeleton flex-shrink-0" />
        <div className="flex-1 w-full space-y-3">
          <div className="skeleton h-7 w-48 rounded-lg" />
          <div className="skeleton h-4 w-32 rounded-lg" />
          <div className="skeleton h-4 w-full max-w-xs rounded-lg" />
          <div className="skeleton h-4 w-3/4 max-w-xs rounded-lg" />
          <div className="flex gap-3 mt-2">
            <div className="skeleton h-3 w-20 rounded" />
            <div className="skeleton h-3 w-24 rounded" />
            <div className="skeleton h-3 w-16 rounded" />
          </div>
        </div>
      </div>
      <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="skeleton h-20 rounded-xl" />
        ))}
      </div>
    </div>
  );
}

function ReposSkeleton() {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div className="skeleton h-6 w-32 rounded-lg" />
        <div className="skeleton h-8 w-36 rounded-xl" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="glass-card p-4 animate-pulse space-y-3">
            <div className="skeleton h-4 w-40 rounded" />
            <div className="skeleton h-3 w-full rounded" />
            <div className="skeleton h-3 w-3/4 rounded" />
            <div className="flex gap-3 mt-2">
              <div className="skeleton h-5 w-20 rounded-full" />
              <div className="skeleton h-5 w-12 rounded" />
              <div className="skeleton h-5 w-12 rounded" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CompareSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {[0, 1].map((i) => (
        <div key={i} className="glass-card p-6 animate-pulse space-y-4">
          <div className="flex flex-col items-center gap-3">
            <div className="skeleton w-20 h-20 rounded-2xl" />
            <div className="skeleton h-5 w-32 rounded-lg" />
            <div className="skeleton h-3 w-24 rounded" />
          </div>
          {[0, 1, 2, 3, 4].map((j) => (
            <div key={j} className="skeleton h-12 rounded-xl" />
          ))}
        </div>
      ))}
    </div>
  );
}

function SpinnerLoader() {
  return (
    <div className="flex items-center justify-center py-16">
      <div className="w-12 h-12 rounded-full border-2 border-transparent border-t-brand-primary animate-spin" />
    </div>
  );
}

const ERROR_CONFIGS = {
  404: {
    emoji: "🔍",
    title: "User Not Found",
    color: "text-amber-400",
    glow: "rgba(251,191,36,0.15)",
  },
  403: {
    emoji: "⏱️",
    title: "Rate Limit Exceeded",
    color: "text-rose-400",
    glow: "rgba(251,113,133,0.15)",
  },
  0: {
    emoji: "📡",
    title: "Network Error",
    color: "text-slate-400",
    glow: "rgba(100,116,139,0.1)",
  },
};

export function ErrorMessage({ error, onRetry }) {
  const config = ERROR_CONFIGS[error?.status] || ERROR_CONFIGS[0];

  return (
    <div
      className="glass-card p-10 text-center animate-fade-in"
      style={{ boxShadow: `0 4px 40px ${config.glow}` }}
    >
      <div className="text-5xl mb-4">{config.emoji}</div>
      <h2 className={`text-lg font-bold mb-2 ${config.color}`}>
        {config.title}
      </h2>
      <p className="text-slate-500 text-sm max-w-xs mx-auto leading-relaxed">
        {error?.message || "Something went wrong. Please try again."}
      </p>
      <div className="mt-6 flex items-center justify-center gap-3">
        {onRetry && (
          <button
            id="error-retry-btn"
            onClick={onRetry}
            className="btn-primary text-sm py-2"
          >
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
            Retry
          </button>
        )}
        <Link id="error-home-btn" to="/" className="btn-secondary text-sm py-2">
          ← Go Home
        </Link>
      </div>
    </div>
  );
}
