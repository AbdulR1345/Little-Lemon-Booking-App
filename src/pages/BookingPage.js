import { useReducer } from "react";
import Header from "../components/Header";
import Nav from "../components/Nav";
import BookingForm from "../components/BookingForm";
import Footer from "../components/Footer";
import { fetchAPI } from "../api";

const initializeTimes = () => {
  return fetchAPI(new Date().toISOString().split("T")[0]);
};

function updateTimes(state, action) {
  switch (action.type) {
    case "UPDATE_TIMES":
      return fetchAPI(action.date);
    default:
      return state;
  }
}

function BookingPage() {
  const [availableTimes, dispatch] = useReducer(
    updateTimes,
    [],
    initializeTimes
  );

  return (
    <>
      <Header />
      <Nav />
      <BookingForm
        availableTimes={availableTimes}
        dispatch={dispatch}
      />
      <Footer />
    </>
  );
}

export default BookingPage;