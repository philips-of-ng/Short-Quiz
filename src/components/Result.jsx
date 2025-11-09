import React from "react";

export default function Result({ score, total }) {
  return (
    <div>
      <h2 className="text-xl font-bold">Quiz Completed 🎉</h2>
      <p className="mt-2">
        You scored {score} out of {total}
      </p>
    </div>
  );
}
