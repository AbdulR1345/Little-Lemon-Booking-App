import Header from "./Header";
import Nav from "./Nav";
import Footer from "./Footer";

function ConfirmedBooking() {
  return (
    <>
      <Header />
      <Nav />

      <div className="confirmation">
        <h1>🎉 Reservation Confirmed!</h1>

        <p>
          Thank you for choosing Little Lemon.
        </p>

        <p>
          We look forward to serving you.
        </p>
      </div>

      <Footer />
    </>
  );
}

export default ConfirmedBooking;