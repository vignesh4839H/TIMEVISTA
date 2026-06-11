function Collections() {
  return (
    <section id="collections" className="collections">

      <h2 data-aos="fade-up">
        Our Collections
      </h2>

      <div className="collection-cards">

        <div
          className="card"
          data-aos="fade-right"
        >
          <img
            src="src/assets/watch1.jpg"
            alt=""
          />

          <h3>Luxury Watches</h3>
        </div>

        <div
          className="card"
          data-aos="zoom-in"
        >
          <img
            src="src/assets/watch2.jpg"
            alt=""
          />

          <h3>Smart watches</h3>
          
        </div>

        <div
          className="card"
          data-aos="fade-left"
        >
          <img
            src="src/assets/watch3.jpg"
            alt=""
          />

          <h3>Classic watches</h3>
        </div>

      </div>
    </section>
  );
}

export default Collections;