import { BOOKS } from '../../data';
import Orchid from './Orchid';

// Filler spines so the shelf looks lived-in. [color, height %, width]
const FILLER = {
  a: ['#d7e3f1', 78, 5],
  b: ['#f0dcc4', 88, 6],
  c: ['#c5d3ea', 70, 4.5],
  d: ['#e9cfd8', 82, 5.5],
  e: ['#cfe0d4', 74, 5],
  f: ['#f4e7c8', 92, 6.5],
  g: ['#b9c9e4', 66, 4],
  h: ['#ddd2ec', 84, 5],
};

// What goes on each shelf, left to right.
// 'book:<index>' = one of your books, letters = filler, others = little objects.
const SHELVES = [
  ['a', 'book:0', 'c', 'lean', 'gap', 'plant'],
  ['lego', 'gap', 'd', 'book:1', 'f', 'g', 'b'],
  ['stack', 'gap', 'e', 'book:2', 'h', 'a', 'c'],
  ['b', 'g', 'book:3', 'd', 'gap', 'candle'],
];

function Spine({ book, onOpen }) {
  const label = book.title || 'a book';
  return (
    <button
      type="button"
      className={`spine real ${book.status === 'reading' ? 'is-reading' : ''}`}
      style={{ '--c': book.color, '--h': '90%', '--w': '7.2cqw' }}
      onClick={() => onOpen(book)}
      aria-label={`${label}${book.status === 'reading' ? ', reading now' : ''}`}
    >
      <span className="spine-title">{book.title || '· · ·'}</span>
      {book.status === 'reading' && <span className="bookmark" aria-hidden="true" />}
    </button>
  );
}

function ShelfItem({ kind, onOpen }) {
  if (kind.startsWith('book:')) {
    const book = BOOKS[Number(kind.split(':')[1])];
    return book ? <Spine book={book} onOpen={onOpen} /> : null;
  }
  if (FILLER[kind]) {
    const [c, h, w] = FILLER[kind];
    return <span className="spine" style={{ '--c': c, '--h': `${h}%`, '--w': `${w}cqw` }} />;
  }
  switch (kind) {
    case 'gap':
      return <span className="shelf-gap" />;
    case 'lean':
      return <span className="spine lean" style={{ '--c': '#c7d2fe', '--h': '80%', '--w': '5cqw' }} />;
    case 'stack':
      return (
        <span className="book-stack">
          <span style={{ '--c': '#e8c3a1', width: '88%' }} />
          <span style={{ '--c': '#a9c0e0', width: '100%' }} />
          <span style={{ '--c': '#d9cbe8', width: '92%' }} />
        </span>
      );
    case 'lego':
      return (
        <span className="lego">
          <span className="lego-brick" style={{ '--c': '#f2b8a2' }} />
          <span className="lego-brick" style={{ '--c': '#9fc3ea' }} />
          <span className="lego-brick wide" style={{ '--c': '#f5d98a' }} />
        </span>
      );
    case 'plant':
      return (
        <span className="shelf-plant">
          <Orchid />
        </span>
      );
    case 'candle':
      return (
        <span className="candle">
          <span className="flame" />
        </span>
      );
    default:
      return null;
  }
}

export default function Bookshelf({ onOpen }) {
  return (
    <div className="bookshelf room-item" aria-label="bookshelf">
      <div className="shelf-top" />
      {SHELVES.map((row, i) => (
        <div className="shelf-row" key={i} aria-hidden={false}>
          {row.map((kind, j) => (
            <ShelfItem key={j} kind={kind} onOpen={onOpen} />
          ))}
        </div>
      ))}
      <div className="shelf-feet" />
    </div>
  );
}
