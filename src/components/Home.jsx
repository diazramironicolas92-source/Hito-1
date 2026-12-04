import Header from "./Header";
import CardPizza from "./CardPizza";

const Home = () => {
  return (
    <>
      <Header />

      <main className="container my-4">
        <div className="row g-4">
          <div className="col-12 col-md-4">
            <CardPizza
              nombre="Napolitana"
              precio={5950}
              ingredientes={["mozzarella", "tomates", "jamon", "oregano"]}
              img="https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600"
            />
          </div>

          <div className="col-12 col-md-4">
            <CardPizza
              nombre="Española"
              precio={5750}
              ingredientes={["mozzarella", "gorgonzola", "parmesano", "provolone"]}
              img="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600"
            />
          </div>

          <div className="col-12 col-md-4">
            <CardPizza
              nombre="Pepperoni"
              precio={7450}
              ingredientes={["mozzarella", "pepperoni", "oregano"]}
              img="https://images.unsplash.com/photo-1628840042765-356cda07504e?w=600"
            />
          </div>
        </div>
      </main>
    </>
  );
};

export default Home;
