import { useState } from "react";
import { createContext } from "react";
import axios from 'axios';
import { useEffect } from "react";
import { fetchFoodList } from "../service/foodService";
import { addToCart, getCartData, removeQtyFromCart } from "../service/cartService";

export const StoreContext =  createContext(null);

export const StoreContextProvider = (props) =>{

    const [foodList, setFoodList] = useState([]);
    const [quantities, setQuantities] = useState({});
    const[token, setToken] = useState("");

    //========add to cart increase or decrease qty======

    const increaseQty = async (foodId) =>{
        setQuantities((prev) => ({...prev, [foodId]: (prev[foodId] || 0)+1}));
        await addToCart(foodId,token);   
        }


    const decreaseQty =async (foodId) =>{ 
        setQuantities((prev) => ({...prev,[foodId]: prev[foodId] > 0 ? prev[foodId] - 1 : 0})); 
        await removeQtyFromCart(foodId,token);   
        };


    const  removeFromCart = (foodId) =>{
        setQuantities((prevQuantities) =>{

           const updatedQuantities =  {...prevQuantities};
           delete updatedQuantities[foodId];
            return updatedQuantities;
        })
    }


    //====Remove add to cart item after reload page======

    const loadCardData =async (token) =>{
       const items =  await getCartData(token);      
      setQuantities(items);
     }

       

    useEffect(()=>{
         async function loadData (){    
            const data =  await fetchFoodList();
            setFoodList(data);

             //=====if user login then after reload it save====
        if(localStorage.getItem('token')){
            setToken(localStorage.getItem('token'));
           await loadCardData(localStorage.getItem("token"));

        }
    }
       
        loadData();

    },[]);

    //====Access it any where====

    const contextValue = {  
        foodList,
        increaseQty,
        decreaseQty,
        quantities,
        removeFromCart,
        token,
        setToken,
        setQuantities,
        loadCardData,
    };

    return(
        <StoreContext.Provider value={contextValue}>
            {props.children}
        </StoreContext.Provider>
    )
}