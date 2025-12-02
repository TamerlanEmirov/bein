import React from "react";

export default function BadgeList({ tags = [], isMultiple }) {
  if (!tags || !tags.length) return null;

  // If isMultiple == 1, render as list of badges
  if (isMultiple === 1 || isMultiple === "1") {
    return (
      <div className="badges">
        {tags.map((t, i) => (
          <span key={i} className="badge">
            {t.name}
          </span>
        ))}
      </div>
    );
  }

  // otherwise render single label
  return <div className="single-badge">{tags[0].name}</div>;
}
