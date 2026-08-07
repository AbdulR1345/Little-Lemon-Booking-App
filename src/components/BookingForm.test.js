import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import BookingForm from "./BookingForm";

const mockDispatch = jest.fn();

const mockTimes = ["17:00", "18:00", "19:00"];

test("renders booking form heading", () => {
  render(
    <MemoryRouter>
      <BookingForm
        availableTimes={mockTimes}
        dispatch={mockDispatch}
      />
    </MemoryRouter>
  );

  expect(screen.getByText(/Reserve a Table/i)).toBeInTheDocument();
});