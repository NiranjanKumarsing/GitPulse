import { useState } from "react";

const LANG_COLORS = {
  JavaScript: "#f7df1e",
  TypeScript: "#3178c6",
  Python: "#3572A5",
  Rust: "#dea584",
  Go: "#00ADD8",
  Java: "#b07219",
  "C++": "#f34b7d",
  C: "#555555",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Shell: "#89e051",
  Vue: "#41b883",
};

function getLangColor(lang) {
  return LANG_COLORS[lang] || "#6e7681";
}

function formatNum(n) {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + "M";
  if (n >= 1_000) return (n / 1_000).toFixed(1) + "k";
  return String(n ?? 0);
}

function timeAgo(iso) {
  const diff = Date.now() - new Date(iso).getTime();
  const days = Math.floor(diff / 86_400_000);
  if (days === 0) return "today";
  if (days === 1) return "yesterday";
  if (days < 30) return `${days}d ago`;
  if (days < 365) return `${Math.floor(days / 30)}mo ago`;
  return `${Math.floor(days / 365)}y ago`;
}

export default function RepoList({ repos }) {
  const [sort, setSort] = useState("updated");
  const [visibleCount, setVisibleCount] = useState(12);

  if (!repos || repos.length === 0) {
    return (
      <div className="glass-card p-10 text-center animate-fade-in">
        <div className="text-4xl mb-3">📭</div>
        <p className="text-slate-400 font-medium">
          No public repositories found.
        </p>
      </div>
    );
  }

  const sorted = [...repos];

  sorted.sort((a, b) => {
    if (sort === "stars") {
      return (b.stargazers_count ?? 0) - (a.stargazers_count ?? 0);
    }

    return new Date(b.updated_at) - new Date(a.updated_at);
  });

  return (
    <div className="animate-slide-up">
      <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <span className="gradient-text">Repositories</span>
          <span className="px-2 py-0.5 text-xs rounded-full bg-dark-700 text-slate-400 font-mono">
            {repos.length}
          </span>
        </h2>
        <div className="flex gap-1 p-1 bg-dark-800 rounded-xl border border-white/[0.06]">
          {["updated", "stars"].map((s) => (
            <button
              key={s}
              id={`sort-${s}-btn`}
              onClick={() => setSort(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all duration-200 ${
                sort === s
                  ? "bg-brand-primary text-white shadow-[0_0_12px_rgba(124,58,237,0.4)]"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              {s === "updated" ? "🕐 Recent" : "⭐ Stars"}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {sorted.slice(0, visibleCount).map((repo, i) => (
          <RepoCard key={repo.id} repo={repo} index={i} />
        ))}
      </div>

      {visibleCount < sorted.length && (
        <button
          id="load-more-repos-btn"
          onClick={() => setVisibleCount((v) => v + 12)}
          className="mt-4 w-full py-2.5 rounded-xl border border-white/[0.08] text-sm text-slate-400
                     hover:text-white hover:border-brand-primary/40 hover:bg-brand-primary/10
                     transition-all duration-200 font-medium"
        >
          Load more ({sorted.length - visibleCount} remaining)
        </button>
      )}
    </div>
  );
}

function RepoCard({ repo, index }) {
  const delay = Math.min(index * 40, 300);
  return (
    <a
      href={repo.html_url}
      target="_blank"
      rel="noopener noreferrer"
      id={`repo-card-${repo.name}`}
      className="glass-card-hover p-4 flex flex-col gap-3 group animate-slide-up cursor-pointer"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <svg
            className="w-4 h-4 text-slate-500 flex-shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"
            />
          </svg>
          <span className="font-semibold text-sm text-brand-secondary group-hover:text-brand-accent truncate transition-colors">
            {repo.name}
          </span>
        </div>
        {repo.fork && (
          <span className="flex-shrink-0 text-[10px] px-1.5 py-0.5 rounded-full bg-dark-700 text-slate-500 border border-white/[0.06]">
            fork
          </span>
        )}
      </div>

      {repo.description ? (
        <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
          {repo.description}
        </p>
      ) : (
        <p className="text-xs text-slate-600 italic">
          No description provided.
        </p>
      )}

      <div className="flex items-center gap-3 mt-auto flex-wrap">
        {repo.language && (
          <span className="lang-tag">
            <span
              className="w-2 h-2 rounded-full flex-shrink-0"
              style={{ backgroundColor: getLangColor(repo.language) }}
            />
            {repo.language}
          </span>
        )}
        <span className="flex items-center gap-1 text-xs text-slate-500">
          <svg
            className="w-3.5 h-3.5 text-amber-400"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
          {formatNum(repo.stargazers_count ?? 0)}
        </span>
        <span className="flex items-center gap-1 text-xs text-slate-500">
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
              d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
            />
          </svg>
          {formatNum(repo.forks_count ?? 0)}
        </span>
        <span className="ml-auto text-[10px] text-slate-600">
          {timeAgo(repo.updated_at)}
        </span>
      </div>
    </a>
  );
}
