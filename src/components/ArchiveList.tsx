"use client";

import { useState, type ReactNode } from "react";

export type ArchiveRow = {
  id: string;
  index: string;
  group: string;
  title: string;
  meta: string;
  date: string;
  /** 펼쳤을 때 보이는 내용 (서버 렌더) */
  body: ReactNode;
  /** 마우스를 올렸을 때 뜨는 커버 (서버 렌더) */
  cover: ReactNode;
};

type Props = {
  rows: ArchiveRow[];
  labels: { expandAll: string; collapseAll: string };
};

export default function ArchiveList({ rows, labels }: Props) {
  const [open, setOpen] = useState<Set<string>>(new Set());
  const [hover, setHover] = useState<string | null>(null);
  const allOpen = open.size === rows.length;

  const toggle = (id: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <div className="archive">
      <div className="archive-tools">
        <button
          type="button"
          onClick={() => setOpen(allOpen ? new Set() : new Set(rows.map((r) => r.id)))}
        >
          {allOpen ? labels.collapseAll : labels.expandAll}
        </button>
      </div>

      <ol className="archive-list" onMouseLeave={() => setHover(null)}>
        {rows.map((row) => {
          const isOpen = open.has(row.id);
          return (
            <li key={row.id} id={row.id} className={`archive-item${isOpen ? " is-open" : ""}`}>
              <button
                type="button"
                className="archive-row"
                aria-expanded={isOpen}
                aria-controls={`${row.id}-body`}
                onClick={() => toggle(row.id)}
                onMouseEnter={() => setHover(row.id)}
                onFocus={() => setHover(row.id)}
              >
                <span className="archive-index">{row.index}</span>
                <span className="archive-title">{row.title}</span>
                <span className="archive-meta">{row.meta}</span>
                <span className="archive-group">{row.group}</span>
                <span className="archive-date">{row.date}</span>
              </button>
              <div id={`${row.id}-body`} className="archive-body" hidden={!isOpen}>
                {row.body}
              </div>
            </li>
          );
        })}
      </ol>

      {/* 호버 커버: 펼쳐진 항목에는 띄우지 않음 */}
      <div className="archive-covers" aria-hidden>
        {rows.map((row) => (
          <div
            key={row.id}
            className={`archive-cover${hover === row.id && !open.has(row.id) ? " is-visible" : ""}`}
          >
            {row.cover}
          </div>
        ))}
      </div>
    </div>
  );
}
