import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { quizQuestions } from '../data/quizQuestions';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export default function Quiz() {
  const [careerPaths, setCareerPaths] = useState([]);
  const [loadingPaths, setLoadingPaths] = useState(true);
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedTags, setSelectedTags] = useState([]);
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    async function fetchPaths() {
      try {
        const res = await fetch(`${API_URL}/careers`);
        const data = await res.json();
        setCareerPaths(data.paths);
      } catch (err) {
        console.error('Failed to load career paths for quiz matching', err);
      } finally {
        setLoadingPaths(false);
      }
    }
    fetchPaths();
  }, []);

  const isLastQuestion = currentStep === quizQuestions.length - 1;
  const question = quizQuestions[currentStep];

  function handleAnswer(tags) {
    const updatedTags = [...selectedTags, ...tags];
    setSelectedTags(updatedTags);

    if (isLastQuestion) {
      setShowResults(true);
    } else {
      setCurrentStep(currentStep + 1);
    }
  }

  function getMatchedPaths(tags) {
    const scored = careerPaths.map((path) => {
      const overlap = path.tags.filter((tag) => tags.includes(tag)).length;
      return { ...path, score: overlap };
    });
    return scored.sort((a, b) => b.score - a.score).slice(0, 3);
  }

  function restartQuiz() {
    setCurrentStep(0);
    setSelectedTags([]);
    setShowResults(false);
  }

  if (loadingPaths) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-20">
        <p className="text-slate">Loading quiz...</p>
      </div>
    );
  }

  if (showResults) {
    const matches = getMatchedPaths(selectedTags);

    return (
      <div className="max-w-3xl mx-auto px-6 py-20">
        <p className="text-ember text-sm font-medium uppercase tracking-wide mb-3">
          Your results
        </p>
        <h1 className="font-display text-4xl text-ink mb-4">
          Paths that match your answers
        </h1>
        <p className="text-slate mb-10">
          Based on what energises you, here are your top matches.
        </p>

        <div className="space-y-4 mb-10">
          {matches.map((path, i) => (
            <Link
              key={path._id}
              to={`/explore/${path._id}`}
              className="block border border-line rounded-card p-5 bg-paper-raised hover:border-slate transition-colors"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-ember uppercase tracking-wide font-medium mb-1">
                    Match #{i + 1}
                  </p>
                  <h2 className="font-display text-xl text-ink">{path.name}</h2>
                </div>
                <span className="text-sm text-slate">{path.salaryRange}</span>
              </div>
              <p className="text-sm text-slate mt-2">{path.description}</p>
            </Link>
          ))}
        </div>

        <button
          onClick={restartQuiz}
          className="text-sm text-slate hover:text-ink underline"
        >
          Retake the quiz
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-20">
      <p className="text-ember text-sm font-medium uppercase tracking-wide mb-3">
        Find my path
      </p>
      <p className="text-slate text-sm mb-8">
        Question {currentStep + 1} of {quizQuestions.length}
      </p>

      <h1 className="font-display text-3xl text-ink mb-8 leading-snug">
        {question.question}
      </h1>

      <div className="flex flex-col gap-3">
        {question.options.map((option) => (
          <button
            key={option.text}
            onClick={() => handleAnswer(option.tags)}
            className="text-left px-5 py-4 border border-line rounded-card bg-paper-raised hover:border-navy hover:bg-paper transition-colors text-ink"
          >
            {option.text}
          </button>
        ))}
      </div>

      <div className="flex gap-1.5 mt-10">
        {quizQuestions.map((_, i) => (
          <div
            key={i}
            className={`h-1.5 flex-1 rounded-full ${
              i <= currentStep ? 'bg-ember' : 'bg-line'
            }`}
          />
        ))}
      </div>
    </div>
  );
}