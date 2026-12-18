import { useElementSize } from './useElementSize';

interface NotebookProps {
  /** Page width in any unit; only the ratio to height matters for display. */
  pageWidth: number;
  pageHeight: number;
}

/** Share of the available workspace the book may fill. */
const FILL = 0.92;

/**
 * The open notebook: two blank white pages meeting at a centre spine.
 * On narrow portrait screens (phones) it shows a single page, as planned.
 */
export function Notebook({ pageWidth, pageHeight }: NotebookProps) {
  const [stageRef, stage] = useElementSize<HTMLDivElement>();

  const singlePage = stage.width > 0 && stage.width < 700 && stage.height > stage.width;
  const pagesAcross = singlePage ? 1 : 2;
  const spreadRatio = (pageWidth * pagesAcross) / pageHeight;

  // Largest spread with the right proportions that fits in the workspace.
  let width = stage.width * FILL;
  let height = width / spreadRatio;
  if (height > stage.height * FILL) {
    height = stage.height * FILL;
    width = height * spreadRatio;
  }

  return (
    <div ref={stageRef} className="notebook-stage">
      {stage.width > 0 && (
        <div
          className={singlePage ? 'notebook single' : 'notebook'}
          style={{ width, height }}
          role="img"
          aria-label={singlePage ? 'Open notebook, one blank page' : 'Open notebook, two blank pages'}
        >
          {singlePage ? (
            <div className="page page-right" />
          ) : (
            <>
              <div className="page page-left" />
              <div className="spine" />
              <div className="page page-right" />
            </>
          )}
        </div>
      )}
    </div>
  );
}
