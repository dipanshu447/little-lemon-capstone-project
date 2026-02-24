import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders booking form heading", () => {
  render(<App />);
  const heading = screen.getByText(/Little Lemon Table Reservation/i);
  expect(heading).toBeInTheDocument();
});