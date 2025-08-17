import { Route, Routes } from "react-router-dom";
import Footer from "./components/layout/footer/Footer";
import Header from "./components/layout/header/Header";
import Menu from "./components/pages/menu/Menu";
import Admin from "./components/pages/admin/Admin";
import Orders from "./components/pages/orders/Orders";
import { ReactElement } from "react";

function App() {
  interface IRouter {
    id: number;
    path: string;
    element: ReactElement;
  }
  const routers: IRouter[] = [
    {
      id: 1,
      path: "/",
      element: <Menu />,
    },
    {
      id: 3,
      path: "/orders",
      element: <Orders />,
    },
    {
      id: 3,
      path: "/admin",
      element: <Admin />,
    },
  ];
  return (
    <div className="app">
      <Header />
      <Routes>
        {routers.map((el) => (
          <Route key={el.id} path={el.path} element={el.element} />
        ))}
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
