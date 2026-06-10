import React from "react";
import Frontend from "../layout/Frontend";

function Contact({ data }) {
  return (
    <Frontend>
    <div className="py-5 bg-light">
      <div className="container">

        {/* Title */}
        <h2 className="fw-bold mb-4 border-start border-4 border-warning ps-3">
          Contact Us
        </h2>

        <div className="row g-4">

          {/* Left - Contact Info */}
          <div className="col-lg-5">

            <div className="card border-0 shadow-sm rounded-4 p-4 h-100">

              <h5 className="fw-bold mb-3">Get in Touch</h5>

              <p className="text-muted">
                We are always ready to hear from you. Send us your feedback, news tips, or questions.
              </p>

              <hr />

              <p className="mb-2">📧 {data.footer.email}</p>
              <p className="mb-2">📞 {data.footer.phone}</p>
              <p className="mb-2">📍 {data.footer.address}</p>

            </div>

          </div>

          {/* Right - Contact Form */}
          <div className="col-lg-7">

            <div className="card border-0 shadow-sm rounded-4 p-4">

              <h5 className="fw-bold mb-3">Send Message</h5>

              <form>

                <div className="mb-3">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Your Name"
                  />
                </div>

                <div className="mb-3">
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Your Email"
                  />
                </div>

                <div className="mb-3">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Subject"
                  />
                </div>

                <div className="mb-3">
                  <textarea
                    className="form-control"
                    rows="5"
                    placeholder="Your Message"
                  ></textarea>
                </div>

                <button className="btn btn-warning fw-semibold px-4">
                  Send Message
                </button>

              </form>

            </div>

          </div>

        </div>

      </div>
    </div>
    </Frontend>
  );
}

export default Contact;