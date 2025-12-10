import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";

import { addToCart } from "../assets/cart";
import { addToWishlist } from "../assets/wishlist";


function Row({ title, category, language }) {
    const nav = useNavigate()
    const [products, setProducts] = useState([])

    useEffect(() => {
        fetch(`https://fakestoreapi.com/products/category/${category}`)
            .then((res) => res.json())
            .then((data) => setProducts(data.slice(0, 4)));
    }, [category]);

    return (
        <section className="mt-10 px-4">
            <div className="container mx-auto w-full max-w-[90%] sm:max-w-[90%] md:max-w-[80%] lg:max-w-[80%]">
                <div className="relative w-full flex items-center justify-between mb-3">
                    <h2 className="text-2xl font-bold fira-caps">{title}</h2>
                    <button className="fira font-bold text-sm cursor-pointer" onClick={() => nav(`/category/${category}`)}>{language === true ? "მეტის ნახვა" : "View More"}</button>
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 overflow-hidden">
                    {products.map((item) => (
                        <div key={item.id} className="bg-white rounded-sm shadow-md p-3 cursor-pointer ">
                            <Link to={`/product/${item.id}`} key={item.id}>
                                <div>
                                    <img src={item.image} alt={item.title} className="h-[130px] w-[300px] md:h-67 md:w-full object-cover rounded-md shadow-md" />
                                </div>  
                            </Link>
                                <div>
                                    <h3 className="font-semibold text-sm mt-2 line-clamp-1">{item.title}</h3>
                                    <p className="text-sm font-bold mt-1">${item.price}</p>
                                    <p className="text-[#828386] text-xs line-clamp-2">{item.description}</p>
                                    <Link to={`/product/${item.id}`} key={item.id}><motion.p whileHover={{scale:1.1}} className="font-bold text-blue-500 cursor pointer">wiew more</motion.p></Link>
                                </div>

                                <div className="mt-2 py-1">
                                    <motion.button onClick={() => {addToWishlist(item.id);}}  whileHover={{scale:1.1}} className="cursor-pointer flex items-center bg-[#e1905e] px-2 py-1 m-1 rounded-lg text-[#FFF]">add to favourites <FaHeart className="text-red-600 mx-1"/></motion.button>
                                    <motion.button onClick={() => {addToCart(item.id);}} whileHover={{scale:1.1}} className="cursor-pointer flex items-center bg-[#d75550] px-2 py-1 m-1 rounded-lg text-[#FFF]">add to cart <FaShoppingCart className="mx-1"/></motion.button>
                                </div>
                            </div>
                        
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Row