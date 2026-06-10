import React from 'react'
import Frontend from '../layout/Frontend'
import { data } from '../component/Data'

function Home() {
  return (
    <Frontend>
<nav className="py-5 bg-light">
  <div className="container">

    {/* Header */}
    <div className="d-flex justify-content-between align-items-center mb-4">
      <h2 className="fw-bold text-dark border-start border-4 border-warning ps-3 mb-0">
        Main News
      </h2>

      <button className="btn btn-warning fw-semibold rounded-pill px-4">
        View All
      </button>
    </div>

    <div className="row g-4">

      {/* LEFT SIDE - Top Stories */}
      <div className="col-lg-9">

        <div className="row g-4">

          {data.topStories.map((a) => (
            <div className="col-lg-12" key={a.id}>

              <div className="card border-0 shadow-sm h-100 rounded-4 overflow-hidden">

                {/* Image */}
                <div className="overflow-hidden">
                  <img
                    src={a.image}
                    alt={a.title}
                    className="w-100"
                    style={{
                      height: "220px",
                      objectFit: "cover"
                    }}
                  />
                </div>

                {/* Content */}
                <div className="card-body">
                  <span className="badge bg-warning text-dark mb-2">
                    {a.category}
                  </span>

                  <h5 className="fw-bold">
                    {a.title}
                  </h5>

                  <p className="text-muted small mb-0">
                    {a.description}
                  </p>
                </div>

                {/* Footer */}
                <div className="card-footer bg-white border-0 d-flex justify-content-between">
                  <small className="text-muted">By {a.author}</small>
                  <small className="text-muted">{a.date}</small>
                </div>

              </div>

            </div>
          ))}

        </div>

      </div>

      {/* RIGHT SIDE - Latest News */}
      <div className="col-lg-3">
            <h3>Latest News</h3>
        <div className="d-flex flex-column gap-3">

          {data.latestNews.map((a) => (
            <div
              className="card border-0 shadow-sm rounded-4 overflow-hidden"
              key={a.id}
            >

              <img
                src={a.image}
                alt={a.title}
                className="w-100"
                style={{
                  height: "110px",
                  objectFit: "cover"
                }}
              />

              <div className="p-3">
                <span className="badge bg-danger mb-2">
                  {a.category}
                </span>

                <h6 className="fw-bold mb-1">
                  {a.title}
                </h6>

                <small className="text-muted">
                  {a.date}
                </small>
              </div>

            </div>
          ))}

        </div>

      </div>

    </div>
  </div>
</nav>
<section className="py-5 bg-light">
  <div className="container">
    
    <div className="d-flex justify-content-between align-items-center mb-4">
      <h2 className="fw-bold mb-0">News Categories</h2>

      <button className="btn btn-danger rounded-pill px-4">
        View All
      </button>
    </div>

    <div className="row g-4">
      {data.categories.slice(0, 4).map((a) => (
        <div className="col-lg-3 col-md-6" key={a.id}>
          
          <div className="card border-0 shadow-sm rounded-4 overflow-hidden h-100 category-card">

            <div className="position-relative">
              <img
                className="w-100"
                style={{
                  height: "220px",
                  objectFit: "cover",
                }}
                src={a.image}
                alt={a.name}
              />

              <div
                className="position-absolute top-0 start-0 w-100 h-100"
                style={{
                  background:
                    "linear-gradient(to top, rgba(0,0,0,0.7), rgba(0,0,0,0.1))",
                }}
              ></div>

              <span className="position-absolute bottom-0 start-0 text-white fw-bold fs-4 p-3">
                {a.name}
              </span>
            </div>

            <div className="card-body text-center">
              <button className="btn btn-outline-dark rounded-pill px-4">
                Explore News
              </button>
            </div>

          </div>

        </div>
      ))}
    </div>
  </div>
</section>
    </Frontend>
  )
}

export default Home
