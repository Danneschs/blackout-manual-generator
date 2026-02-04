import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "@css/index.css";
import "@css/Form.css";
import GenericButton from "@atoms/GenericButton";

interface GenericFormItem {
  id: string;
  text: string;
  header?: string;
}

interface FormProps {
  onShowToast?: (message: string) => void;
  onCloseToast?: () => void;
  sectionsData?: {
    sections: unknown[];
    checklists?: unknown[];
  };
  // Generic mode props
  items?: GenericFormItem[];
  onItemSelect?: (item: GenericFormItem) => void;
  headerText?: string;
  questionText?: string;
}

function Form({
  onShowToast,
  onCloseToast,
  sectionsData,
  items,
  onItemSelect,
  headerText,
  questionText,
}: FormProps) {
  const navigate = useNavigate();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<{
    [questionId: number]: number;
  }>({});
  const [selectedSubsectionsId, setSelectedSubsectionsId] = useState<number[]>(
    []
  );

  // Generic mode - simple selection
  if (items && onItemSelect) {
    return (
      <div className="form-container">
        {headerText && (
          <div className="form-header">
            <h3>{headerText}</h3>
          </div>
        )}

        <div className="question-card">
          {questionText && <div className="question-text">{questionText}</div>}

          <div className="answers-container">
            {items.map((item) => (
              <GenericButton
                key={item.id}
                name={item.text}
                onClick={() => onItemSelect(item)}
                primary
                className="answer-btn"
              >
                {item.text}
              </GenericButton>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Questionnaire mode - original functionality
  if (!sectionsData || !onShowToast) {
    return null;
  }

  // Flatten all questions
  const allQuestions = (sectionsData.sections as any[])
    .filter(
      (section) =>
        Array.isArray(section.questions) && section.questions.length > 0
    )
    .flatMap((section) =>
      section.questions?.map((q: any) => ({
        ...q,
        sectionId: section.id,
        sectionTitle: section.title,
      }))
    );

  const canGoNext = selectedAnswers[currentQuestionIndex] !== undefined;
  const isLastQuestion = currentQuestionIndex === allQuestions.length - 1;

  function goToQuestion(index: number) {
    // Lze přejít pouze na otázky, které už byly zodpovězeny, nebo na následující otázku
    const canGoToQuestion = selectedAnswers[index] !== undefined || index === 0;
    if (canGoToQuestion) {
      setCurrentQuestionIndex(index);
      onCloseToast?.();
    }
  }

  function previousQuestion() {
    if (currentQuestionIndex > 0)
      setCurrentQuestionIndex(currentQuestionIndex - 1);
  }

  function nextQuestion() {
    if (!canGoNext) {
      onShowToast?.("Prosím vyberte odpověď před přechodem na další otázku.");
      return;
    }
    if (currentQuestionIndex < allQuestions.length - 1) {
      onCloseToast?.();
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  }

  function handleFinish() {
    if (!canGoNext) {
      onShowToast?.("Prosím vyberte odpověď před dokončením dotazníku.");
      return;
    }

    // Get targetGroupId from current URL
    const pathParts = window.location.pathname.split("/");
    const targetGroupId = pathParts[pathParts.length - 1];
    navigate(`/results/${targetGroupId}`, {
      state: { selectedSubsectionsId, sectionsData },
    });
  }

  function handleAnswerClick(answerIndex: number, corSubsections: number[]) {
    // uložit odpověď
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQuestionIndex]: answerIndex,
    }));

    // uložit subsekce
    selectSubsection(corSubsections);
  }

  function selectSubsection(corSubsections: number[]) {
    if (!corSubsections || corSubsections.length === 0) return;

    setSelectedSubsectionsId((prev) => {
      const merged = [...prev, ...corSubsections];
      const unique = Array.from(new Set(merged));
      return unique;
    });
  }

  return (
    <>
      {/* Progress Bar */}
      <div className="progress-bar-container">
        <div className="progress-bar">
          {allQuestions.map((_, index) => {
            const isAnswered = selectedAnswers[index] !== undefined;
            const isCurrent = index === currentQuestionIndex;
            const isClickable = index <= currentQuestionIndex || isAnswered;

            return (
              <button
                key={index}
                className={`progress-dot ${
                  isCurrent ? "current" : isAnswered ? "answered" : ""
                } ${isClickable ? "clickable" : ""}`}
                onClick={() => goToQuestion(index)}
                disabled={!isClickable}
                title={`Otázka ${index + 1}${
                  isAnswered ? " (zodpovězena)" : ""
                }`}
                aria-label={`Přejít na otázku ${index + 1}`}
              />
            );
          })}
        </div>
        <div className="progress-text">
          Otázka {currentQuestionIndex + 1} z {allQuestions.length}
        </div>
      </div>

      <div className="form-container">
        <div className="form-header">
          <h3>Téma: {allQuestions[currentQuestionIndex]?.sectionTitle}</h3>
        </div>

        {allQuestions[currentQuestionIndex]?.context && (
          <div className="context-text">
            <p>{allQuestions[currentQuestionIndex]?.context}</p>
          </div>
        )}

        <div className="question-card">
          <div className="question-text">
            {allQuestions[currentQuestionIndex]?.text}
          </div>

          <div className="answers-container">
            {allQuestions[currentQuestionIndex]?.answers.map(
              (answer: any, index: number) => (
                <GenericButton
                  name={answer.text}
                  onClick={() =>
                    handleAnswerClick(index, answer.corSubsections)
                  }
                  key={`${currentQuestionIndex}-${index}`}
                  primary={selectedAnswers[currentQuestionIndex] === index}
                  className="answer-btn"
                >
                  {answer.text}
                </GenericButton>
              )
            )}
          </div>
        </div>
      </div>
      <div className="navigation-buttons">
        <GenericButton name="Předchozí" onClick={previousQuestion} secondary />
        {isLastQuestion ? (
          <GenericButton
            name="Dokončit dotazník"
            onClick={handleFinish}
            primary
            className="finish-btn"
          />
        ) : (
          <GenericButton name="Následující" onClick={nextQuestion} primary />
        )}
      </div>
    </>
  );
}

export default Form;
