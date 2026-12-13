import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { Blank } from './Panel';
import Orchid from './Orchid';
import TiltSpotlightCard from '../TiltSpotlightCard';
import {
  CHAPTERS,
  JOURNAL,
  SCHOOL,
  WORK,
  EVENTS,
  PROJECTS,
  SKILLS,
  CONTACT,
} from '../../data';

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const wideQuery = '(min-width: 821px)';
const chapterOf = (id) => CHAPTERS.find((c) => c.id === id);
const STICKER_COLORS = ['#dbe8f7', '#f8e1d6', '#e1eedb', '#ece1f4', '#fbefc9'];

/* ---------------- the pages ---------------- */

function Contents({ goToChapter, firstPage }) {
  return (
    <div className="pg pg-contents">
      <p className="pg-kicker">this journal belongs to</p>
      <h2 className="pg-title big">wendy ✿</h2>
      <ol className="toc">
        {CHAPTERS.map((c) => (
          <li key={c.id}>
            <button type="button" onClick={() => goToChapter(c.id)}>
              <span className="toc-dot" style={{ background: c.color }} />
              <span className="toc-name">{c.label}</span>
              <span className="toc-dots" />
              <span className="toc-num">{firstPage[c.id] + 1}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

function ListLines({ items }) {
  return (
    <ul className="lines">
      {items.map((e, i) => (
        <li key={i}>
          {e.date && <span className="line-date">{e.date}</span>}
          <span className="line-text">{e.text || <Blank />}</span>
        </li>
      ))}
    </ul>
  );
}

function WinsPage() {
  return (
    <div className="pg">
      <h2 className="pg-title">little wins</h2>
      <ListLines items={JOURNAL.wins} />
      <h3 className="pg-sub">things i just learned</h3>
      <ListLines items={JOURNAL.learned} />
    </div>
  );
}

function Entries({ items }) {
  return (
    <ul className="entries">
      {items.map((e) => (
        <li key={e.title + e.where} className="entry">
          <p className="entry-title">{e.title}</p>
          <p className="entry-where">
            {e.where}
            {e.when && <span className="entry-when"> · {e.when}</span>}
          </p>
          {e.note && <p className="entry-note">{e.note}</p>}
        </li>
      ))}
    </ul>
  );
}

function SchoolPage() {
  return (
    <div className="pg">
      <h2 className="pg-title">school</h2>
      <Entries items={SCHOOL} />
      {EVENTS.length > 0 && (
        <>
          <h3 className="pg-sub">ctfs & events</h3>
          <Entries items={EVENTS} />
        </>
      )}
    </div>
  );
}

function WorkPage() {
  return (
    <div className="pg">
      <h2 className="pg-title">work</h2>
      <Entries items={WORK} />
    </div>
  );
}

function ProjectPage({ p, n }) {
  return (
    <div className="pg">
      <p className="pg-kicker">
        project {n} of {PROJECTS.length}
      </p>
      <h2 className="pg-title" style={{ '--hl': p.color }}>
        <span className="highlight">{p.title}</span>
      </h2>
      {p.image && (
        <TiltSpotlightCard className="pg-photo">
          <img src={p.image} alt={`screenshot of ${p.title}`} />
        </TiltSpotlightCard>
      )}
      <p className="pg-text">{p.blurb}</p>
      {p.details?.length > 0 && (
        <ul className="pg-bullets">
          {p.details.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      )}
      {p.tech.length > 0 && (
        <>
          <h3 className="pg-sub small">built with</h3>
          <ul className="tech">
            {p.tech.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </>
      )}
      {(p.code || p.live) && (
        <div className="pg-links">
          {p.code && (
            <a href={p.code} target="_blank" rel="noreferrer">
              see the code ↗
            </a>
          )}
          {p.live && (
            <a href={p.live} target="_blank" rel="noreferrer">
              try it ↗
            </a>
          )}
        </div>
      )}
    </div>
  );
}

function SkillsPage() {
  return (
    <div className="pg">
      <h2 className="pg-title">skills</h2>
      {SKILLS.map((group, gi) => (
        <div key={group.label} className="skill-group">
          <h3 className="pg-sub small">{group.label}</h3>
          <ul className="stickers">
            {group.items.map((s, i) => (
              <li
                key={s}
                style={{
                  background: STICKER_COLORS[(gi + i) % STICKER_COLORS.length],
                  rotate: `${((i * 7 + gi * 3) % 7) - 3}deg`,
                }}
              >
                {s}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function SayHiPage() {
  return (
    <div className="pg pg-hi">
      <h2 className="pg-title big">say hi ♡</h2>
      <div className="hi-links">
        <a href={`mailto:${CONTACT.email}`}>email</a>
        <a href={CONTACT.linkedin} target="_blank" rel="noreferrer">linkedin ↗</a>
        <a href={CONTACT.github} target="_blank" rel="noreferrer">github ↗</a>
        {CONTACT.resume && (
          <a href={CONTACT.resume} target="_blank" rel="noreferrer">resume ↗</a>
        )}
      </div>
    </div>
  );
}

function EndPage() {
  return (
    <div className="pg pg-end">
      <Orchid className="end-orchid" />
      <p className="pg-title">the end (for now)</p>
    </div>
  );
}

function buildPages() {
  const pages = [
    { chapter: null, key: 'contents' },
    { chapter: 'wins', key: 'wins', el: <WinsPage /> },
    { chapter: 'experience', key: 'school', el: <SchoolPage /> },
    { chapter: 'experience', key: 'work', el: <WorkPage /> },
    ...PROJECTS.map((p, i) => ({
      chapter: 'projects',
      key: `project-${i}`,
      el: <ProjectPage p={p} n={i + 1} />,
    })),
    { chapter: 'skills', key: 'skills', el: <SkillsPage /> },
    { chapter: 'say-hi', key: 'hi', el: <SayHiPage /> },
  ];
  if (pages.length % 2) pages.push({ chapter: 'say-hi', key: 'end', el: <EndPage /> });
  return pages;
}

/* ---------------- the book ---------------- */

export default function JournalBook({ startAt, jumpKey, onClose, onChapterChange }) {
  const pages = useMemo(buildPages, []);
  const firstPage = useMemo(() => {
    const map = {};
    pages.forEach((p, i) => {
      if (p.chapter && map[p.chapter] === undefined) map[p.chapter] = i;
    });
    return map;
  }, [pages]);

  const [wide, setWide] = useState(() => window.matchMedia(wideQuery).matches);
  const step = wide ? 2 : 1;
  const snap = useCallback((i) => (wide ? i - (i % 2) : i), [wide]);

  const [page, setPage] = useState(() => {
    const i = startAt ? firstPage[startAt] ?? 0 : 0;
    return window.matchMedia(wideQuery).matches ? i - (i % 2) : i;
  });

  const bookRef = useRef(null);
  const leftRef = useRef(null);
  const rightRef = useRef(null);
  const busy = useRef(false);
  const dir = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia(wideQuery);
    const onChange = () => {
      setWide(mq.matches);
      setPage((p) => (mq.matches ? p - (p % 2) : p));
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // tell the room which chapter is open (for the bottom menu)
  useEffect(() => {
    const visible = wide ? [pages[page], pages[page + 1]] : [pages[page]];
    const ch = visible.find((p) => p?.chapter)?.chapter ?? null;
    onChapterChange?.(ch);
  }, [page, wide, pages, onChapterChange]);

  const flipTo = useCallback(
    (target) => {
      target = Math.max(0, Math.min(snap(target), snap(pages.length - 1)));
      if (target === page || busy.current) return;
      const forward = target > page;
      if (reduceMotion()) {
        setPage(target);
        return;
      }
      busy.current = true;
      dir.current = forward ? 'next' : 'prev';
      const out = wide ? (forward ? rightRef.current : leftRef.current) : leftRef.current;
      const origin = wide ? (forward ? 'left center' : 'right center') : 'left center';
      gsap.to(out, {
        rotateY: forward ? -90 : 90,
        transformOrigin: origin,
        duration: 0.26,
        ease: 'power2.in',
        onComplete: () => setPage(target),
      });
    },
    [page, pages.length, snap, wide]
  );

  // second half of the flip: the new page swings in
  useLayoutEffect(() => {
    if (!dir.current) return;
    const forward = dir.current === 'next';
    dir.current = null;
    gsap.set([leftRef.current, rightRef.current].filter(Boolean), { clearProps: 'transform' });
    const inc = wide ? (forward ? leftRef.current : rightRef.current) : leftRef.current;
    const origin = wide ? (forward ? 'right center' : 'left center') : 'left center';
    gsap.fromTo(
      inc,
      { rotateY: forward ? 90 : -90, transformOrigin: origin },
      {
        rotateY: 0,
        duration: 0.3,
        ease: 'power2.out',
        onComplete: () => {
          busy.current = false;
        },
      }
    );
  }, [page, wide]);

  const goToChapter = useCallback((id) => flipTo(firstPage[id] ?? 0), [flipTo, firstPage]);

  // open animation, focus, keyboard
  useEffect(() => {
    const prevFocus = document.activeElement;
    bookRef.current?.focus();
    if (!reduceMotion()) {
      gsap.fromTo(
        bookRef.current,
        { y: 40, scale: 0.92, rotate: -3, opacity: 0 },
        { y: 0, scale: 1, rotate: 0, opacity: 1, duration: 0.5, ease: 'back.out(1.5)' }
      );
    }
    return () => prevFocus?.focus?.();
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') flipTo(page + step);
      if (e.key === 'ArrowLeft') flipTo(page - step);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [flipTo, onClose, page, step]);

  // jump when the bottom menu picks a chapter while the book is open
  useEffect(() => {
    flipTo(firstPage[startAt] ?? 0);
    // only when a new jump is requested
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [jumpKey]);

  const renderPage = (i, ref, side) => {
    const p = pages[i];
    if (!p) return <div className={`book-page ${side} empty`} ref={ref} />;
    const ch = p.chapter && chapterOf(p.chapter);
    return (
      <div className={`book-page ${side}`} ref={ref} key={`${side}-${p.key}`}>
        <div className="page-scroll">
          {p.key === 'contents' ? <Contents goToChapter={goToChapter} firstPage={firstPage} /> : p.el}
        </div>
        <div className="page-foot">
          <span>{ch ? ch.label : ''}</span>
          <span>{i + 1}</span>
        </div>
        {side === 'right' || !wide ? (
          <button
            type="button"
            className="corner-btn next"
            onClick={() => flipTo(page + step)}
            disabled={page + step >= pages.length}
            aria-label="next page"
          >
            →
          </button>
        ) : null}
        {side === 'left' && page > 0 ? (
          <button type="button" className="corner-btn prev" onClick={() => flipTo(page - step)} aria-label="previous page">
            ←
          </button>
        ) : null}
      </div>
    );
  };

  const visibleChapters = (wide ? [page, page + 1] : [page]).map((i) => pages[i]?.chapter);

  return (
    <div className="panel-backdrop book-backdrop" onClick={onClose}>
      <div
        className="book"
        ref={bookRef}
        role="dialog"
        aria-modal="true"
        aria-label="wendy's journal"
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="book-close" onClick={onClose} aria-label="close journal">
          ×
        </button>

        <div className="book-tabs" role="tablist" aria-label="chapters">
          {CHAPTERS.map((c) => (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={visibleChapters.includes(c.id)}
              className={visibleChapters.includes(c.id) ? 'active' : ''}
              style={{ background: c.color }}
              onClick={() => goToChapter(c.id)}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="book-spread">
          {renderPage(page, leftRef, 'left')}
          {wide && renderPage(page + 1, rightRef, 'right')}
        </div>
      </div>
    </div>
  );
}
