import { getCartItems } from "../assets/cart";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import { useNavigate } from "react-router-dom";

export default function Cart() {
    const [products, setProducts] = useState([]);
    const [appear, setAppear] = useState(false);

    const nav = useNavigate();

    useEffect(() => {
        const idsWithQty = getCartItems();

        const loadProducts = async () => {
            const fetched = await Promise.all(
                idsWithQty.map(async ({ id, qty }) => {
                    const data = await fetch(`https://fakestoreapi.com/products/${id}`)
                        .then(r => r.json());
                    setAppear(true)
                    return { ...data, qty }; 
                })
            );

            setProducts(fetched);2
        };

        loadProducts();
    }, []);

    return (
        
        <section className="mt-10 px-4">
            <h1 className="text-left font-bold text-[2rem] ml-[210px]">Cart </h1>
            <div className="container mx-auto w-full max-w-[90%] sm:max-w-[90%] md:max-w-[80%] lg:max-w-[80%]">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 overflow-hidden">
                    {products.map((item) => (
                        <div key={item.id} className="bg-white rounded-sm shadow-md p-3 cursor-pointer ">
                                <div>
                                    <img src={item.image} alt={item.title} className="h-[130px] w-[300px] md:h-67 md:w-full object-cover rounded-md shadow-md" />
                                </div>  
                                <div>
                                    <h3 className="font-semibold text-sm mt-2 line-clamp-1">{item.title}</h3>
                                    <p className="text-sm font-bold mt-1">${item.price}</p>
                                    <p className="text-[#828386] text-xs line-clamp-2">{item.description}</p>
                                    <p className="font-bold text-blue-500">Quantity: {item.qty}</p>
                                </div>
                            </div>
                        
                    ))}
                </div>
                <div className="flex justify-center">
                    {appear ?<motion.button onClick={()=>nav('/cashout')} whileHover={{scale:1.1}} className="bg-green-600 text-white mt-10 px-4 py-3 text-[1.3rem] rounded-md font-bold cursor-pointer">order all</motion.button>: ''}
                </div>
            </div>
        </section>
    );
}
