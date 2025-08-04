import React, {useState, useEffect} from 'react';
import ItemDetail from '../ItemDetail/ItemDetail';
import {products} from '../../mock/products';
import estilos from '../ItemDetailContainer/itemDetailContainer.module.css';
import { useParams } from 'react-router-dom';
// ...existing code...

const ItemDetailContainer = () => {
  const [item, setItem] = useState({});
  const {idProd} = useParams();
  
  useEffect(() => {
    // Simular fetch con setTimeout y buscar el producto por id
    setTimeout(() => {
      const found = products.find((prod) => prod.id === Number(idProd));
      setItem(found || {});
    }, 500);
  }, [idProd]);
  return (
    <div className={estilos.mainContainer}>
      <ItemDetail key={item.idProd} item={item}/>
    </div>
  )
}

export default ItemDetailContainer