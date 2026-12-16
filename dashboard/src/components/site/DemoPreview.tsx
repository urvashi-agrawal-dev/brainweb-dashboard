"use client";

import { useState } from "react";

// Illustrative numbers only. They are never the visitor's statistics.
type Sample = {
  label: string;
  range: string;
  activeMinutes: number;
  posts: number;
  x: { minutes: number; posts: number };
  linkedin: { minutes: number; posts: number };
  types: { text: number; image: number; video: number; article: number };
  sponsored: number;
  bars: number[]; // active minutes per day
  barLabels: string[];
};

const WEEK = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const MONTH_BARS = [42, 61, 55, 38, 70, 84, 47, 52, 66, 73, 40, 35, 58, 91, 62, 49, 57, 80, 68, 44, 39, 71, 88, 64, 50, 59, 77, 69, 46, 72];

const SAMPLES: Sample[] = [
  {
    label: "Today",
    range: "Today",
    activeMinutes: 72,
    posts: 146,
    x: { minutes: 41, posts: 88 },
    linkedin: { minutes: 31, posts: 58 },
    types: { text: 71, image: 38, video: 24, article: 13 },
    sponsored: 17,
    bars: [0, 0, 0, 0, 0, 0, 72],
    barLabels: WEEK,
  },
  {
    label: "7 days",
    range: "Last 7 days",
    activeMinutes: 449,
    posts: 918,
    x: { minutes: 272, posts: 561 },
    linkedin: { minutes: 177, posts: 357 },
    types: { text: 452, image: 241, video: 148, article: 77 },
    sponsored: 115,
    bars: [58, 74, 49, 92, 66, 38, 72],
    barLabels: WEEK,
  },
  {
    label: "30 days",
    range: "Last 30 days",
    activeMinutes: 1866,
    posts: 3842,
    x: { minutes: 1120, posts: 2365 },
    linkedin: { minutes: 746, posts: 1477 },
    types: { text: 1890, image: 1003, video: 641, article: 308 },
    sponsored: 471,
    bars: MONTH_BARS,
    barLabels: [],
  },
];

function formatMinutes(total: number) {
  const h = Math.floor(total / 60);
  const m = total % 60;
  return h ? `${h}h ${String(m).padStart(2, "0")}m` : `${m}m`;
}

const TYPE_LABELS: [keyof Sample["types"], string][] = [
  ["text", "Text"],
  ["image", "Images"],
  ["video", "Videos"],
  ["article", "Articles"],
];

export function DemoPreview() {
  const [index, setIndex] = useState(1);
  const s = SAMPLES[index];
  const maxBar = Math.max(...s.bars, 1);
  const sponsoredShare = Math.round((s.sponsored / s.posts) * 100);
  const xShare = Math.round((s.x.minutes / s.activeMinutes) * 100);

  return (
    <figure className="demo" aria-labelledby="demo-caption">
      <div className="demo-chrome" aria-hidden="true">
        <span className="demo-dots"><i /><i /><i /></span>
        <span className="demo-url">brainweb-dashboard.vercel.app/dashboard</span>
      </div>
      <div className="demo-body">
        <div className="demo-toolbar">
          <div className="demo-tabs" role="group" aria-label="Sample period">
            {SAMPLES.map((sample, i) => (
              <button
                key={sample.label}
                type="button"
                aria-pressed={i === index}
                className={i === index ? "is-active" : ""}
                onClick={() => setIndex(i)}
              >
                {sample.label}
              </button>
            ))}
          </div>
          <span className="demo-badge">Sample data · interactive demo</span>
        </div>

        <div className="demo-metrics" aria-live="polite">
          <div className="demo-metric is-accent">
            <span>Active time</span>
            <strong>{formatMinutes(s.activeMinutes)}</strong>
            <em>{s.range}</em>
          </div>
          <div className="demo-metric">
            <span>Posts viewed</span>
            <strong>{s.posts.toLocaleString("en-US")}</strong>
            <em>{s.range}</em>
          </div>
          <div className="demo-metric">
            <span>Sponsored</span>
            <strong>{sponsoredShare}%</strong>
            <em>{s.sponsored.toLocaleString("en-US")} of {s.posts.toLocaleString("en-US")} posts</em>
          </div>
        </div>

        <div className="demo-grid">
          <div className="demo-panel demo-chart-panel">
            <div className="demo-panel-head">
              <span>Daily active time</span>
              <em>{s.range}</em>
            </div>
            <div className={`demo-chart${s.bars.length > 10 ? " is-dense" : ""}`} aria-hidden="true">
              {s.bars.map((value, i) => (
                <div className="demo-bar-col" key={i}>
                  <div className="demo-bar-track">
                    <span
                      className={i === s.bars.length - 1 ? "demo-bar is-today" : "demo-bar"}
                      style={{ height: `${value ? Math.max(6, (value / maxBar) * 100) : 3}%` }}
                    />
                  </div>
                  {s.barLabels[i] && <small>{s.barLabels[i]}</small>}
                </div>
              ))}
            </div>
          </div>

          <div className="demo-panel">
            <div className="demo-panel-head">
              <span>Content breakdown</span>
            </div>
            <ul className="demo-types">
              {TYPE_LABELS.map(([key, label]) => (
                <li key={key}>
                  <div><span>{label}</span><b>{s.types[key].toLocaleString("en-US")}</b></div>
                  <i><span style={{ width: `${(s.types[key] / s.posts) * 100}%` }} /></i>
                </li>
              ))}
            </ul>
          </div>

          <div className="demo-panel demo-platforms">
            <div className="demo-panel-head">
              <span>Platforms</span>
            </div>
            <div className="demo-platform">
              <div><b>X</b><span>{formatMinutes(s.x.minutes)} · {s.x.posts.toLocaleString("en-US")} posts</span></div>
              <i><span style={{ width: `${xShare}%` }} /></i>
            </div>
            <div className="demo-platform">
              <div><b>LinkedIn</b><span>{formatMinutes(s.linkedin.minutes)} · {s.linkedin.posts.toLocaleString("en-US")} posts</span></div>
              <i><span className="is-linkedin" style={{ width: `${100 - xShare}%` }} /></i>
            </div>
          </div>
        </div>
      </div>
      <figcaption id="demo-caption" className="sr-only">
        Interactive preview of the BrainWeb dashboard using made-up sample data. Switch between Today, 7 days and 30 days.
      </figcaption>
    </figure>
  );
}
