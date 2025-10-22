import React, { useEffect, useState } from 'react'
import { FaClock } from 'react-icons/fa';

// Sample quiz data
const quizData = {
  title: "Advanced Web Development Quiz",
  timeLimit: 1800, // 30 minutes in seconds
  maxAttempts: 3,
  passingScore: 70,
  questions: [
    {
      id: 1,
      type: "multiple-choice",
      question: "What is the virtual DOM in React?",
      options: [
        "A lightweight copy of the actual DOM",
        "A database for storing DOM elements",
        "A CSS framework",
        "A testing library"
      ],
      correctAnswer: 0,
      points: 10,
      feedback: {
        correct: "Correct! The virtual DOM is a lightweight copy that React uses to optimize updates.",
        incorrect: "Not quite. The virtual DOM is a programming concept where a virtual representation of the UI is kept in memory."
      }
    },
    {
      id: 2,
      type: "true-false",
      question: "React Hooks can only be used in functional components.",
      correctAnswer: true,
      points: 5,
      feedback: {
        correct: "Correct! Hooks are specifically designed for functional components.",
        incorrect: "Actually, Hooks can only be used in functional components, not class components."
      }
    },
    {
      id: 3,
      type: "multiple-choice",
      question: "Which hook is used for side effects in React?",
      options: ["useState", "useEffect", "useContext", "useReducer"],
      correctAnswer: 1,
      points: 10,
      feedback: {
        correct: "Excellent! useEffect is the hook for handling side effects.",
        incorrect: "Not quite. useEffect is the hook specifically designed for side effects."
      }
    },
    {
      id: 4,
      type: "fill-blank",
      question: "In React, the _____ hook is used to manage state in functional components.",
      correctAnswer: "useState",
      points: 8,
      feedback: {
        correct: "Perfect! useState is indeed the state management hook.",
        incorrect: "The correct answer is 'useState'. This hook allows you to add state to functional components."
      }
    },
    {
      id: 5,
      type: "short-answer",
      question: "Explain in one sentence what props are in React.",
      points: 15,
      sampleAnswer: "Props are arguments passed into React components to pass data from parent to child components.",
      feedback: {
        pending: "Your answer has been submitted for review by the instructor."
      }
    },
    {
      id: 6,
      type: "essay",
      question: "Describe the component lifecycle in React class components and how it compares to hooks in functional components.",
      points: 20,
      minWords: 50,
      feedback: {
        pending: "Your essay has been submitted and will be graded by the instructor."
      }
    }
  ]
};

const Quiz = () => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState({});
  const [timeRemaining, setTimeRemaining] = useState(quizData.timeLimit);
  const [quizStarted, setQuizStarted] = useState(false)
  const [quizSubmitted, setQuizSubmitted] = useState(false)
  const [showFeedback, setShowFeedback] = useState({})
  const [attempts, setAttempts] = useState(1);
  
  // Timer effect
  useEffect(() => {
    if (quizStarted && !quizSubmitted && timeRemaining > 0) {
      const timer = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1){
            handleSubmitQuiz();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [quizStarted, quizSubmitted, timeRemaining]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds/60);
    const secs = seconds % 60;
    return `${mins} : ${secs.toString().padStart(2, "0")}`;
  };

  const handleStartQuiz = () => {
    setQuizStarted(true);
    setAnswers({});
    setShowFeedback({});
  }

  const handleAnswerChange = (questionId, answer) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }));
  };

  const checkAnswer = (question) => {
    const userAnswer = answers[question.id];

    switch (question.type) {
      case 'multiple-choice':
        return userAnswer === question.correctAnswer;
      case "true-false":
        return userAnswer === question.correctAnswer;
      case 'fill-blank':
        return userAnswer?.toLowerCase().trim() === question.correctAnswer.toLowerCase().trim();
      case 'short-answer':
      case 'essay':
        return 'pending'
      default:
        return false;
    }
  };

  const handleCheckAnswer = (questionId) => {
    const question = quizData.questions.find(q => q.id === questionId);
    const isCorrect = checkAnswer(question);

    setShowFeedback(prev => ({
      ...prev,
      [questionId]: isCorrect
    }));
  }

  const calculateScore = () => {
    let score = 0;
    let totalPoints = 0;
    let pendingPoints = 0;

    quizData.questions.forEach(question => {
      totalPoints += question.points;
      const result = checkAnswer(question);

      if (result === true) {
        score += question.points;
      } else if (result === 'pending') {
        pendingPoints += question.points
      }
    });

    return {score, totalPoints, pendingPoints, percentage: ((score / (totalPoints - pendingPoints)) * 100).toFixed(1)}
  }

  const handleSubmitQuiz = () => {
    setQuizSubmitted(true);
  }

  const handleRetakeQuiz = () => {
    if (attempts < quizData.maxAttempts) {
      setAttempts(prev => prev + 1);
      setCurrentQuestionIndex(0)
      setTimeRemaining(quizData.timeLimit);
      setQuizStarted(false)
      setQuizSubmitted(false)
      setAnswers({})
      setShowFeedback({})
    }
  }

  const currentQuestion = quizData.questions[currentQuestionIndex];

  // Start screen
  if (!quizStarted) {
    return (
      <div className="min-h-full gray-900 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-2xl p-8 max-w-2xl w-full">
          <div className="text-center mb-8">
            {/* <div className="w-20 h-20 bg-indogo-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-4xl">Quiz</span>
            </div> */}
            <h1 className="text-3xl font-bold text-gray-800 mb-2">{quizData.title}</h1>
            <p className="text-gray-600">Test your knowledge and skills</p>
          </div>

          <div className="space-y-4 mb-8">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-sm">
              <span className="text-gray-700 font-medium">Time Limit:</span>
              <span className="text-black font-semibold">{formatTime(quizData.timeLimit)}</span>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-sm">
              <span className="text-gray-700 font-medium">Attempts:</span>
              <span className="text-black font-semibold">{quizData.maxAttempts}</span>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-sm">
              <span className="text-gray-700 font-medium">Total Questions:</span>
              <span className="text-black font-semibold">{quizData.questions.length}</span>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-sm">
              <span className="text-gray-700 font-medium">Passing Score:</span>
              <span className="text-black font-semibold">{quizData.passingScore}%</span>
            </div>

            <button 
              onClick={handleStartQuiz}
              className="w-full bg-gradient-to-br from-red-600 to-red-950 text-white py-4 rounded-sm font-semibold text-lg hover:bg-red-700 transition-colors shadow-lg"
            >
              Start Quiz
            </button>

          </div>
        </div>
      </div>
    );
  }

  // Result screen
  if (quizSubmitted) {
    const results = calculateScore();
    const passed = parseFloat(results.percentage) >= quizData.passingScore;

    return (
      <div className="min-h-full flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-2xl w-full">
          <div className="text-center mb-8">
            <div className={`${passed ? 'text-green-500' : 'text-red-500'} rounded-full flex items-center justify-center mx-auto mb-4`}>
              <span className="text-4xl">{passed? "Congratulations!" : "Keep Trying!"}</span>
            </div>
            <p className="text-3xl font-bold text-gray-800 mb-2">
              {passed ? "You passed the quiz!" : "You can retak the quiz to improve your score"}
            </p>
          </div>

          <div className="space-y-4 mb-8">
            <div className="p-6 rounded-sm">
              <div className="text-center">
                <p className="text-sm opacity-90 mb-1">Your Score</p>
                <p className="text-5xl font-bold">{results.percentage}%</p>
                <p className="text-sm opacity-90 mt-2">
                  {results.score} / {results.totalPoints - results.pendingPoints} points
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-green-50 rounded-sm border-2 border-green-200">
                <p className="text-green-700 font-semibold text-center">Correct</p>
                <p className="text-2xl font-bold text-green-600 text-center">
                  {quizData.questions.filter(q => checkAnswer(q) === true).length}
                </p>
              </div>
              <div className="p-4 bg-red-50 rounded-sm border-2 border-red-200">
                <p className="text-red-700 font-semibold text-center">Correct</p>
                <p className="text-2xl font-bold text-red-600 text-center">
                  {quizData.questions.filter(q => checkAnswer(q) === false).length}
                </p>
              </div>
            </div>

            {results.pendingPoints > 0 && (
              <div className="p-4 bg-yellow rounded-sm border-2 border-yellow-200">
                <p className="text-yellow-800 text-center">
                  {results.pendingPoints} points pending instructor review
                </p>
              </div>
            )}
          </div>

          <div className="space-y-3">
            {attempts < quizData.maxAttempts && (
              <button 
                onClick={handleRetakeQuiz}
                className="w-full bg-red-900 text-white py-3 rounded-sm font-semibold hover:bg-red-800 transition-colors"
              >
                Retake Quiz ({quizData.maxAttempts - attempts} attemps remaining)
              </button>
            )}
            <button onClick={() => window.location.reload()} className="w-full bg-gray-200 text-gray-700 py-3 rounded-sm font-semibold hover:bg-gray-300 transition-colors">
              Return to Dashboard
            </button>
          </div>
        </div>
      </div>
    )
  }

  //Quiz screen
  return (
    <div className='min-h-full bg-gradient-to-br from-blue-50 to blue-100 p-4'>
      {/* Header */}
      <div className="max-w-4xl mx-auto mb-6">
        <div className="bg-white rounded-sm shadow-lg p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center w-full justify-between">
              <div className='flex space-x-4 items-center'>
                <div className="text-sm text-black">
                  Question {currentQuestionIndex + 1} of {quizData.questions.length}
                </div>
                <div className="h-2 w-48 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-gray-900 transition-all duration-300" style={{width: `${((currentQuestionIndex + 1) / quizData.questions.length) * 100}%`}}>
                  </div>
                </div>
              </div>
              <div className={`flex items-center space-x-2 px-4 py-2 rounded-sm ${timeRemaining < 300 ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-black'}`}>
                <span><FaClock className='text-red-900' /></span>
                <span className="font-semibold">{formatTime(timeRemaining)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Question card */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-sm shadow-xl p-8">
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 bg-gray-100 text-red-900 rounded-full text-sm font-medium">
                  {currentQuestion.type.split("-").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                </span>
                <span className="text-black font-medium">{currentQuestion.points} points</span>
              </div>
              <h2 className="text-2xl font-semibold text-black mb02">
                {currentQuestion.question}
              </h2>
            </div>

            {/* Multiple Choice */}
            {currentQuestion.type === "multiple-choice" && (
              <div className="space-y-3 mb-6">
                {currentQuestion.options.map((option, index) => (
                  <label htmlFor="" className={`flex items-center p-4 border-2 rounded-sm cursor-pointer transition-all ${answers[currentQuestion.id] === index ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'}`}>
                    <input 
                      type="radio"
                      className="w-5 h-5 text-red-900"
                      value={index}
                      checked = {answers[currentQuestion.id] === index}
                      name={`question-${currentQuestion.id}`}
                      onChange={() => handleAnswerChange(currentQuestion.id, index)}
                    />
                    <span className="ml-3 text-black">{option}</span>
                  </label>
                ))}
              </div>
            )}

            {/* True/False */}
            {currentQuestion.type === 'true-false' && (
              <div className="grid grid-cols-2 gap-4 mb-6">
                <label htmlFor="" className={`flex items-center justify-center p-4 border-2 rounded-lg cursor-pointer transition-all ${answers[currentQuestion.id] === true ? 'border-green-500 bg-green-50' : 'border-gray-200 hover:border-green-300'}`}>
                  <input 
                    type="radio" 
                    className="w-4 h-4 text-green-600 mr-3" 
                    name={`question-${currentQuestion.id}`}
                    checked={answers[currentQuestion.id] === true}
                    onChange={() => handleAnswerChange(currentQuestion.id, true)}
                  />
                  <span className="text-xl font-semibold text-gray-700">True</span>
                </label>
                <label htmlFor="" className={`flex items-center justify-center p-4 border-2 rounded-lg cursor-pointer transition-all ${answers[currentQuestion.id] === true ? 'border-green-500 bg-green-50' : 'border-gray-200 hover:border-green-300'}`}>
                  <input 
                    type="radio" 
                    className="w-4 h-4 text-green-600 mr-3" 
                    name={`question-${currentQuestion.id}`}
                    checked={answers[currentQuestion.id] === false}
                    onChange={() => handleAnswerChange(currentQuestion.id, false)}
                  />
                  <span className="text-xl font-semibold text-gray-700">False</span>
                </label>
              </div>
            )}

            {/* fill in the blank */}
            {currentQuestion.type === 'fill-blank' && (
              <div className="mb-6">
                <input 
                  type="text" 
                  className="w-full p-3 border-2 border-gray-200 rounded-sm focus:border-blue-500 focus:outline-none text-lg" 
                  value={answers[currentQuestion.id] || ''}
                  onChange={(e) => handleAnswerChange(currentQuestion.id, e.target.value)}
                  placeholder='Type your answer here'
                />
              </div>
            )}

            {/* Short Answer */}
             {currentQuestion.type === 'short-answer' && (
              <div className="mb-6">
                <textarea 
                  className="w-full p-3 border-2 border-gray-200 rounded-sm focus:border-blue-500 focus:outline-none resize-none" 
                  value={answers[currentQuestion.id] || ''}
                  onChange={(e) => handleAnswerChange(currentQuestion.id, e.target.value)}
                  rows={4}
                  placeholder='Write your essay here...'
                />
                <p className="text-sm text-gray-500 mt-2">
                  Sample answer: {currentQuestion.sampleAnswer}
                </p>
              </div>
            )}
            

            {/* Essay */}
            {currentQuestion.type === 'essay' && (
              <div className="mb-6">
                <textarea 
                  className="w-full p-3 border-2 border-gray-200 rounded-sm focus:border-blue-500 focus:outline-none resize-none" 
                  value={answers[currentQuestion.id] || ''}
                  onChange={(e) => handleAnswerChange(currentQuestion.id, e.target.value)}
                  rows={10}
                  placeholder='Type your answer here...'
                />
                <div className="flex justify-between text-sm text-gray-500 mt-2">
                  <span>Minimum {currentQuestion.minWords} words</span>
                  <span>{(answers[currentQuestion.id] || '').split(/\s+/).filter(w => w).length} words</span>
                </div>
              </div>
            )}

            {/* Instant Feedback  */}
            {showFeedback[currentQuestion.id] !== undefined && (
              <div className={`p-4 rounded-sm mb-6 ${
                showFeedback[currentQuestion.id] === true
                ? 'bg-green-50 border-2 border-green-200'
                : showFeedback[currentQuestion.id] === false
                ? 'bg-red-50 border-2 border-red-200'
                : 'bg-yellow-50 border-2 border-yellow-200'
              }`}>
                <p className={`font-semibold ${
                  showFeedback[currentQuestion.id] === true
                  ? 'text-green-700'
                  : showFeedback[currentQuestion.id] === false
                  ? 'text-red-700'
                  : 'text-yellow-700'
                }`}>
                  {showFeedback[currentQuestion.id] === true
                  ? currentQuestion.feedback.correct
                  : showFeedback[currentQuestion.if] === false
                  ? currentQuestion.feedback.incorrect
                  : currentQuestion.feedback.pending
                  }
                </p>
              </div>
            )}

            {/* Action buttons */}
            <div className="flex items-center justify-between pt-6 border-t">
              <button 
                onClick={() => setCurrentQuestionIndex(prev => Math.max(0, prev - 1))} disabled={currentQuestionIndex === 0} 
                className="px-6 py-3 bg-gray-200 text-gray-700 rounded-sm font-semibold hover:bg-gray-300 transition-colors disabled:opacity-50 disable:cursor-not-allowed"
              >
                Previous
              </button>

              <div className="flex space-x-3">
                {!showFeedback[currentQuestion.id] && answers[currentQuestion.id] !== undefined && (
                  <button 
                    className="px-6 py-3 bg-green-500 text-white rounded-sm font-semibold hover:bg-green-600 transition-colors"
                    onClick={() => handleCheckAnswer(currentQuestion.id)}
                  >
                    Check Answer
                  </button>
                )}

                {currentQuestionIndex < quizData.questions.length - 1 ? (
                  <button 
                    onClick={() => setCurrentQuestionIndex(prev => prev + 1)}
                    className="px-6 py-3 bg-red-900 text-white rounded-sm font-semibold hover:bg-blue-400 transition-colors"
                  >
                    Next
                  </button>
                ): (
                  <button 
                    onClick={handleSubmitQuiz}
                    className="px-8 py-3 bg-green-600 text-white rounded-sm font-semibold hover:bg-green-700 transition-colors"
                  >
                    Submit Quiz
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Question Navigator */}
          <div className="mt-6 bg-white rounded-sm shadow-lg p-4">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">Question Navigator</h3>
            <div className="grid grid-cols-17 gap-2">
              {quizData.questions.map((q, index) => (
                <button 
                className={`aspect-square rounded-sm font-semibold transition-all ${
                  index === currentQuestionIndex
                  ? 'bg-gray-500 text-white'
                  : answers[q.id] !== undefined
                  ? 'bg-green-100 text-green-700 hover-bg-green-200'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
                key={q.id}
                onClick={() => setCurrentQuestionIndex(index)}
                >
                  {index + 1}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Quiz