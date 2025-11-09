import React from 'react'

const Question = ({ data, onAnswer, questionNumber, total }) => {
  return (
    <div>
      <p className="font-semibold mb-2">
        Question {questionNumber} of {total}
      </p>
      <h2 className="text-xl mb-4">{data.question}</h2>
      <div className="flex flex-col gap-2">
        {data.options.map((option, index) => (
          <button
            key={index}
            onClick={() => onAnswer(option)}
            className="p-2 border rounded hover:bg-blue-100"
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  )
}

export default Question