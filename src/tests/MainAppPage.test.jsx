import { render, screen, fireEvent } from "@testing-library/react";
import MainAppPage from "../pages/MainAppPage";

test("runs through all 10 quiz questions and shows the correct result", () => {
  render(<MainAppPage />);

  // Correct answers in order
  const correctAnswers = [
    "Hyper Text Markup Language", // Q1
    "CSS",                        // Q2
    "<script>",                   // Q3
    "Cascading Style Sheets",     // Q4
    "React",                      // Q5
    "<style>",                    // Q6
    "Netscape",                   // Q7
    "alert('Hello World')",       // Q8
    "style",                      // Q9
    "const",                      // Q10
  ];

  // Click through all correct answers
  for (const answer of correctAnswers) {
    const optionButton = screen.getByText(answer);
    fireEvent.click(optionButton);
  }

  // Final checks
  expect(screen.getByText("Quiz Completed 🎉")).toBeInTheDocument();
  expect(screen.getByText("You scored 10 out of 10")).toBeInTheDocument();
});
