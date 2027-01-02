import type { ResumeSectionId } from "@/types/resume";

const A4_HEIGHT_PX = (297 / 25.4) * 96;

type TextFragment = { start: number; end: number };
type PageSections = Record<string, Map<number, TextFragment | null>>;

interface TextLine extends TextFragment {
  top: number;
  bottom: number;
}

interface SectionFlow {
  id: ResumeSectionId;
  section: HTMLElement;
  entries: HTMLElement[];
  entryIndexes: number[];
  entryHeights: number[];
  entryTextLines: (TextLine[] | undefined)[];
  entryGaps: number[];
  startSpacing: number;
  endSpacing: number;
  sectionHeight: number;
  sectionGap: number;
}

function getPixelValue(value: string) {
  const parsed = Number.parseFloat(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

function getTextLines(element: HTMLElement): TextLine[] {
  const textNodes: Text[] = [];
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  let node = walker.nextNode();

  while (node) {
    textNodes.push(node as Text);
    node = walker.nextNode();
  }

  const range = document.createRange();
  const lines = new Map<number, TextLine>();
  let textOffset = 0;

  for (const textNode of textNodes) {
    const text = textNode.data;
    let localOffset = 0;

    for (const character of text) {
      const nextOffset = localOffset + character.length;
      range.setStart(textNode, localOffset);
      range.setEnd(textNode, nextOffset);
      const rect = range.getBoundingClientRect();

      if (rect.height > 0) {
        const top = Math.round(rect.top * 2) / 2;
        const line = lines.get(top);

        if (line) {
          line.start = Math.min(line.start, textOffset + localOffset);
          line.end = Math.max(line.end, textOffset + nextOffset);
          line.bottom = Math.max(line.bottom, rect.bottom);
        } else {
          lines.set(top, {
            start: textOffset + localOffset,
            end: textOffset + nextOffset,
            top: rect.top,
            bottom: rect.bottom,
          });
        }
      }

      localOffset = nextOffset;
    }

    textOffset += text.length;
  }

  const orderedLines = [...lines.values()].sort((first, second) =>
    first.top - second.top,
  );

  if (orderedLines.length === 0) return [];

  orderedLines[0].start = 0;
  orderedLines.forEach((line, index) => {
    line.end = orderedLines[index + 1]?.start ?? textOffset;
  });

  return orderedLines;
}

function getSectionFlows(sourcePage: HTMLElement, contentHeight: number) {
  const columns = new Map<Element | null, SectionFlow[]>();

  for (const section of sourcePage.querySelectorAll<HTMLElement>(
    "[data-resume-section-id]",
  )) {
    const id = section.dataset.resumeSectionId as ResumeSectionId;
    const standalone = section.hasAttribute("data-resume-entry-index");
    const entries = standalone
      ? [section]
      : Array.from(
          section.querySelectorAll<HTMLElement>("[data-resume-entry-index]"),
        );
    const entryIndexes = entries.map((entry) =>
      Number(entry.dataset.resumeEntryIndex),
    );

    if (entries.length === 0 || entryIndexes.some(Number.isNaN)) continue;

    const sectionRect = section.getBoundingClientRect();
    const entryRects = entries.map((entry) => entry.getBoundingClientRect());
    const startSpacing = standalone
      ? 0
      : Math.max(0, entryRects[0].top - sectionRect.top);
    const entryHeights = entryRects.map((rect) => rect.height);
    const parent = section.parentElement;
    const sectionGap = parent
      ? getPixelValue(getComputedStyle(parent).rowGap)
      : 0;
    const column = section.closest("main, aside");
    const flow: SectionFlow = {
      id,
      section,
      entries,
      entryIndexes,
      entryHeights,
      entryTextLines: entries.map((entry, index) => {
        if (entryHeights[index] + startSpacing <= contentHeight) {
          return undefined;
        }

        const description = entry.matches(
          "[data-resume-entry-description]",
        )
          ? entry
          : entry.querySelector<HTMLElement>(
              "[data-resume-entry-description]",
            );

        return description ? getTextLines(description) : undefined;
      }),
      entryGaps: entryRects.slice(1).map((rect, index) => {
        return Math.max(0, rect.top - entryRects[index].bottom);
      }),
      startSpacing,
      endSpacing: standalone
        ? 0
        : Math.max(0, sectionRect.bottom - entryRects.at(-1)!.bottom),
      sectionHeight: sectionRect.height,
      sectionGap,
    };
    const columnFlows = columns.get(column) ?? [];
    columnFlows.push(flow);
    columns.set(column, columnFlows);
  }

  return columns;
}

function addEntriesToPage(
  pages: PageSections[],
  pageIndex: number,
  sectionId: ResumeSectionId,
  entryIndexes: number[],
  fragments?: Map<number, TextFragment>,
) {
  const page = (pages[pageIndex] ??= {});
  const sectionEntries = (page[sectionId] ??= new Map());

  for (const entryIndex of entryIndexes) {
    sectionEntries.set(entryIndex, fragments?.get(entryIndex) ?? null);
  }
}

function paginateColumn(
  flows: SectionFlow[],
  sourcePage: HTMLElement,
  contentHeight: number,
) {
  const pages: PageSections[] = [{}];
  const usedHeights = [0];
  const hasContent = [false];
  const sourceStyle = getComputedStyle(sourcePage);
  const contentTop =
    sourcePage.getBoundingClientRect().top +
    getPixelValue(sourceStyle.paddingTop);
  const firstSectionTop = flows[0]?.section.getBoundingClientRect().top;

  if (firstSectionTop !== undefined) {
    usedHeights[0] = Math.max(0, firstSectionTop - contentTop);
  }

  function addPage() {
    pages.push({});
    usedHeights.push(0);
    hasContent.push(false);
    return pages.length - 1;
  }

  let pageIndex = 0;

  for (const flow of flows) {
    const allEntryIndexes = [...flow.entryIndexes];
    const sectionGap = (index: number) =>
      hasContent[index] ? flow.sectionGap : 0;

    if (
      usedHeights[pageIndex] +
        sectionGap(pageIndex) +
        flow.sectionHeight <=
      contentHeight
    ) {
      usedHeights[pageIndex] += sectionGap(pageIndex) + flow.sectionHeight;
      hasContent[pageIndex] = true;
      addEntriesToPage(pages, pageIndex, flow.id, allEntryIndexes);
      continue;
    }

    let entryIndex = 0;

    while (entryIndex < flow.entries.length) {
      const textLines = flow.entryTextLines[entryIndex];

      if (textLines && textLines.length > 0) {
        if (hasContent[pageIndex]) pageIndex = addPage();

        const entry = flow.entries[entryIndex];
        const description = entry.matches(
          "[data-resume-entry-description]",
        )
          ? entry
          : entry.querySelector<HTMLElement>(
              "[data-resume-entry-description]",
            );

        if (description) {
          const metadataHeight =
            flow.entryHeights[entryIndex] -
            description.getBoundingClientRect().height;
          let lineIndex = 0;

          while (lineIndex < textLines.length) {
            const lastEntry = entryIndex === flow.entries.length - 1;
            const pageGap = sectionGap(pageIndex);
            const availableHeight =
              contentHeight -
              usedHeights[pageIndex] -
              pageGap -
              flow.startSpacing -
              metadataHeight -
              (lastEntry ? flow.endSpacing : 0);
            const firstLine = textLines[lineIndex];

            if (
              availableHeight < firstLine.bottom - firstLine.top &&
              (hasContent[pageIndex] || pageIndex === 0)
            ) {
              pageIndex = addPage();
              continue;
            }

            let endLine = lineIndex;
            while (
              endLine + 1 < textLines.length &&
              textLines[endLine + 1].bottom - firstLine.top <=
                Math.max(availableHeight, firstLine.bottom - firstLine.top)
            ) {
              endLine += 1;
            }

            const lastLine = textLines[endLine];
            const fragment = {
              start: firstLine.start,
              end: lastLine.end,
            };
            const fragmentHeight = lastLine.bottom - firstLine.top;
            const trailingSpacing =
              lastEntry && endLine === textLines.length - 1
                ? flow.endSpacing
                : 0;

            usedHeights[pageIndex] +=
              pageGap +
              flow.startSpacing +
              metadataHeight +
              fragmentHeight +
              trailingSpacing;
            hasContent[pageIndex] = true;
            addEntriesToPage(
              pages,
              pageIndex,
              flow.id,
              [flow.entryIndexes[entryIndex]],
              new Map([[flow.entryIndexes[entryIndex], fragment]]),
            );
            lineIndex = endLine + 1;

            if (lineIndex < textLines.length) {
              pageIndex = addPage();
            }
          }

          entryIndex += 1;
          if (entryIndex < flow.entries.length) pageIndex = addPage();
          continue;
        }
      }

      const pageGap = sectionGap(pageIndex);
      let chunkHeight = pageGap + flow.startSpacing;
      const chunkIndexes: number[] = [];
      let cursor = entryIndex;

      while (cursor < flow.entries.length) {
        const entryGap =
          cursor === entryIndex ? 0 : flow.entryGaps[cursor - 1];
        const finalEntry =
          cursor === flow.entries.length - 1 ? flow.endSpacing : 0;
        const nextHeight =
          chunkHeight +
          entryGap +
          flow.entryHeights[cursor] +
          finalEntry;

        if (usedHeights[pageIndex] + nextHeight > contentHeight) break;

        chunkHeight += entryGap + flow.entryHeights[cursor] + finalEntry;
        chunkIndexes.push(flow.entryIndexes[cursor]);
        cursor += 1;
      }

      if (chunkIndexes.length === 0) {
        const hasRoomOnFreshPage =
          flow.startSpacing + flow.entryHeights[entryIndex] <= contentHeight;
        const pageIsOccupied = hasContent[pageIndex];

        if (pageIsOccupied || (pageIndex === 0 && hasRoomOnFreshPage)) {
          pageIndex = addPage();
          continue;
        }

        chunkIndexes.push(flow.entryIndexes[entryIndex]);
        chunkHeight += flow.entryHeights[entryIndex];
        cursor += 1;
      }

      usedHeights[pageIndex] += chunkHeight;
      hasContent[pageIndex] = true;
      addEntriesToPage(pages, pageIndex, flow.id, chunkIndexes);
      entryIndex = cursor;

      if (entryIndex < flow.entries.length) {
        pageIndex = addPage();
      }
    }
  }

  return pages;
}

function createPageSections(sourcePage: HTMLElement) {
  const style = getComputedStyle(sourcePage);
  const contentHeight =
    A4_HEIGHT_PX -
    getPixelValue(style.paddingTop) -
    getPixelValue(style.paddingBottom);
  const columnPages = Array.from(
    getSectionFlows(sourcePage, contentHeight).values(),
  ).map((flows) => paginateColumn(flows, sourcePage, contentHeight));
  const pageCount = Math.max(1, ...columnPages.map((pages) => pages.length));
  const pages = Array.from({ length: pageCount }, () => ({} as PageSections));

  for (const pagesByColumn of columnPages) {
    pagesByColumn.forEach((page, pageIndex) => {
      for (const [sectionId, entryIndexes] of Object.entries(page)) {
        const combined = (pages[pageIndex][sectionId] ??= new Map());
        for (const [entryIndex, fragment] of entryIndexes) {
          combined.set(entryIndex, fragment);
        }
      }
    });
  }

  return pages;
}

function applyTextFragment(element: HTMLElement, fragment: TextFragment) {
  const textNodes: Text[] = [];
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  let node = walker.nextNode();

  while (node) {
    textNodes.push(node as Text);
    node = walker.nextNode();
  }

  let offset = 0;
  for (const textNode of textNodes) {
    const text = textNode.data;
    const nodeStart = offset;
    const nodeEnd = nodeStart + text.length;
    const start = Math.max(fragment.start, nodeStart) - nodeStart;
    const end = Math.min(fragment.end, nodeEnd) - nodeStart;
    textNode.data = end > start ? text.slice(start, end) : "";
    offset = nodeEnd;
  }

  element.querySelectorAll("p, li").forEach((block) => {
    if (!block.textContent?.trim()) block.remove();
  });
  element.querySelectorAll("ul, ol").forEach((list) => {
    if (list.children.length === 0) list.remove();
  });
}

export function renderResumePages(
  sourcePage: HTMLElement,
  pagesContainer: HTMLElement,
) {
  const scrollContainer = pagesContainer.parentElement;
  const scrollTop = scrollContainer?.scrollTop ?? 0;
  const renderedPages = document.createDocumentFragment();

  for (const [pageIndex, sections] of createPageSections(sourcePage).entries()) {
    const page = sourcePage.cloneNode(true) as HTMLElement;
    page.dataset.resumePageNumber = String(pageIndex + 1);

    if (pageIndex > 0) {
      page.querySelectorAll("header, [data-resume-profile-header]").forEach(
        (header) => header.remove(),
      );
    }

    for (const section of page.querySelectorAll<HTMLElement>(
      "[data-resume-section-id]",
    )) {
      const sectionId = section.dataset.resumeSectionId;
      const selectedEntries = sectionId ? sections[sectionId] : undefined;
      const entryIndex = Number(section.dataset.resumeEntryIndex);

      if (
        !selectedEntries ||
        (section.hasAttribute("data-resume-entry-index") &&
          !selectedEntries.has(entryIndex))
      ) {
        section.remove();
        continue;
      }

      if (section.hasAttribute("data-resume-entry-index")) {
        const fragment = selectedEntries.get(entryIndex);
        const description = section.matches(
          "[data-resume-entry-description]",
        )
          ? section
          : section.querySelector<HTMLElement>(
              "[data-resume-entry-description]",
            );
        if (fragment && description) {
          applyTextFragment(description, fragment);
        }
        continue;
      }

      for (const entry of section.querySelectorAll<HTMLElement>(
        "[data-resume-entry-index]",
      )) {
        const index = Number(entry.dataset.resumeEntryIndex);
        if (!selectedEntries.has(index)) {
          entry.remove();
          continue;
        }

        const fragment = selectedEntries.get(index);
        const description = entry.matches(
          "[data-resume-entry-description]",
        )
          ? entry
          : entry.querySelector<HTMLElement>(
              "[data-resume-entry-description]",
            );
        if (fragment && description) applyTextFragment(description, fragment);
      }
    }

    renderedPages.append(page);
  }

  pagesContainer.replaceChildren(renderedPages);
  if (scrollContainer) scrollContainer.scrollTop = scrollTop;
}
