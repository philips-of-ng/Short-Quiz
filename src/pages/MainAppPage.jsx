import React, { useState, useEffect } from 'react'
import questions from '../data/questions';
import Question from '../components/Question';
import Result from '../components/Result';

const MainAppPage = () => {

  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const handleAnswer = (selected) => {
    if (selected === questions[current].answer) {
      setScore(score + 1);
    }

    const next = current + 1;
    if (next < questions.length) {
      setCurrent(next);
    } else {
      setFinished(true);
    }
  };


  return (
    <div className="p-4 text-center">
      <h1 className="text-2xl font-bold mb-4">Simple Quiz App</h1>
      {finished ? (
        <Result score={score} total={questions.length} />
      ) : (
        <Question
          data={questions[current]}
          onAnswer={handleAnswer}
          questionNumber={current + 1}
          total={questions.length}
        />
      )}
    </div>
  )
}

export default MainAppPage