import React from "react";

function TourCard({ tour, onRemove }) {
  const { title, location, duration, price, rating, image, description, isFeatured } = tour;

  return (
    <article className="tour-card">
      <div className="tour-card__image-wrapper">
        <img src={image} alt={title} className="tour-card__image" />
        {isFeatured && <span className="tour-card__badge">Featured</span>}
      </div>

      <div className="tour-card__body">
        <header className="tour-card__header">
          <div>
            <h3 className="tour-card__title">{title}</h3>
            <p className="tour-card__location">{location}</p>
          </div>
          <div className="tour-card__price">
            <span className="tour-card__price-label">From</span>
            <span className="tour-card__price-value">${price}</span>
          </div>
        </header>

        <p className="tour-card__description">{description}</p>

        <footer className="tour-card__footer">
          <span className="tour-card__meta">{duration}</span>
          <span className="tour-card__meta tour-card__rating">⭐ {rating}</span>
          <button className="tour-card__remove" onClick={() => onRemove(tour.id)}>
            Remove
          </button>
        </footer>
      </div>
    </article>
  );
}

export default TourCard;

