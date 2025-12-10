import { useState } from "react"
import { useNavigate,Link } from "react-router-dom"
import { IoMenu } from "react-icons/io5";
import { motion } from "framer-motion";

import { FaShoppingCart } from "react-icons/fa";
import { AiFillHeart } from "react-icons/ai";
import { RiMoneyDollarCircleLine } from "react-icons/ri";


function Header1(){

    const [open,setOpen] = useState()
    const nav = useNavigate()

    return(
        <div className='text-[#FFF]'>


            <nav className="lg:hidden py-2 bg-[#383e55]">
                <div className="flex justify-around items-center">
                    <div className="m-1">
                        <h1 className="font-bold text-[1.3rem] cursor-pointer"
                        onClick={()=>nav('/')}>Fake <span className="text-[#e1905e]">Store</span></h1>
                    </div>
                    <div className="m-1 z-">
                        <input className="border border-[#92928d] outline-none px-2 py-1 rounded-full w-[50vw] md:w-[70vw] z-50 relative" type="text" placeholder="search" />
                    </div>
                    <div className="m-1">
                        <motion.div
                        className="cursor-pointer z-50 relative" whileHover={{scale:1.1}} 
                        onClick={() => setOpen(!open)}><IoMenu size={30} />
                        </motion.div>
                        <div className="relative z-40">
                            <div className={`fixed top-0 right-0 w-2/3 h-[40vh] bg-[#383e55] transform transition-transform duration-300 ${
                                open ? "translate-x-0" : "translate-x-full"}`}>
                                <ul className="grid grid-cols-1 gap-7 justify-items-center text-white font-bold text-lg mt-20">
                                    <div className="flex gap-4 text-2xl">
                                        <motion.li whileHover={{scale:1.1}}><Link to={'/wishlist'}><AiFillHeart /></Link></motion.li>
                                        <motion.li whileHover={{scale:1.1}}><Link to={'/cart'}><FaShoppingCart /></Link></motion.li>
                                        <motion.li whileHover={{scale:1.1}}><Link to={'/cashout'}><RiMoneyDollarCircleLine /></Link></motion.li>
                                    </div>
                                    <motion.li whileHover={{scale:1.1}} onClick={() => setOpen(false)}><Link to={'/'}>Home</Link></motion.li>
                                    <motion.li whileHover={{scale:1.1}} onClick={() => setOpen(false)}><Link to={'/signup'}>Sign up</Link></motion.li>
                                    <motion.li whileHover={{scale:1.1}} onClick={() => setOpen(false)}><Link to={'/login'}>Log in</Link></motion.li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>


            <nav className="hidden lg:block bg-[#383e55] py-2">
                <div className="flex justify-around items-center">
                    <div className="m-1">
                        <h1 className="font-bold text-[1.6rem] cursor-pointer"
                        onClick={()=>nav('/')}>Fake <span className="text-[#e1905e]">Store</span></h1>
                    </div>
                    <div className="m-1 ">
                        <input className="border border-[#92928d] outline-none px-2 py-1 rounded-full w-[50vw]" type="text" placeholder="search" />
                    </div>
                    <div>
                        <ul className="flex gap-7 justify-items-center font-bold text-lg">
                            <div className="flex gap-4 text-2xl">
                                <motion.li whileHover={{scale:1.1}}><Link to={'/wishlist'}><AiFillHeart /></Link></motion.li>
                                <motion.li whileHover={{scale:1.1}}><Link to={'/cart'}><FaShoppingCart /></Link></motion.li>
                                <motion.li whileHover={{scale:1.1}}><Link to={'/cashout'}><RiMoneyDollarCircleLine /></Link></motion.li>
                            </div>
                            <motion.li whileHover={{scale:1.1}}><Link to={'/'}>Home</Link></motion.li>
                            <motion.li whileHover={{scale:1.1}}><Link to={'/signup'}>Sign up</Link></motion.li>
                            <motion.li whileHover={{scale:1.1}}><Link to={'/login'}>Log in</Link></motion.li>
                        </ul>
                    </div>
                </div>
            </nav>


        </div>
    )
}

export default Header1