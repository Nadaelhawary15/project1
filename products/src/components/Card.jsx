function Card({ product }) {
  const { sku, name, price, image, tags } = product;

  return (
    <article className="card">
      <div className="card__frame">
        <img src={image} alt={name} loading="lazy" />
        <span className="card__sku">{sku}</span>
      </div>

      <div className="card__body">
        <h3 className="card__name">{name}</h3>

        <div className="card__tags">
          {tags.map((tag) => (
            <span key={tag} className="card__tag">
              {tag}
            </span>
          ))}
        </div>

        <div className="card__footer">
          <span className="card__price">
            <span>$</span>
            {price.toFixed(2)}
          </span>
        </div>
      </div>
    </article>
  );
}

export default Card;