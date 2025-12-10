import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { motion } from 'framer-motion'

import { FaShoppingCart } from "react-icons/fa";
import { AiFillHeart } from "react-icons/ai";

import { addToCart } from "../assets/cart";
import { addToWishlist } from "../assets/wishlist";


function Detail(){

    const { id } = useParams();
    const [product, setProduct] = useState(null);


    useEffect(() => {
        fetch(`https://fakestoreapi.com/products/${id}`)
        .then((res) => res.json())
        .then((data) => {
        setProduct(data);});
    }, [id]);  

    if (!product) return <p></p>;

    return(
        <div>

            <div className="md:hidden">
                <div className="grid justify-center">
                    <img src={product.image} alt={product.title} className="bg-[#ebe7e7] p-2 h-120 rounded-sm"/>
                </div>
                <div className="ml-14">
                    <h1 className="text-[2rem] font-bold line-clamp-1">{product.title}</h1>
                    <p className="text-[20px] font-bold">${product.price}</p>
                    <p className="text-[14px] w-[80vw]">{product.description}</p>
                    <div className="flex mt-2">
                        <button className="w-50 font-bold p-3 px-4 border mr-8 cursor-pointer flex items-center"><span className="mx-auto">Add to wishlist</span><AiFillHeart/></button>
                        <button className="w-50 font-bold p-3 px-4 bg-black text-white cursor-pointer flex items-center"><span className="mx-auto">Add to cart</span><FaShoppingCart/></button>
                    </div>
                </div>
            </div>

            <div className="hidden md:inline lg:hidden">
                <div className="grid grid-cols-2 gap-10">
                    <div>
                        <img src={product.image} alt={product.title} className="bg-[#ebe7e7] p-2 h-120 rounded-sm"/>
                    </div>
                    <div>
                        <h1 className="text-[2.4rem] font-bold line-clamp-1">{product.title}</h1>
                        <p className="text-[30px] font-semibold">${product.price}</p>
                        <p className="text-[14px] w-[40vw]">{product.description}</p>
                        <div className="flex justify-around mt-10">
                            <motion.button whileHover={{scale:1.1}} className="w-42 font-bold p-3 px-4 border cursor-pointer flex items-center"><span className="mx-auto">Add to wishlist</span><AiFillHeart/></motion.button>
                            <motion.button whileHover={{scale:1.1}} className="w-40 font-bold p-3 px-4 bg-black text-white cursor-pointer flex items-center"><span className="mx-auto">Add to cart</span><FaShoppingCart/></motion.button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="hidden lg:inline">
                <div className="flex justify-around my-20">
                    <div>
                        <img src={product.image} alt={product.title} className="bg-[#ebe7e7] p-2 h-120 rounded-sm"/>
                    </div>
                    <div>
                        <h1 className="text-[2.4rem] font-bold w-[40vw]">{product.title}</h1>
                        <p className="text-[30px] font-semibold">${product.price}</p>
                        <p className="text-[14px] w-[40vw]">{product.description}</p>
                        <hr className='my-6'/>
                        <div className="flex justify-around mt-10">
                            <motion.button onClick={addToWishlist(product.id)} whileHover={{scale:1.1}} className="w-42 font-bold p-3 px-4 border cursor-pointer flex items-center"><span className="mx-auto">Add to wishlist</span><AiFillHeart/></motion.button>
                            <motion.button onClick={addToCart(product.id)} whileHover={{scale:1.1}} className="w-40 font-bold p-3 px-4 bg-black text-white cursor-pointer flex items-center"><span className="mx-auto">Add to cart</span><FaShoppingCart/></motion.button>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default Detail