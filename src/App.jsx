import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import Bookshelf from './components/room/Bookshelf';
import Window from './components/room/Window';
import Corner from './components/room/Corner';
import TrailMap from './components/room/TrailMap';
import Panel, { Blank } from './components/room/Panel';
import Orchid from './components/room/Orchid';
import JournalBook from './components/room/JournalBook';
import { CHAPTERS } from './data';

const now = new Date();
const startSeason = now.getMonth() >= 2 && now.getMonth() <= 7 ? 'spring' : 'fall';
const startNight = now.getHours() >= 19 || now.getHours() < 6;

function BookPanel({ book }) {
  return (
    <>
      <p className="panel-kicker">{book.status === 'reading' ? 'reading right now' : 'read it'}</p>
      <h2>{book.title || <Blank>a book title</Blank>}</h2>
      <p className="panel-sub">{book.author || <Blank>author</Blank>}</p>
      <p className="panel-body">{book.note || <Blank>a thought or two about it</Blank>}</p>
    </>
  );
}

function HikePanel({ hike }) {
  return (
    <>
      <p className="panel-kicker">{hike.next ? 'want to go' : hike.when || 'a hike'}</p>
      <h2>{hike.name || <Blank>{hike.next ? 'somewhere next' : 'where you went'}</Blank>}</h2>
      <p className="panel-body">{hike.note || <Blank>how it was</Blank>}</p>
    </>
  );
}

function Dock({ active, onPick }) {
  return (
    <nav className="dock" aria-label="open my journal to">
      <span className="dock-label scribble">journal:</span>
      {CHAPTERS.map((c) => (
        <button
          key={c.id}
          type="button"
          className={active === c.id ? 'active' : ''}
          onClick={() => onPick(c.id)}
        >
          <span className="dock-dot" style={{ background: c.color }} />
          {c.label}
        </button>
      ))}
    </nav>
  );
}

const chapterFromHash = () => {
  const id = window.location.hash.slice(1);
  return CHAPTERS.some((c) => c.id === id) ? id : null;
};

export default function App() {
  const pageRef = useRef(null);
  const [season, setSeason] = useState(startSeason);
  const [night, setNight] = useState(startNight);
  const [open, setOpen] = useState(null); // { type: 'book' | 'hike', item }
  // the journal: null = closed, otherwise the chapter to open at ('' = contents page)
  const [journalAt, setJournalAt] = useState(() => {
    const id = chapterFromHash();
    return id ? { id, t: 0 } : null;
  });
  const [chapter, setChapter] = useState(null);

  const close = useCallback(() => setOpen(null), []);
  const closeJournal = useCallback(() => {
    setJournalAt(null);
    setChapter(null);
  }, []);
  const openJournal = useCallback((id = '') => {
    setOpen(null);
    setJournalAt({ id, t: Date.now() });
  }, []);

  // links like yoursite.com/#projects open the journal right at that chapter
  useEffect(() => {
    const onHash = () => {
      const id = chapterFromHash();
      if (id) openJournal(id);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [openJournal]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    let rafId;
    const raf = (t) => {
      lenis.raf(t);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const ctx = gsap.context(() => {
      gsap.from('.room-item', {
        opacity: 0,
        y: 26,
        duration: 0.9,
        stagger: 0.09,
        ease: 'power3.out',
      });
      gsap.from('.flag', {
        y: -30,
        rotate: 0,
        duration: 0.7,
        stagger: 0.06,
        delay: 0.4,
        ease: 'back.out(2)',
      });
      gsap.from('.room-label', {
        opacity: 0,
        scale: 0.8,
        duration: 0.6,
        stagger: 0.12,
        delay: 1,
        ease: 'back.out(2)',
      });
    }, pageRef);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      ctx.revert();
    };
  }, []);

  let panel = null;
  if (open?.type === 'book') {
    panel = (
      <Panel onClose={close} accent={open.item.color} label="book">
        <BookPanel book={open.item} />
      </Panel>
    );
  } else if (open?.type === 'hike') {
    panel = (
      <Panel onClose={close} accent="#c0846b" label="hike">
        <HikePanel hike={open.item} />
      </Panel>
    );
  }

  return (
    <main ref={pageRef} className={night ? 'is-night' : ''}>
      <section className="room-page">
        <div className="room">
          <div className="wall" aria-hidden="true" />
          <div className="floor" aria-hidden="true" />

          <div className="bunting" aria-label="wendy">
            <svg className="bunting-string" viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 2 Q50 22 100 2" stroke="#b9a38a" strokeWidth="0.6" fill="none" />
            </svg>
            {'wendy'.split('').map((ch, i) => (
              <span key={i} className={`flag f${i}`} aria-hidden="true">
                {ch}
              </span>
            ))}
          </div>

          <p className="hint scribble">click around ✿</p>
          <p className="room-label scribble label-books" aria-hidden="true">books i love ↓</p>
          <p className="room-label scribble label-journal" aria-hidden="true">my journal ↓</p>
          <p className="room-label scribble label-map" aria-hidden="true">↑ my hikes</p>

          <Bookshelf onOpen={(item) => setOpen({ type: 'book', item })} />
          <Window
            season={season}
            night={night}
            onToggleSeason={() => setSeason((s) => (s === 'fall' ? 'spring' : 'fall'))}
          />
          <Corner
            night={night}
            onToggleLamp={() => setNight((n) => !n)}
            onOpenJournal={() => openJournal('')}
          />
          <TrailMap onOpen={(item) => setOpen({ type: 'hike', item })} />

          <div className="floor-plant room-item" aria-hidden="true">
            <Orchid petal="#f7f0fb" lip="#c58bd0" pot="#f2d6c9" />
          </div>

          <button type="button" className="contact-note room-item" onClick={() => openJournal('experience')}>
            <span className="tape small" aria-hidden="true" />
            <span className="scribble">my cs stuff</span>
            <span className="note-sub">experience, projects, skills: it's all in my journal</span>
            <span className="note-arrow" aria-hidden="true">→</span>
          </button>

          <div className="dim" aria-hidden="true" />
        </div>
      </section>

      <Dock active={journalAt !== null ? chapter : null} onPick={openJournal} />

      {panel}
      {journalAt !== null && (
        <JournalBook
          startAt={journalAt.id}
          jumpKey={journalAt.t}
          onClose={closeJournal}
          onChapterChange={setChapter}
        />
      )}
    </main>
  );
}
