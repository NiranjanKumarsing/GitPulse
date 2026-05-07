import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { SearchBar, UserCard } from "../components/UI";
import { getUser } from "../services/githubApi";

const FEATURED_USERS = [
  "torvalds",
  "gaearon",
  "sindresorhus",
  "tj",
  "yyx990803",
];

const STATS = [
  { value: "100M+", label: "GitHub Users" },
  { value: "∞", label: "Repos Tracked" },
  { value: "Real-time", label: "Data Fetching" },
];

export default function Home() {
  const [query, setQuery] = useState("");
  const [preview, setPreview] = useState(null);
  const [previewLoading, setPreviewLoading] = useState(false);
  const [featuredProfiles, setFeaturedProfiles] = useState([]);
  const [featuredLoading, setFeaturedLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    async function loadFeaturedUsers() {
      const results = await Promise.all(
        FEATURED_USERS.map((username) => getUser(username)),
      );

      const users = results.map((result, index) => {
        if (result.data) return result.data;
        return makeSimpleUser(FEATURED_USERS[index]);
      });

      setFeaturedProfiles(users);
      setFeaturedLoading(false);
    }

    loadFeaturedUsers();
  }, []);

  useEffect(() => {
    if (!query || query.length < 2) {
      return;
    }

    const timer = setTimeout(() => {
      setPreview(null);
      setPreviewLoading(true);

      getUser(query).then(({ data, error }) => {
        setPreview(error ? null : data);
        setPreviewLoading(false);
      }).catch(() => {
        setPreviewLoading(false);
      });
    }, 500);

    return () => {
      clearTimeout(timer);
    };
  }, [query]);

  function handleSearch(value) {
    setQuery(value);

    if (!value || value.length < 2) {
      setPreview(null);
      setPreviewLoading(false);
    }
  }

  return (
    <main className="min-h-[calc(100vh-64px)] flex flex-col">
      <section className="flex-1 flex flex-col items-center justify-center px-4 pt-16 pb-24 relative overflow-hidden">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-brand-primary/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-brand-secondary/8 rounded-full blur-3xl pointer-events-none" />
        <div className="mb-6 animate-fade-in">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold border border-brand-primary/30 bg-brand-primary/10 text-brand-accent">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Powered by GitHub REST API
          </span>
        </div>
        <h1 className="text-center text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight tracking-tight animate-slide-up max-w-3xl">
          <span className="text-white">Explore GitHub</span>
          <br />
          <span className="gradient-text">like never before</span>
        </h1>

        <p className="mt-4 text-center text-slate-400 text-base sm:text-lg max-w-xl animate-slide-up delay-100">
          Search any GitHub profile, dive deep into repositories, and compare
          developers side-by-side — all in real-time.
        </p>

        <div className="mt-10 w-full max-w-xl animate-slide-up delay-200">
          <SearchBar autoFocus onSearch={handleSearch} />
        </div>

        {(previewLoading || preview) && (
          <div className="mt-4 w-full max-w-xl animate-fade-in">
            {previewLoading ? (
              <div className="glass-card p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl skeleton" />
                <div className="space-y-2 flex-1">
                  <div className="skeleton h-4 w-32 rounded" />
                  <div className="skeleton h-3 w-48 rounded" />
                </div>
              </div>
            ) : preview ? (
              <button
                onClick={() => navigate(`/profile/${preview.login}`)}
                className="glass-card-hover p-4 w-full flex items-center gap-4 text-left"
              >
                <img
                  src={preview.avatar_url}
                  alt={preview.login}
                  className="w-11 h-11 rounded-xl ring-1 ring-brand-primary/30"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-white text-sm truncate">
                    {preview.name || preview.login}
                  </p>
                  <p className="text-xs text-slate-500 font-mono">
                    @{preview.login}
                  </p>
                  {preview.bio && (
                    <p className="text-xs text-slate-600 truncate mt-0.5">
                      {preview.bio}
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-500 flex-shrink-0">
                  <span>⭐ {preview.public_repos} repos</span>
                  <svg
                    className="w-4 h-4 text-brand-primary"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </button>
            ) : null}
          </div>
        )}

        <div className="mt-14 flex items-center gap-8 sm:gap-12 animate-fade-in delay-300">
          {STATS.map((s, i) => (
            <div key={i} className="text-center">
              <p className="text-xl sm:text-2xl font-extrabold gradient-text">
                {s.value}
              </p>
              <p className="text-xs text-slate-600 font-medium mt-0.5">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 pb-16 max-w-6xl mx-auto w-full">
        <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-widest mb-4 text-center">
          Featured Profiles
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {featuredLoading
            ? FEATURED_USERS.slice(0, 3).map((username) => (
                <div key={username} className="glass-card p-4 flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl skeleton flex-shrink-0" />
                  <div className="space-y-2 flex-1">
                    <div className="skeleton h-4 w-32 rounded" />
                    <div className="skeleton h-3 w-24 rounded" />
                    <div className="skeleton h-3 w-full rounded" />
                  </div>
                </div>
              ))
            : featuredProfiles.map((user) => (
                <UserCard key={user.login} user={user} />
              ))}
        </div>
      </section>

      <section className="px-4 pb-20 max-w-6xl mx-auto w-full grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          {
            icon: "🔍",
            title: "Deep Profile Search",
            desc: "Instantly fetch any public GitHub profile with real-time data.",
          },
          {
            icon: "📊",
            title: "Repository Analytics",
            desc: "Browse, sort, and filter repositories by stars or recent activity.",
          },
          {
            icon: "⚔️",
            title: "Developer Compare",
            desc: "Compare two developers side-by-side across 6 key metrics.",
          },
        ].map((f) => (
          <div
            key={f.title}
            className="glass-card-hover p-5 flex flex-col gap-3"
          >
            <span className="text-3xl">{f.icon}</span>
            <h3 className="text-sm font-bold text-white">{f.title}</h3>
            <p className="text-xs text-slate-500 leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </section>
    </main>
  );
}

function makeSimpleUser(username) {
  return {
    login: username,
    name: username,
    avatar_url: `https://github.com/${username}.png`,
    followers: 0,
    public_repos: 0,
  };
}
