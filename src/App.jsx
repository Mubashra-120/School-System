import React, { useEffect } from "react";
import "./App.css"; // make sure this file contains the CSS you had (or rename style.css -> App.css)

export default function App() {
  useEffect(() => {
    // Set current year
    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // Navbar scroll effect
    const nav = document.querySelector(".navbar");
    const onScroll = () => {
      if (window.scrollY > 60) nav.classList.add("scrolled");
      else nav.classList.remove("scrolled");
    };
    window.addEventListener("scroll", onScroll);
    onScroll();

    // Collapse nav on link click (mobile)
    const navLinks = document.querySelectorAll(".nav-link");
    const navCollapseEl = document.querySelector(".navbar-collapse");
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        if (navCollapseEl && navCollapseEl.classList.contains("show")) {
          new window.bootstrap.Collapse(navCollapseEl).toggle();
        }
      });
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      // remove nav link listeners
      navLinks.forEach((link) => {
        link.replaceWith(link.cloneNode(true));
      });
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    // HTML5 validation
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    // Show Bootstrap modal (requires bootstrap JS loaded via CDN in index.html)
    const modalEl = document.getElementById("thankYouModal");
    if (modalEl && window.bootstrap) {
      const bsModal = new window.bootstrap.Modal(modalEl);
      bsModal.show();
      setTimeout(() => {
        try {
          bsModal.hide();
        } catch (err) {
          // ignore
        }
      }, 4000);
    }

    form.reset();
  };

  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar navbar-expand-lg fixed-top">
        <div className="container">
          <a className="navbar-brand fw-bold" href="#">
            SmartRoots Academy
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navMenu"
            aria-controls="navMenu"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navMenu">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <a className="nav-link" href="#home">
                  Home
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#admission">
                  Admission
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#faculty">
                  Faculty
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#vision">
                  Vision
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#subjects">
                  Subjects
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <header id="home" className="hero-header">
        <div
          id="heroCarousel"
          className="carousel slide"
          data-bs-ride="carousel"
          data-bs-interval="5000"
        >
          <div className="carousel-indicators">
            <button
              type="button"
              data-bs-target="#heroCarousel"
              data-bs-slide-to="0"
              className="active"
              aria-current="true"
              aria-label="Slide 1"
            ></button>
            <button
              type="button"
              data-bs-target="#heroCarousel"
              data-bs-slide-to="1"
              aria-label="Slide 2"
            ></button>
            <button
              type="button"
              data-bs-target="#heroCarousel"
              data-bs-slide-to="2"
              aria-label="Slide 3"
            ></button>
          </div>

          <div className="carousel-inner">
            <div className="carousel-item active">
              <img
                src="/images/schl.jpg"
                className="d-block w-100"
                alt="school campus"
              />
              <div className="carousel-caption text-start">
                <h2 className="fw-bold">
                  Welcome to <span className="highlight">SmartRoots Academy</span>
                </h2>
                <p>
                  A place where curiosity meets excellence. Join a community
                  committed to learning and leadership.
                </p>
                <a className="btn btn-accent" href="#admission">
                  Apply Now
                </a>
              </div>
            </div>

            <div className="carousel-item">
              <img
                src="/images/teacher.jpg"
                className="d-block w-100"
                alt="students learning"
              />
              <div className="carousel-caption">
                <h2 className="fw-bold">Experienced Faculty</h2>
                <p>
                  Our teachers inspire — combining modern pedagogy with
                  real-world experience.
                </p>
                <a className="btn btn-outline-light" href="#faculty">
                  Meet the Faculty
                </a>
              </div>
            </div>

            <div className="carousel-item">
              <img
                src="/images/subjects.jpeg"
                className="d-block w-100"
                alt="SmartRoots holistic classroom"
              />
              <div className="carousel-caption text-end">
                <h2 className="fw-bold">Holistic Curriculum</h2>
                <p>
                  Balanced academics, co-curriculars, and values-based learning
                  for future-ready students.
                </p>
                <a className="btn btn-accent" href="#subjects">
                  View Subjects
                </a>
              </div>
            </div>
          </div>

          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#heroCarousel"
            data-bs-slide="prev"
          >
            <span
              className="carousel-control-prev-icon"
              aria-hidden="true"
            ></span>
            <span className="visually-hidden">Previous</span>
          </button>
          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#heroCarousel"
            data-bs-slide="next"
          >
            <span
              className="carousel-control-next-icon"
              aria-hidden="true"
            ></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </header>

      <main>
        {/* ADMISSION */}
        <section id="admission" className="bg-cream py-5">
          <div className="container">
            <div className="text-center mb-5">
              <h2 className="fw-bold text-charcoal mb-2">
                Admissions Open <span className="accent">2025</span>
              </h2>
              <p className="text-muted">
                Join <strong>SmartRoots Academy</strong> — where learning meets
                excellence and curiosity drives success.
              </p>
              <hr className="w-25 mx-auto" />
            </div>

            <div className="row g-5 align-items-center">
              <div className="col-lg-6">
                <h4 className="fw-semibold mb-3 text-charcoal">
                  Why Choose SmartRoots Academy?
                </h4>
                <p className="text-muted mb-4">
                  Our admissions process ensures that every student finds the
                  right academic environment to grow, learn, and lead.
                </p>

                <ul className="list-unstyled">
                  <li className="mb-2">
                    <i className="fa-solid fa-check-circle text-accent me-2"></i>
                    Streamlined online application
                  </li>
                  <li className="mb-2">
                    <i className="fa-solid fa-check-circle text-accent me-2"></i>
                    Expert, caring teachers
                  </li>
                  <li className="mb-2">
                    <i className="fa-solid fa-check-circle text-accent me-2"></i>
                    Merit-based scholarships
                  </li>
                  <li className="mb-2">
                    <i className="fa-solid fa-check-circle text-accent me-2"></i>
                    Inclusive environment
                  </li>
                </ul>

                <a
                  href="#admissionForm"
                  className="btn btn-accent px-4 py-2 fw-semibold mt-3"
                >
                  Start Your Application
                </a>
              </div>

              <div className="col-lg-6">
                <div className="card border-0 shadow-lg rounded-4">
                  <div className="card-body p-4">
                    <h5 className="text-center mb-4 fw-semibold text-charcoal">
                      Admission Form
                    </h5>

                    <form id="admissionForm" onSubmit={handleSubmit} noValidate>
                      <div className="row">
                        <div className="col-md-6 mb-3">
                          <label className="form-label">Full Name</label>
                          <input type="text" className="form-control" required />
                        </div>
                        <div className="col-md-6 mb-3">
                          <label className="form-label">Date of Birth</label>
                          <input type="date" className="form-control" required />
                        </div>
                      </div>

                      <div className="row">
                        <div className="col-md-6 mb-3">
                          <label className="form-label">Email</label>
                          <input
                            type="email"
                            className="form-control"
                            placeholder="you@example.com"
                            required
                          />
                        </div>
                        <div className="col-md-6 mb-3">
                          <label className="form-label">Phone</label>
                          <input
                            type="tel"
                            className="form-control"
                            placeholder="+92 300 0000000"
                            required
                          />
                        </div>
                      </div>

                      <div className="mb-3">
                        <label className="form-label">Grade</label>
                        <select className="form-select" defaultValue="" required>
                          <option disabled value="">
                            Choose Grade...
                          </option>
                          <option>KG</option>
                          <option>1</option>
                          <option>2</option>
                          <option>3</option>
                          <option>4</option>
                          <option>5</option>
                          <option>6</option>
                          <option>7</option>
                          <option>8</option>
                          <option>9</option>
                          <option>10</option>
                          <option>11</option>
                          <option>12</option>
                        </select>
                      </div>

                      <div className="mb-3">
                        <label className="form-label">Address</label>
                        <input type="text" className="form-control" required />
                      </div>

                      <div className="d-grid">
                        <button
                          type="submit"
                          className="btn btn-accent fw-semibold py-2"
                        >
                          Submit Application
                        </button>
                      </div>
                    </form>
                  </div>
                </div>

                <div
                  className="modal fade"
                  id="thankYouModal"
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                      <div className="modal-header border-0">
                        <h5 className="modal-title">Application Received</h5>
                        <button
                          type="button"
                          className="btn-close"
                          data-bs-dismiss="modal"
                          aria-label="Close"
                        ></button>
                      </div>
                      <div className="modal-body">
                        <p>
                          Thank you for applying. You will receive further
                          information via email.
                        </p>
                      </div>
                      <div className="modal-footer border-0">
                        <button
                          type="button"
                          className="btn btn-accent"
                          data-bs-dismiss="modal"
                        >
                          Close
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* FACULTY */}
        <section id="faculty" className="py-5">
          <div className="container">
            <div className="text-center mb-5">
              <h2 className="fw-bold text-charcoal mb-2">
                Meet Our <span className="text-accent">Faculty</span>
              </h2>
              <p className="text-muted">
                Our team of passionate educators inspires students to explore,
                innovate, and excel every day.
              </p>
              <hr className="w-25 mx-auto" />
            </div>

            <div className="row g-4 justify-content-center">
              <div className="col-md-6 col-lg-4">
                <div className="faculty-card h-100 position-relative">
                  <div className="faculty-ribbon">English</div>
                  <div className="faculty-body">
                    <img
                      src="/images/t1.png"
                      className="faculty-photo"
                      alt="Ayesha Khan"
                    />
                    <h5 className="faculty-name">Mrs. Ayesha Khan</h5>
                    <p className="faculty-subject">English Literature</p>
                    <p className="faculty-quote">
                      “I empower students to think critically and express ideas
                      with clarity.”
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-md-6 col-lg-4">
                <div className="faculty-card h-100 position-relative">
                  <div className="faculty-ribbon">Mathematics</div>
                  <div className="faculty-body">
                    <img
                      src="/images/t2.webp"
                      className="faculty-photo"
                      alt="Omar Siddiqui"
                    />
                    <h5 className="faculty-name">Mr. Omar Siddiqui</h5>
                    <p className="faculty-subject">Mathematics</p>
                    <p className="faculty-quote">
                      “Numbers tell a story — my goal is to help students love
                      that story.”
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-md-6 col-lg-4">
                <div className="faculty-card h-100 position-relative">
                  <div className="faculty-ribbon">Science</div>
                  <div className="faculty-body">
                    <img
                      src="/images/t3.jpg"
                      className="faculty-photo"
                      alt="Fatima Zubair"
                    />
                    <h5 className="faculty-name">Ms. Fatima Zubair</h5>
                    <p className="faculty-subject">Physics & Chemistry</p>
                    <p className="faculty-quote">
                      “Exploring the wonders of creation — one experiment at a
                      time.”
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-md-6 col-lg-4">
                <div className="faculty-card h-100 position-relative">
                  <div className="faculty-ribbon">Computer Science</div>
                  <div className="faculty-body">
                    <img
                      src="/images/te4.webp"
                      className="faculty-photo"
                      alt="Ali Rehman"
                    />
                    <h5 className="faculty-name">Mr. Ali Rehman</h5>
                    <p className="faculty-subject">Computer Science</p>
                    <p className="faculty-quote">
                      “I teach students to code, create, and innovate — the
                      language of the future.”
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-md-6 col-lg-4">
                <div className="faculty-card h-100 position-relative">
                  <div className="faculty-ribbon">History</div>
                  <div className="faculty-body">
                    <img
                      src="/images/t5.jpg"
                      className="faculty-photo"
                      alt="Sara Malik"
                    />
                    <h5 className="faculty-name">Mrs. Sara Malik</h5>
                    <p className="faculty-subject">History / Social Studies</p>
                    <p className="faculty-quote">
                      “Understanding the past builds wisdom for the future.”
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-md-6 col-lg-4">
                <div className="faculty-card h-100 position-relative">
                  <div className="faculty-ribbon">Sports</div>
                  <div className="faculty-body">
                    <img
                      src="/images/t6.webp"
                      className="faculty-photo"
                      alt="Bilal Ahmed"
                    />
                    <h5 className="faculty-name">Mr. Bilal Ahmed</h5>
                    <p className="faculty-subject">Physical Education</p>
                    <p className="faculty-quote">
                      “Discipline, teamwork, and fitness — building both body and
                      Character.”
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* VISION */}
        <section id="vision" className="py-5 bg-cream">
          <div className="container">
            <h2 className="fw-bold text-center text-charcoal mb-2">
              Our <span className="text-accent">Vision</span>
            </h2>
            <p className="text-center text-muted mb-4">
              At <strong>SmartRoots Academy</strong>, education is more than
              learning — it's transformation.
            </p>
            <hr className="w-25 mx-auto mb-5" />
            <p
              className="text-muted mx-auto"
              style={{
                maxWidth: 900,
                lineHeight: 1.9,
                fontSize: "1.05rem",
                textAlign: "justify",
                padding: "0 20px",
              }}
            >
              At <strong>SmartRoots Academy</strong>, our vision is to cultivate
              confident, compassionate, and forward-thinking learners who
              approach the world with curiosity and integrity. We aim to create
              an environment that nurtures both intellectual excellence and
              emotional intelligence — empowering students to lead with wisdom,
              creativity, and empathy.
              <br />
              <br />
              Our mission is to provide a balanced education that inspires
              innovation and builds resilience. We encourage every student to
              embrace challenges, think critically, and grow through
              collaboration and self-discovery.
              <br />
              <br />
              We envision a future where our students become thoughtful leaders,
              global citizens, and agents of positive change.
            </p>
          </div>
        </section>

        {/* SUBJECTS */}
        <section id="subjects" className="subjects-section py-5">
          <div className="container">
            <div className="text-center mb-5">
              <h2 className="fw-bold text-dark mb-2">
                Subjects <span className="text-success">Offered</span>
              </h2>
              <p className="text-muted">
                A comprehensive curriculum that cultivates academic excellence
                and creativity.
              </p>
              <hr className="w-25 mx-auto" />
            </div>

            <div className="row g-4">
              <div className="col-md-6 col-lg-4">
                <div className="subject-box">
                  <div className="subject-icon">
                    <i className="fa-solid fa-book-open"></i>
                  </div>
                  <h5>English</h5>
                  <p>
                    Language development, grammar, comprehension, and literature
                    that enhance communication and imagination.
                  </p>
                </div>
              </div>

              <div className="col-md-6 col-lg-4">
                <div className="subject-box">
                  <div className="subject-icon">
                    <i className="fa-solid fa-calculator"></i>
                  </div>
                  <h5>Mathematics</h5>
                  <p>
                    Problem-solving and logical reasoning skills through applied
                    learning and analytical exercises.
                  </p>
                </div>
              </div>

              <div className="col-md-6 col-lg-4">
                <div className="subject-box">
                  <div className="subject-icon">
                    <i className="fa-solid fa-flask"></i>
                  </div>
                  <h5>Science</h5>
                  <p>
                    Hands-on discovery in Physics, Chemistry, and Biology to
                    nurture curiosity and critical thinking.
                  </p>
                </div>
              </div>

              <div className="col-md-6 col-lg-4">
                <div className="subject-box">
                  <div className="subject-icon">
                    <i className="fa-solid fa-laptop-code"></i>
                  </div>
                  <h5>Computer Science</h5>
                  <p>
                    Building digital fluency, coding skills, and technological
                    awareness for the modern era.
                  </p>
                </div>
              </div>

              <div className="col-md-6 col-lg-4">
                <div className="subject-box">
                  <div className="subject-icon">
                    <i className="fa-solid fa-globe"></i>
                  </div>
                  <h5>Social Studies</h5>
                  <p>
                    Exploring culture, history, and geography to shape
                    responsible, informed global citizens.
                  </p>
                </div>
              </div>

              <div className="col-md-6 col-lg-4">
                <div className="subject-box">
                  <div className="subject-icon">
                    <i className="fa-solid fa-dumbbell"></i>
                  </div>
                  <h5>Physical Education</h5>
                  <p>
                    Fostering teamwork, discipline, and fitness through
                    structured sports and physical training.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer>
        <div className="container">
          <div className="row gy-4">
            <div className="col-md-6">
              <h5 className="text-white">SmartRoots Academy</h5>
              <p className="text-white small">
                Excellence in education. Inspiring future leaders.
              </p>
              <p className="small">
                <i className="fa-solid fa-location-dot me-2"></i>H-Block, Lahore,
                Pakistan
              </p>
              <p className="small">
                <i className="fa-solid fa-envelope me-2"></i>
                info@smartroots-academy.edu
              </p>
              <p className="small">
                <i className="fa-solid fa-phone me-2"></i>+92 300 0000000
              </p>
            </div>

            <div className="col-md-3">
              <h6 className="text-white">Quick Links</h6>
              <ul className="list-unstyled small">
                <li>
                  <a href="#admission" className="footer-link ">
                    Admission
                  </a>
                </li>
                <li>
                  <a href="#faculty" className="footer-link">Faculty</a>
                </li>
                <li>
                  <a href="#vision" className="footer-link">Vision</a>
                </li>
                <li>
                  <a href="#subjects" className="footer-link">Subjects</a>
                </li>
              </ul>
            </div>

            <div className="col-md-3">
              <h6 className="text-white">Follow Us</h6>
              <p>
                <a className="btn btn-sm btn-outline-light rounded-circle me-1" href="#"><i className="fab fa-facebook-f"></i></a>
                <a className="btn btn-sm btn-outline-light rounded-circle me-1" href="#"><i className="fab fa-twitter"></i></a>
                <a className="btn btn-sm btn-outline-light rounded-circle me-1" href="#"><i className="fab fa-instagram"></i></a>
                <a className="btn btn-sm btn-outline-light rounded-circle" href="#"><i className="fab fa-linkedin-in"></i></a>
              </p>
            </div>
          </div>

          <hr className="my-4" />

          <div className="text-center small">
            &copy; <span id="year"></span> SmartRoots Academy — All rights reserved.
          </div>
        </div>
      </footer>
    </>
  );
}
