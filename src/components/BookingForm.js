import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchAPI, submitAPI } from "../api";

function BookingForm() {
  const navigate = useNavigate();

  const today = new Date().toISOString().split("T")[0];

  const [formData, setFormData] = useState({
    date: today,
    time: "17:00",
    guests: 1,
    occasion: "Birthday",
  });

  const [errors, setErrors] = useState({});

  const [availableTimes, setAvailableTimes] = useState(fetchAPI(today));

  function validate() {
    let newErrors = {};

    if (!formData.date) {
      newErrors.date = "Please select a date.";
    }

    if (!formData.time) {
      newErrors.time = "Please select a time.";
    }

    if (formData.guests < 1 || formData.guests > 10) {
      newErrors.guests = "Guests must be between 1 and 10.";
    }

    if (!formData.occasion) {
      newErrors.occasion = "Please select an occasion.";
    }

    return newErrors;
  }

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    if (name === "date") {
      setAvailableTimes(fetchAPI(value));
    }
  }

  function handleSubmit(e) {
    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (submitAPI(formData)) {
      navigate("/confirmed");
    }
  }

  return (
    <div className="booking-container">
      <h2>Reserve a Table</h2>

      <form className="booking-form" onSubmit={handleSubmit}>

        <label htmlFor="date">Choose Date</label>

        <input
          id="date"
          name="date"
          type="date"
          value={formData.date}
          min={today}
          onChange={handleChange}
        />

        {errors.date && <span className="error">{errors.date}</span>}

        <label htmlFor="time">Choose Time</label>

        <select
          id="time"
          name="time"
          value={formData.time}
          onChange={handleChange}
        >
          {availableTimes.map((time) => (
            <option key={time}>{time}</option>
          ))}
        </select>

        {errors.time && <span className="error">{errors.time}</span>}

        <label htmlFor="guests">Guests</label>

        <input
          id="guests"
          name="guests"
          type="number"
          min="1"
          max="10"
          value={formData.guests}
          onChange={handleChange}
        />

        {errors.guests && (
          <span className="error">{errors.guests}</span>
        )}

        <label htmlFor="occasion">Occasion</label>

        <select
          id="occasion"
          name="occasion"
          value={formData.occasion}
          onChange={handleChange}
        >
          <option>Birthday</option>
          <option>Anniversary</option>
          <option>Business</option>
          <option>Other</option>
        </select>

        {errors.occasion && (
          <span className="error">{errors.occasion}</span>
        )}

        <button type="submit">
          Reserve Table
        </button>

      </form>
    </div>
  );
}

export default BookingForm;