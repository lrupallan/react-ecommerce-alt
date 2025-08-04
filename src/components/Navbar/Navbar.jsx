import React from "react";
import CartWidget from "../CartWidget/CartWidget";
import estilos from "./navbar.module.css";
import { Link, NavLink } from "react-router-dom";
import { useEffect, useState } from "react";

const Navbar = (props) => {
  const [categories, setCategories] = useState([])

  useEffect(() => {
    // Mock de categorías
    const mockCategories = [
      { id: 'perros', name: 'Camperas', route: 'perros' },
      { id: 'viejitos', name: 'Sweaters', route: 'viejitos' },
      { id: 'gatos', name: 'Pantalones', route: 'gatos' },
    ];
    setCategories(mockCategories);
  }, []);

  return (
    <nav className={props.isFooter ? estilos.nav : estilos.footer}>
      <Link to="/">37080</Link>
      <ul>
        {props.isFooter ? (
          <>
            {categories.map((cat) => (
              <NavLink className={estilos.links} key={cat.id} to={`/category/${cat.route}`}>
                {cat.name}
              </NavLink>
            ))}
          </>
        ) : (
          "Footer"
        )}
      </ul>

      <Link to="/cart">
        <CartWidget />
      </Link>
    </nav>
  );
};


export default Navbar;
