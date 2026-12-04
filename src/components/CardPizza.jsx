const CardPizza = ({
  nombre = "Pizza",
  precio = 0,
  ingredientes = [],
  img = "",
}) => {
  return (
    <div className="card pizza-card h-100 shadow-sm">
      <img src={img} className="card-img-top pizza-img" alt={`Pizza ${nombre}`} />

      <div className="card-body text-center">
        <h2 className="card-title h5">Pizza {nombre}</h2>
        <hr />

        <p className="text-secondary mb-2">Ingredientes:</p>
        <p className="pizza-ingredients">🧀 {ingredientes.join(", ")}</p>

        <hr />
        <h3 className="h5">Precio: ${precio.toLocaleString("es-AR")}</h3>

        <div className="d-flex justify-content-around mt-3">
          <button className="btn btn-outline-secondary btn-sm" type="button">
            Ver mas
          </button>
          <button className="btn btn-dark btn-sm" type="button">
            Añadir 🛒
          </button>
        </div>
      </div>
    </div>
  );
};

export default CardPizza;
