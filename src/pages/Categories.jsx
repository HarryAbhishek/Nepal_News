import React from "react";
import { useParams } from "react-router-dom";
import { data } from "../component/Data";
import Frontend from "../layout/Frontend";

function Categories() {
  let { cid } = useParams();

  let filter = [
    ...data.topStories,
    ...data.latestNews,
    ...data.categories
  ].filter(a => a.category === cid);

  return (
    <Frontend>
      <div className="container py-4">

        <h2 className="mb-4">{cid} News</h2>

        <div className="row g-4">
          {filter.map(a => (
            <div className="col-lg-4" key={a.id}>
              <div className="card border-0 shadow-sm h-100">
                <img src={a.image} className="w-100" />
                <div className="p-3">
                  <h6>{a.title}</h6>
                  <small className="text-muted">{a.date}</small>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </Frontend>
  );
}

export default Categories;
