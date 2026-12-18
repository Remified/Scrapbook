import { Notebook } from './notebook/Notebook';

/** Page size of the default book, in inches. Chosen per scrapbook from Milestone 1. */
const DEFAULT_PAGE = { width: 12, height: 12 };

export function App() {
  return (
    <div className="workspace">
      <header className="topbar">
        <span className="wordmark">Scrapbook</span>
      </header>

      <main className="stage">
        <Notebook pageWidth={DEFAULT_PAGE.width} pageHeight={DEFAULT_PAGE.height} />
      </main>

      <footer className="build-tag" aria-label="Build version">
        build {__BUILD_ID__}
      </footer>
    </div>
  );
}
