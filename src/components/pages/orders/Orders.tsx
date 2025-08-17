import { useEffect, useState } from "react";
import "./Orders.scss";
import { IResponse } from "../admin/Admin";

export interface IOrder {
  _id: string;
  name: string;
  url: string;
  number: number;
  quantity: number;
}

const Orders = () => {
  const [orders, setOrders] = useState<IResponse[]>([]);

  useEffect(() => {
    const data: IOrder[] = JSON.parse(localStorage.getItem("orders") || "[]");
    setOrders(data);
  }, []);

  const deleteOrder = (id: string) => {
    const saved = JSON.parse(localStorage.getItem("orders") || "[]");
    const filtered = saved.filter((el: any) => el._id !== id);
    localStorage.setItem("orders", JSON.stringify(filtered));
    setOrders(filtered);
  };

  const increaseQuantity = (_id: string) => {
    const updated = orders.map((el) => {
      if (el._id === _id) return { ...el, quantity: el.quantity + 1 };
      return el;
    });
    setOrders(updated);
    localStorage.setItem("orders", JSON.stringify(updated));
  };

  const decreaseQuantity = (_id: string) => {
    const updated = orders.map((el) => {
      if (el._id === _id && el.quantity > 1)
        return { ...el, quantity: el.quantity - 1 };
      return el;
    });
    setOrders(updated);
    localStorage.setItem("orders", JSON.stringify(updated));
  };

  return (
    <div id="orders">
      <div className="container">
        <h1>MY ORDERS</h1>
        <div className="orders">
          {orders?.map((el) => (
            <div key={el._id} className="orders--nav">
              <img src={el?.url} alt={el.name} />
              <div className="orders--nav__card">
                <h2>{el.name}</h2>
                <h3>{el.number}$</h3>
              </div>
              <div className="orders--nav__price">
                <h2 onClick={() => deleteOrder(el._id)}>delete order</h2>
                <div className="orders--nav__price--quantity">
                  <button onClick={() => decreaseQuantity(el._id)}>-</button>
                  <h1>{el.quantity}</h1>
                  <button onClick={() => increaseQuantity(el._id)}>+</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Orders;
