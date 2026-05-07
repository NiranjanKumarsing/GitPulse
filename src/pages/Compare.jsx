import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Loader, ErrorMessage } from "../components/UI";
import { getUser, getRepos } from "../services/githubApi";

function UserInput({
  id,
  label,
  value,
  onChange,
  onSubmit,
  disabled,
  placeholder,
}) {
  return (
    <div className="flex-1 min-w-0">
      <label
        htmlFor={id}
        className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5"
      >
        {label}
      </label>
      <form onSubmit={onSubmit} className="flex gap-2">
        <div className="relative flex-1">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path
                fillRule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                clipRule="evenodd"
              />
            </svg>
          </span>
          <input
            id={id}
            type="text"
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            disabled={disabled}
            autoComplete="off"
            spellCheck="false"
            className="input-glass pl-9 disabled:opacity-50"
          />
        </div>
        <button
          type="submit"
          disabled={disabled || !value.trim()}
          className="btn-primary text-xs py-2 px-3 disabled:opacity-40 disabled:cursor-not-allowed flex-shrink-0"
        >
          Load
        </button>
      </form>
    </div>
  );
}

export default function Compare() {
  const location = useLocation();
  const prefill = location.state?.userA || "";

  const [inputA, setInputA] = useState(prefill);
  const [inputB, setInputB] = useState("");

  const [dataA, setDataA] = useState(null);
  const [dataB, setDataB] = useState(null);
  const [reposA, setReposA] = useState(null);
  const [reposB, setReposB] = useState(null);

  const [errorA, setErrorA] = useState(null);
  const [errorB, setErrorB] = useState(null);

  const [comparing, setComparing] = useState(false);

  async function fetchUser(username, setData, setRepos, setError) {
    setError(null);
    setData(null);
    setRepos(null);

    const [userRes, reposRes] = await Promise.all([
      getUser(username),
      getRepos(username),
    ]);

    if (userRes.error) {
      setError(userRes.error);
    } else {
      setData(userRes.data);
    }

    if (reposRes.data) setRepos(reposRes.data);
  }

  function handleSubmitA(e) {
    e.preventDefault();
    if (inputA.trim()) fetchUser(inputA.trim(), setDataA, setReposA, setErrorA);
  }

  function handleSubmitB(e) {
    e.preventDefault();
    if (inputB.trim()) fetchUser(inputB.trim(), setDataB, setReposB, setErrorB);
  }

  async function handleCompare() {
    if (!inputA.trim() || !inputB.trim()) return;
    setComparing(true);
    setDataA(null);
    setDataB(null);
    setReposA(null);
    setReposB(null);
    setErrorA(null);
    setErrorB(null);

    const [resA, resB, reposResA, reposResB] = await Promise.all([
      getUser(inputA.trim()),
      getUser(inputB.trim()),
      getRepos(inputA.trim()),
      getRepos(inputB.trim()),
    ]);

    if (resA.error) setErrorA(resA.error);
    else setDataA(resA.data);

    if (resB.error) setErrorB(resB.error);
    else setDataB(resB.data);

    if (reposResA.data) setReposA(reposResA.data);
    if (reposResB.data) setReposB(reposResB.data);
    setComparing(false);
  }

  const canCompare = inputA.trim() && inputB.trim();
  const showResult = dataA && dataB && !comparing;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      <div className="text-center space-y-2 animate-fade-in">
        <h1 className="text-3xl sm:text-4xl font-extrabold">
          <span className="gradient-text">Developer</span>{" "}
          <span className="text-white">Showdown</span>
        </h1>
        <p className="text-slate-500 text-sm">
          Compare two GitHub developers across 6 key metrics
        </p>
      </div>

      <div className="glass-card p-5 sm:p-6 animate-slide-up">
        <div className="flex flex-col sm:flex-row gap-4 items-end">
          <UserInput
            id="compare-input-a"
            label="Developer A"
            value={inputA}
            onChange={(e) => setInputA(e.target.value)}
            onSubmit={handleSubmitA}
            disabled={comparing}
            placeholder="e.g. torvalds"
          />

          <div className="flex-shrink-0 flex items-center justify-center">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-primary to-brand-secondary flex items-center justify-center text-xs font-black text-white shadow-[0_0_16px_rgba(124,58,237,0.4)]">
              VS
            </div>
          </div>

          <UserInput
            id="compare-input-b"
            label="Developer B"
            value={inputB}
            onChange={(e) => setInputB(e.target.value)}
            onSubmit={handleSubmitB}
            disabled={comparing}
            placeholder="e.g. gaearon"
          />
        </div>

        <button
          id="compare-submit-btn"
          onClick={handleCompare}
          disabled={!canCompare || comparing}
          className="mt-5 w-full btn-primary justify-center py-3 text-sm disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {comparing ? (
            <>
              <div className="w-4 h-4 rounded-full border-2 border-white/20 border-t-white animate-spin" />
              Comparing…
            </>
          ) : (
            <>⚔️ Compare Now</>
          )}
        </button>
      </div>

      {errorA && (
        <div className="animate-fade-in">
          <p className="text-xs text-slate-500 mb-2 font-medium">
            Developer A — Error
          </p>
          <ErrorMessage error={errorA} />
        </div>
      )}
      {errorB && (
        <div className="animate-fade-in">
          <p className="text-xs text-slate-500 mb-2 font-medium">
            Developer B — Error
          </p>
          <ErrorMessage error={errorB} />
        </div>
      )}

      {comparing && <Loader type="compare" />}

      {showResult && (
        <div className="animate-slide-up">
          <CompareCard
            userA={dataA}
            userB={dataB}
            reposA={reposA || []}
            reposB={reposB || []}
          />
        </div>
      )}

      {!showResult && !comparing && (
        <div className="glass-card p-5 text-center animate-fade-in">
          <p className="text-sm text-slate-500 font-medium mb-3">
            🎯 Quick compare suggestions
          </p>
          <div className="flex flex-wrap gap-2 justify-center">
            {[
              ["torvalds", "gaearon"],
              ["sindresorhus", "tj"],
              ["yyx990803", "developit"],
            ].map(([a, b]) => (
              <button
                key={`${a}-${b}`}
                id={`quick-compare-${a}-${b}`}
                onClick={() => {
                  setInputA(a);
                  setInputB(b);
                }}
                className="text-xs px-3 py-1.5 rounded-full border border-white/[0.08] bg-dark-800/50 text-slate-400
                           hover:border-brand-primary/40 hover:text-white transition-all duration-200"
              >
                {a} vs {b}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function formatNum(n) {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + "M";
  if (n >= 1_000) return (n / 1_000).toFixed(1) + "k";
  return String(n ?? 0);
}

function calcWinner(valA, valB) {
  if (valA > valB) return "a";
  if (valB > valA) return "b";
  return "tie";
}

function CompareCard({ userA, userB, reposA, reposB }) {
  const totalStarsA = (reposA || []).reduce(
    (sum, repo) => sum + (repo.stargazers_count || 0),
    0,
  );
  const totalStarsB = (reposB || []).reduce(
    (sum, repo) => sum + (repo.stargazers_count || 0),
    0,
  );
  const totalForksA = (reposA || []).reduce(
    (sum, repo) => sum + (repo.forks_count || 0),
    0,
  );
  const totalForksB = (reposB || []).reduce(
    (sum, repo) => sum + (repo.forks_count || 0),
    0,
  );

  const lastActiveA = reposA?.length
    ? Math.max(...reposA.map((repo) => new Date(repo.updated_at).getTime()))
    : 0;
  const lastActiveB = reposB?.length
    ? Math.max(...reposB.map((repo) => new Date(repo.updated_at).getTime()))
    : 0;

  const metrics = [
    { label: "Followers", a: userA.followers, b: userB.followers },
    { label: "Following", a: userA.following, b: userB.following },
    { label: "Public Repos", a: userA.public_repos, b: userB.public_repos },
    { label: "Total Stars", a: totalStarsA, b: totalStarsB },
    { label: "Total Forks", a: totalForksA, b: totalForksB },
    { label: "Last Active", a: lastActiveA, b: lastActiveB, isDate: true },
  ];

  const scoreA = metrics.filter(
    (item) => calcWinner(item.a, item.b) === "a",
  ).length;
  const scoreB = metrics.filter(
    (item) => calcWinner(item.a, item.b) === "b",
  ).length;
  const overallWinner = scoreA > scoreB ? "a" : scoreB > scoreA ? "b" : "tie";

  return (
    <div className="glass-card p-5 sm:p-6 animate-slide-up">
      {overallWinner !== "tie" ? (
        <div className="mb-5 p-3 rounded-xl bg-gradient-to-r from-brand-primary/20 to-brand-secondary/10 border border-brand-primary/20 text-center text-sm font-semibold text-white">
          🏆{" "}
          <span className="gradient-text">
            {overallWinner === "a" ? userA.login : userB.login}
          </span>{" "}
          wins overall
        </div>
      ) : (
        <div className="mb-5 p-3 rounded-xl bg-dark-700/60 border border-white/[0.06] text-center text-sm text-slate-400">
          🤝 It's a tie!
        </div>
      )}

      <div className="grid grid-cols-3 items-end mb-4">
        <CompareUser user={userA} score={scoreA} />
        <div className="text-center text-xs font-bold text-slate-500 uppercase tracking-widest">
          VS
        </div>
        <CompareUser user={userB} score={scoreB} />
      </div>

      <div className="mt-2">
        {metrics.map((item) => {
          const winner = calcWinner(item.a, item.b);
          const displayA = item.isDate ? formatDate(item.a) : formatNum(item.a);
          const displayB = item.isDate ? formatDate(item.b) : formatNum(item.b);
          return (
            <StatRow
              key={item.label}
              label={item.label}
              a={displayA}
              b={displayB}
              winner={winner}
            />
          );
        })}
      </div>

      <div className="mt-5 flex items-center gap-2 text-xs">
        <span className="text-slate-500 w-16 text-right font-mono">
          {scoreA} wins
        </span>
        <div className="flex-1 h-2 bg-dark-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-brand-primary to-brand-secondary rounded-full transition-all duration-700"
            style={{ width: `${(scoreA / metrics.length) * 100}%` }}
          />
        </div>
        <span className="text-slate-500 w-16 font-mono">{scoreB} wins</span>
      </div>
    </div>
  );
}

function CompareUser({ user, score }) {
  return (
    <Link
      to={`/profile/${user.login}`}
      className="flex flex-col items-center gap-2 group"
    >
      <img
        src={user.avatar_url}
        alt={user.login}
        className="w-14 h-14 rounded-xl ring-2 ring-brand-primary/30 group-hover:ring-brand-primary/60 transition-all shadow-[0_0_16px_rgba(124,58,237,0.2)]"
      />
      <div className="text-center">
        <p className="text-sm font-bold text-white group-hover:text-brand-accent transition-colors truncate max-w-[100px]">
          {user.name || user.login}
        </p>
        <p className="text-[10px] text-slate-500 font-mono">@{user.login}</p>
        <p className="text-[10px] text-brand-secondary font-semibold mt-0.5">
          {score} wins
        </p>
      </div>
    </Link>
  );
}

function StatRow({ label, a, b, winner }) {
  const aWins = winner === "a";
  const bWins = winner === "b";

  return (
    <div className="grid grid-cols-3 items-center gap-2 py-2.5 border-b border-white/[0.04] last:border-0">
      <div
        className={`text-right text-sm font-bold transition-colors ${aWins ? "text-emerald-400" : "text-slate-300"}`}
      >
        {a}
        {aWins && <span className="ml-1 text-xs">👑</span>}
      </div>
      <div className="text-center text-[10px] text-slate-500 font-medium uppercase tracking-wider">
        {label}
      </div>
      <div
        className={`text-left text-sm font-bold transition-colors ${bWins ? "text-emerald-400" : "text-slate-300"}`}
      >
        {bWins && <span className="mr-1 text-xs">👑</span>}
        {b}
      </div>
    </div>
  );
}

function formatDate(ts) {
  if (!ts) return "N/A";
  return new Date(ts).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
