import React from 'react'
import { data } from './Data'

function Footer() {
  return (
    <>
    <div className="py-5 bg-dark text-light">
  <div className="container">

    <div className="row g-4">

      {/* About / Contact */}
      <div className="col-lg-6">

        <h4 className="fw-bold text-warning mb-3">
          Contact Us
        </h4>

        <p className="text-light small mb-4">
          {data.footer.about}
        </p>

        <ul className="list-unstyled small">

          <li className="mb-2">
            📧 {data.footer.email}
          </li>

          <li className="mb-2">
            📞 {data.footer.phone}
          </li>

          <li className="mb-2">
            📍 {data.footer.address}
          </li>

        </ul>

      </div>

      {/* Social Links */}
      <div className="col-lg-6 text-lg-end">

        <h4 className="fw-bold text-warning mb-3">
          Follow Us
        </h4>

        <div className="d-flex flex-column gap-2 align-items-lg-end">

          <a href={data.footer.socialLinks.facebook}
             className="text-light text-decoration-none">
            📘 Facebook
          </a>

          <a href={data.footer.socialLinks.instagram}
             className="text-light text-decoration-none">
            📸 Instagram
          </a>

          <a href={data.footer.socialLinks.youtube}
             className="text-light text-decoration-none">
            ▶️ YouTube
          </a>

          <a href={data.footer.socialLinks.twitter}
             className="text-light text-decoration-none">
            🐦 Twitter
          </a>

        </div>

      </div>

    </div>

    <hr className="border-secondary mt-4" />

    <div className="text-center small text-secondary">
      © {new Date().getFullYear()} Nepal Daily News. All rights reserved.
    </div>

  </div>
</div>
    </>
  )
}

export default Footer
