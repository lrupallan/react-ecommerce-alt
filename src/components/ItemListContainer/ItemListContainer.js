import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import ItemList from '../ItemList/ItemList';
import estilos from '../ItemListContainer/itemListContainer.module.css';
import { products as mockProducts } from '../../mock/products';
import ClipLoader from "react-spinners/ClipLoader";

const ItemListContainer = (props) => {
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const {categoryName} = useParams();
  
  useEffect(() => {
    setIsLoading(true);
    // Simular fetch con setTimeout
    setTimeout(() => {
      let filteredProducts = categoryName
        ? mockProducts.filter((prod) => prod.category === categoryName)
        : mockProducts;
      setItems(filteredProducts);
      setIsLoading(false);
    }, 1000); // Simula un delay de 1 segundo
  }, [categoryName]);
  
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignContent: 'space-evenly'}}>
      {isLoading ? (
         <ClipLoader 
         color='aquamarine' 
         size={150}/>
      ) : (
        <>
         <h2 style={{display: 'inline-block'}}className={estilos.saludo}>{props.saludo}</h2>
         <ItemList items={items} style={{display: 'grid'}}className={estilos.items}/>
        
        </>
      )}
      
    </div>
  )
}

export default ItemListContainer;