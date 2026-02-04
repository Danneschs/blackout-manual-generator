import { useState, useEffect, useMemo } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import "@css/index.css";
import "@css/App.css";
import "@css/Results.css";
import commonData from "@data/sections_common.json";
import GenericButton from "@atoms/GenericButton";
import ToastBar from "@atoms/ToastBar";
import { type TargetGroupId } from "@src/types/targetGroups.d";
import ResultsNav from "@components/ResultsNav";
import { createPortal } from "react-dom";

interface Subsection {
  id: number;
  default?: boolean;
  title: string;
  text: string[];
}

interface Section {
  id: number;
  title: string;
  subsections: Subsection[];
}

interface SubsectionWithSection extends Subsection {
  sectionId: number;
  sectionTitle: string;
}

interface ChecklistItem {
  id: number;
  title: string;
  items: string[];
}

interface SectionsData {
  sections: Section[];
  checklists?: ChecklistItem[];
}
interface LocationState {
  selectedSubsectionsId?: number[];
  sectionsData?: SectionsData;
}

function Results() {
  const navigate = useNavigate();
  const location = useLocation();
  const { targetGroupId } = useParams<{ targetGroupId: TargetGroupId }>();
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastType, setToastType] = useState("info");
  const [sectionsData, setSectionsData] = useState<SectionsData>({
    sections: [],
    checklists: [],
  });
  const [loading, setLoading] = useState(true);

  //Get selected subsections from state (from questionnaire)
  const stateData = useMemo(
    () => location.state as LocationState | null,
    [location.state]
  );
  const selectedSubsectionsId = stateData?.selectedSubsectionsId || [];

  // Load sections data based on targetGroupId
  useEffect(() => {
    const loadSectionsData = async () => {
      if (!targetGroupId) {
        navigate("/questionnaire");
        return;
      }

      try {
        // If we have state data from navigation, use it
        if (stateData?.sectionsData) {
          setSectionsData(stateData.sectionsData);
        } else {
          // Otherwise load default data for this target group
          const data = await import(`@data/sections_${targetGroupId}.json`);
          setSectionsData(data.default || data);
        }
        setLoading(false);
      } catch (error) {
        console.error("Failed to load sections data:", error);
        setSectionsData({ sections: [], checklists: [] });
        setLoading(false);
      }
    };

    loadSectionsData();
  }, [targetGroupId, navigate, stateData]);

  //Get common subsections (from sections_common.json) - always displayed
  const commonSubsectionsWithSection: SubsectionWithSection[] =
    commonData.sections.flatMap((section) =>
      section.subsections
        .filter((subsection) => subsection.default === true)
        .map((subsection) => ({
          ...subsection,
          sectionId: section.id,
          sectionTitle: section.title,
        }))
    );

  //Filter subsections based on selected IDs or default flag
  const selectedSubsectionsWithSection: SubsectionWithSection[] =
    sectionsData.sections.flatMap((section) =>
      section.subsections
        .filter(
          (subsection) =>
            selectedSubsectionsId.includes(subsection.id) ||
            subsection.default === true
        )
        .map((subsection) => ({
          ...subsection,
          sectionId: section.id,
          sectionTitle: section.title,
        }))
    );

  // Combine common subsections with selected ones
  const relevantSubsectionsWithSection = [
    ...commonSubsectionsWithSection,
    ...selectedSubsectionsWithSection,
  ];

  const subsectionsGroupedBySection = useMemo(() => {
    const map = new Map<
      number,
      {
        sectionId: number;
        sectionTitle: string;
        subsections: SubsectionWithSection[];
      }
    >();

    for (const sub of relevantSubsectionsWithSection) {
      if (!map.has(sub.sectionId)) {
        map.set(sub.sectionId, {
          sectionId: sub.sectionId,
          sectionTitle: sub.sectionTitle,
          subsections: [],
        });
      }
      map.get(sub.sectionId)!.subsections.push(sub);
    }

    const ordered: {
      sectionId: number;
      sectionTitle: string;
      subsections: SubsectionWithSection[];
    }[] = [];

    for (const sec of sectionsData.sections) {
      const entry = map.get(sec.id);
      if (entry) ordered.push(entry);
      map.delete(sec.id);
    }

    for (const entry of map.values()) ordered.push(entry);

    // 🔥 TADY je nova řádka – řazení sekcí podle jejich id
    return ordered.sort((a, b) => a.sectionId - b.sectionId);
  }, [relevantSubsectionsWithSection, sectionsData.sections]);

  //Get all checklists from the separate checklists array
  const relevantChecklists = sectionsData.checklists || [];

  async function generatePDF() {
    const element = document.getElementById("results-content");
    if (!element) return;

    // Get all computed styles from the actual stylesheets
    const styles = Array.from(document.styleSheets)
      .filter((sheet) => {
        try {
          return sheet.cssRules;
        } catch {
          return false;
        }
      })
      .map((sheet) => {
        try {
          return Array.from(sheet.cssRules)
            .map((rule) => rule.cssText)
            .join("\n");
        } catch {
          return "";
        }
      })
      .join("\n");

    // Create a complete HTML document with all styles
    const htmlContent = `
			<!DOCTYPE html>
			<html lang="cs">
			<head>
				<meta charset="UTF-8">
				<style>
					${styles}
					
					/* Override for PDF - hide buttons and animations */
					.results-actions {
						display: none !important;
					}
					* {
						animation: none !important;
						transition: none !important;
					}
				</style>
			</head>
			<body>
				<div class="results-page">
					${element.outerHTML}
				</div>
			</body>
			</html>
		`;

    try {
      setToastMessage("Stahování za chvíli začne.");
      setToastType("info");
      setShowToast(true);

      const response = await fetch("/api/generate-pdf", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ html: htmlContent }),
      });

      if (!response.ok) {
        const errorData = await response
          .json()
          .catch(() => ({ error: "Unknown error" }));
        //console.error("Server error:", errorData);
        throw new Error(
          errorData.error || errorData.message || "Failed to generate PDF"
        );
      }

      // Get the PDF blob from response
      const blob = await response.blob();

      // Create a download link
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "vysledek.pdf";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      //console.error("Error generating PDF:", error);
      setToastType("error");
      if (error instanceof Error && error.message) {
        setToastMessage(
          'Nelze vygenerovat PDF. Použijte tlačítko "Vytisknout PDF".'
        );
        setShowToast(true);
      } else {
        setToastMessage(
          'Neznámá chyba při generování PDF. Použijte tlačítko "Vytisknout PDF".'
        );
        setShowToast(true);
      }
    }
  }

  function printPDF() {
    window.print();
  }

  if (loading) {
    return (
      <div className="results-page">
        <div className="results-content">
          <h2>Načítání...</h2>
        </div>
      </div>
    );
  }

  function toggleSection(el: HTMLElement): void {
    const arrow = el.querySelector(".chev") as HTMLElement;
    const content = el.nextElementSibling as HTMLElement;

    // Toggle visibility
    content.classList.toggle("collapsed");
    arrow.classList.toggle("rotated");

    //console.log("Toggled section:", el);
  }

  return (
    <>
      {createPortal(
        <ResultsNav groups={subsectionsGroupedBySection} />,
        document.getElementById("nav-root")!
      )}
      <div className="results-page">
        <div id="results-content" className="results-content">
          {subsectionsGroupedBySection.map((group) => (
            <div
              id={`section-${group.sectionId}`}
              key={`section-${group.sectionId}`}
              className="section-block"
            >
              <div
                className="section-title-cont"
                role="button"
                onClick={(e) => {
                  toggleSection(e.currentTarget as HTMLElement);
                }}
              >
                <h1 className="section-title">{group.sectionTitle}</h1>
                <h1 className="chev" aria-hidden="true">
                  ▸
                </h1>
              </div>

              <div className="hide-wrapper">
                {group.subsections.map((subsection) => (
                  <div
                    id={`subsection-${subsection.id}`}
                    key={subsection.id}
                    className="subsection-content"
                    tabIndex={-1}
                  >
                    <h2>{subsection.title}</h2>
                    {subsection.text.map((line, index) => (
                      <p
                        key={index}
                        dangerouslySetInnerHTML={{ __html: line }}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ))}

          {relevantChecklists.length > 0 && (
            <div id="checklist" className="checklist-wrapper">
              <div
                className="section-title-cont"
                role="button"
                onClick={(e) => {
                  toggleSection(e.currentTarget as HTMLElement);
                }}
              >
                <h1 className="section-title">Kontrolní seznam</h1>
                <h1 className="chev" aria-hidden="true">
                  ▸
                </h1>
              </div>

              <div className="hide-wrapper">
                {relevantChecklists.map((list, listIndex) => (
                  <div key={listIndex}>
                    <h3>{list.title}</h3>

                    {list.items?.map((item, index) => (
                      <div key={`${listIndex}-${index}-${item}`}>
                        <input
                          type="checkbox"
                          id={`checkbox-${listIndex}-${index}`}
                        />
                        <label htmlFor={`checkbox-${listIndex}-${index}`}>
                          {item}
                        </label>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          )}
          <div className="results-actions">
            <GenericButton
              name="Na hlavní stránku"
              onClick={() => navigate("/")}
              secondary
            />
            <GenericButton
              name="Vytisknout PDF"
              onClick={() => printPDF()}
              primary
            />
            <GenericButton
              name="Stáhnout PDF"
              onClick={() => generatePDF()}
              primary
            />
          </div>
        </div>

        {showToast && (
          <ToastBar
            message={toastMessage}
            position="top"
            type={toastType}
            onClose={() => setShowToast(false)}
          />
        )}
      </div>
    </>
  );
}

export default Results;
