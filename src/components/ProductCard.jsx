import React, { useState } from "react";
import BadgeList from "./BadgeList";

export default function ProductCard({ product }) {
  const [open, setOpen] = useState(false);
  return (
    <article className="card">
      <div className="card-body">
        <h3 className="card-title">{product.name}</h3>
        <p className="muted">{product.category}</p>

        <BadgeList tags={product.tags} isMultiple={product.isMultiple} />

        <div className="card-footer">
          <strong>{product.price ? `$${product.price}` : "Free"}</strong>
          <button className="btn" onClick={() => setOpen(true)}>
            Details
          </button>
        </div>

        {open && (
          <div className="modal" role="dialog" aria-modal="true">
            <div className="modal-inner">
              <h4>{product.name}</h4>
              <p>Category: {product.category}</p>
              <p>Price: {product.price ? `$${product.price}` : "Free"}</p>
              <button className="btn ghost" onClick={() => setOpen(false)}>
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
