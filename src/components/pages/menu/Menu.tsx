import { useEffect, useState } from "react";
import "./Menu.scss";
import { api_key, INewtask, IResponse } from "../admin/Admin";
import axios from "axios";

const Menu = () => {
  const [product, setProduct] = useState<IResponse | null>(null);

  const getProduct = async () => {
    let { data } = await axios.get<IResponse>(api_key);
    setProduct(data);
  };


  const addToOrders = (product: INewtask) => {
  let saved = JSON.parse(localStorage.getItem("orders") || "[]");
  saved.push(product);
  localStorage.setItem("orders", JSON.stringify(saved));
  alert(`${product.name} added to orders!`);
};


 

  useEffect(() => {
    getProduct();
  }, []);

  return (
    <div id="menu">
      <div className="container">
        <center>
          <h1>Menu</h1>
        </center>
        <div className="menu">
          {product?.data.map((el) => (
            <div key={el._id} className="menu--nav">
              <img src={el.url} alt={el.name} />
              <div className="card">
                <span>
                  <h2>{el.name}</h2>
                  <h3>{el.number} сом</h3>
                </span>
                <button onClick={()=> addToOrders(el)}>to order</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Menu;
