import { useEffect, useRef, useState } from "react";
import "@css/Nav.css";

interface ResultsNavProps {
  groups: {
    sectionId: number;
    sectionTitle: string;
    subsections: { id: number; title: string }[];
  }[];
  className?: string;
}

export default function ResultsNav({
  groups,
  className = "",
}: ResultsNavProps) {
  if (!groups?.length) return null;

  const [collapsed, setCollapsed] = useState<Set<number>>(
    () => new Set(groups.map((g) => g.sectionId))
  );

  const [navCollapsed, setNavCollapsed] = useState(true);

  const openSection = (sectionId: number) => {
    const section = document.getElementById(`section-${sectionId}`);
    if (!section) return;

    const hideWrapper = section.querySelector(
      ":scope > .hide-wrapper"
    ) as HTMLElement | null;

    const arrow = section.querySelector(
      ":scope > .section-title-cont .chev"
    ) as HTMLElement | null;

    hideWrapper?.classList.remove("collapsed");
    arrow?.classList.add("rotated");
  };

  const toggleSection = (sectionId: number) =>
    setCollapsed((prev) => {
      const next = new Set(prev);
      if (next.has(sectionId)) next.delete(sectionId);
      else next.add(sectionId);
      return next;
    });

  const scrollToElementTop = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: y, behavior: "smooth" });
  };

  const handleSectionClick = (sectionId: number) => {
    const wasCollapsed = collapsed.has(sectionId);

    toggleSection(sectionId);

    if (wasCollapsed) {
      openSection(sectionId);
      scrollToElementTop(`section-${sectionId}`);
    }
  };

  const handleSubClick = (subId: number, sectionId: number) => {
    openSection(sectionId);
    scrollToElementTop(`subsection-${subId}`);
  };

  const navRef = useRef<HTMLElement | null>(null);
  const toggleRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (navCollapsed) return;

    const handlePointerDown = (e: PointerEvent) => {
      if (
        navRef.current?.contains(e.target as Node) ||
        toggleRef.current?.contains(e.target as Node)
      ) {
        return;
      }

      setNavCollapsed(true);
    };

    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [navCollapsed]);

  const openChecklist = () => {
    const checklist = document.getElementById("checklist");
    if (!checklist) return;

    const hideWrapper = checklist.querySelector(
      ":scope > .hide-wrapper"
    ) as HTMLElement | null;

    const arrow = checklist.querySelector(
      ":scope > .section-title-cont .chev"
    ) as HTMLElement | null;

    hideWrapper?.classList.remove("collapsed");
    arrow?.classList.add("rotated");
  };

  return (
    <>
      <button
        ref={toggleRef}
        type="button"
        className="results-nav-toggle-corner"
        onPointerDown={(e) => {
          e.stopPropagation(); // 👈 critical
          setNavCollapsed((v) => !v);
        }}
        aria-label="Toggle navigation"
      >
        <span
          className={`results-nav-toggle-arrow ${navCollapsed ? "" : "open"}`}
        >
          ▸
        </span>
      </button>

      <nav
        ref={navRef}
        className={`results-nav ${className} ${
          navCollapsed ? "collapsed" : ""
        }`}
      >
        <ul className="results-nav-list">
          {groups.map((g) => {
            const isCollapsed = collapsed.has(g.sectionId);
            return (
              <li key={g.sectionId} className="results-nav-item">
                <button
                  type="button"
                  className="results-nav-section-btn"
                  onClick={() => handleSectionClick(g.sectionId)}
                >
                  <span
                    className={`results-nav-arrow ${
                      isCollapsed ? "" : "rotated"
                    }`}
                  >
                    ▸
                  </span>
                  {g.sectionTitle}
                </button>

                {!isCollapsed && (
                  <ul className="results-nav-subsections">
                    {g.subsections.map((s) => (
                      <li key={s.id} className="results-nav-subsection-item">
                        <button
                          type="button"
                          className="results-nav-subsection-btn"
                          onClick={() => handleSubClick(s.id, g.sectionId)}
                        >
                          {s.title}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
          <li className="results-nav-item">
            <button
              type="button"
              className="results-nav-section-btn"
              onClick={() => {
                openChecklist();
                scrollToElementTop("checklist");
              }}
            >
              <span className="results-nav-arrow">▸</span>
              Kontrolní seznam
            </button>
          </li>
        </ul>
      </nav>
    </>
  );
}
