import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { motion } from 'framer-motion'



function Product(){

    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [mainImage, setMainImage] = useState(null);

    useEffect(() => {
        fetch(`https://fakestoreapi.com/products/${id}`)
        .then((res) => res.json())
        .then((data) => {
        setProduct(data);});
}, [id]);   

    if (!product) return <p className="text-center mt-10">Loading...</p>;

    return(
        <div>

            <div className='pt-10 overflow-x-hidden md:hidden'>
                <h1 className="text-[2rem] md:text-[5rem] font-bold line-clamp-1">{product.title}</h1>
                <div>
                    <img src={product.image} alt={product.title} className="w-full rounded-md shadow-lg"/>
                    <hr />
                    <div>
                        <p className="text-[14px] w-[80vw] m-5">{product.description}</p>
                        <div className="flex items-center justify-between m-5">
                            <div className="flex items-center gap-3">
                                <p className="font-bold">Quantity:</p>
                                <motion.input whileHover={{ scale: 1.1 }} type="number"  className="bg-[#d63933] text-[#f3f5f3] p-1 rounded-md outline-none cursor-pointer w-[50vw] text-center" placeholder="0"/>
                            </div>
                            <motion.button whileHover={{ scale: 1.1 }} onClick={() => nav("/wishlist")} className="w-10 h-10 cursor-pointer flex items-center justify-center rounded-full bg-white border border-solid border-[rgba(0,0,0,0.1)]">
                                <i className="fa-solid fa-heart text-[#d63933]"></i>
                            </motion.button>
                        </div>
                        <p className="text-[20px] font-bold m-5 text-[#6b856d]">${product.price}</p>
                    </div>
                </div>
                <div className="flex justify-center">
                    <motion.button whileHover={{scale:1.1}} className="bg-[#d63933] text-[#f3f5f3] p-1 rounded-md outline-none cursor-pointer w-[70vw] mt-10">Add To Cart</motion.button>
                </div>
            </div>

            <div className='hidden md:inline'>
                <div className="overflow-x-hidden grid grid-cols-2 m-25">
                    <div >
                        <img src={product.image} alt={product.title} className="w-180 h-180 object-cover rounded-md shadow-lg"/>
                    </div>
                    <div>
                        <h1 className="m-5 text-[2rem] font-bold line-clamp-1 my-10">{product.title}</h1>
                        <div>
                            <p className="text-[14px] w-[30vw] m-5 my-10">{product.description}</p> 
                            <hr />
                        <div className="flex items-center justify-between m-5 my-10">
                            <div className="flex items-center gap-3">
                                <p className="font-bold">Quantity:</p>
                                <motion.input whileHover={{ scale: 1.1 }} type="number"  className="bg-[#d63933] text-[#f3f5f3] p-1 rounded-md outline-none cursor-pointer w-[20vw] text-center" placeholder="0"/>
                            </div>
                            <motion.button whileHover={{ scale: 1.1 }} onClick={() => nav("/wishlist")} className="w-10 h-10 cursor-pointer flex items-center justify-center rounded-full bg-white border border-solid border-[rgba(0,0,0,0.1)]">
                                <i className="fa-solid fa-heart text-[#d63933]"></i>
                            </motion.button>
                        </div>
                        <p className="text-[22px] font-bold m-5 text-[#6b856d] my-10">${product.price}</p>
                        </div>
                        <div className="flex justify-center">
                            <motion.button whileHover={{scale:1.1}} className="bg-[#d63933] text-[#f3f5f3] p-1 rounded-md outline-none cursor-pointer w-[40vw] mt-10">Add To Cart</motion.button>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default Product