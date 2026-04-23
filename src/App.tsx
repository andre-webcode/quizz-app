import { useEffect, useState } from "react";
import { Header } from "./components/Header";
import type { Question } from "./types/question";
import quizData from './data/quiz.json';
import { BrainCircuit } from "lucide-react";
import { QuestionCard } from "./components/QuestionCard";
import { ResultScreen } from "./components/ResultScreen";
import { ProgressBar } from "./components/ProgressBar";

const App = () => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);


  useEffect(() => {
    setQuestions(quizData);
  }, []);

  if (questions.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="animate-pulse flex flex-col items-center">
          <BrainCircuit className="w-12 h-12 text-indigo-300 mb-4" />
          <div className="text-slate-400 font-medium">Loading quiz...</div>
        </div>
      </div>
    )
  }

  const handleAnswer = (isCorrect: boolean) => {
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      setIsFinished(true);
    }
  }

  const restartQuiz = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setIsFinished(false);
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      <div className="max-w-3xl mx-auto px-4 py-12 md:py-20">
        <Header />
        <main>
          {!isFinished ? (
            <div className="w-full max-w-2xl mx-auto">
              <ProgressBar
                current={currentQuestionIndex + 1}
                total={questions.length}
              />
              <div>
                <QuestionCard
                  question={questions[currentQuestionIndex]}
                  onAnswer={handleAnswer}
                />
              </div>
            </div>
          ) : (
            <ResultScreen
              score={score}
              total={questions.length}
              onRestart={restartQuiz}
            />
          )}
        </main>
      </div>
    </div>
  )
}

export default App;