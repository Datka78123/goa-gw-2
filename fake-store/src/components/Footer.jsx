import { motion } from 'framer-motion'
import { Link } from 'react-router-dom';

function Footer({ language }) {

    return(
        <footer className='overflow-x-hidden bg-linear-to-r from-gray-100 to-gray-200'>
            <div className='flex items-center flex-col md:flex-row justify-around gap-20 mt-10'>
                <div className='grid grid-cols-2 md:grid-cols-1 gap-8'>
                <div>
                    <h1 className='text-[30px] font-bold'>Fake Store</h1>
                    <p className='text-[#d63933]'>Shop smart. Live classy.</p>
                </div>
                <div className='w-[150px]'>
                    <h3 className='text-[20px] font-bold fira-caps'>{language === true ? "ჩვენ შესახებ" : "About Us"}</h3>
                    <p className='text-[10px] fira'>{language === true ? "თქვენი საყვარელი ადგილი მოდური არჩევანისთვის, ახალი სტილისა და ხელსაყრელი შეთავაზებებისთვის." : "Your go-to spot for trendy picks, fresh styles, and smooth deals."}</p>
                </div>
            </div>
            <div className='flex gap-12'>
                <div>
                    <h1 className='my-3 font-bold text-[18px] fira-caps'>{language === true ? "კატეგორიები" : "Categories"}</h1>
                    <ul className='list-disc pl-5 marker:text-[#9ca09d]'>
                        <li><motion.h1 whileHover={{scale:1.1}} className='cursor-pointer fira-caps font-bold'>{language === true ? "კაცის ტანსაცმელი" : "Men's Clothing"}</motion.h1></li>
                        <li><motion.h1 whileHover={{scale:1.1}} className='cursor-pointer fira-caps font-bold' href="#">{language === true ? "ქალის ტანსაცმელი" : "Women's Clothing"}</motion.h1></li>
                        <li><motion.h1 whileHover={{scale:1.1}} className='cursor-pointer fira-caps font-bold' href="#">{language === true ? "ელექტრონიკა" : "Electronics"}</motion.h1></li>
                        <li><motion.h1 whileHover={{scale:1.1}} className='cursor-pointer fira-caps font-bold' href="#">{language === true ? "სამკაულები" : "Jewelery"}</motion.h1></li>
                    </ul>
                </div>
                <div>
                    <h1 className='my-3 font-bold text-[18px] fira-caps'>{language === true ? "ლოკაციები" : "Locations"}</h1>
                    <ul className='list-disc pl-5 marker:text-[#9ca09d]'>
                        <li>New York, NY</li>
                        <li>Los Angeles, CA</li>
                        <li>Chicago, IL</li>
                        <li>Houston, TX</li>
                    </ul>
                </div>
                <div>
                    <h1 className='my-3 font-bold text-[18px] fira-caps'>{language === true ? "კონტაქტი" : "Contact us"}</h1>
                    <div className='grid grid-cols-1 gap-4 pt-2'>
                        <div>
                            <h2 className='text-[16px] font-bold fira-caps'>{language === true ? "ნომერი" : "Call"}:</h2>
                            <p className='font-bold text-[14px]'>+0123 456 789 00</p>
                        </div>
                        <div>
                            <h2 className='text-[16px] font-bold fira-caps'>{language === true ? "ელ.ფოსტა" : "Gmail"}:</h2>
                            <p className='font-bold text-[14px]'>FakeStore@gmail.com</p>
                        </div>
                    </div>
                </div>
            </div>
            </div>
            <div className='mt-5 text-[#FFF] bg-[#383e55] text-[15px] w-screen flex justify-around py-3'>
                <div className='flex gap-5'>
                    <Link to={'/'}><motion.h1 whileHover={{scale:1.1}} className='cursor-pointer fira-caps font-bold'>{language === true ? "მთავარი" : "Home"}</motion.h1></Link>
                    <h1 className='text-[#d63933]'>|</h1>
                    <Link to={'/wishlist'}><motion.h1 whileHover={{scale:1.1}} className='cursor-pointer fira-caps font-bold'>{language === true ? "ფავორიტები" : "Favourites"}</motion.h1></Link>
                    <h1 className='text-[#d63933]'>|</h1>
                    <Link to={'/cart'}><motion.h1 whileHover={{scale:1.1}} className='cursor-pointer fira-caps font-bold'>{language === true ? "კალათა" : "Cart"} </motion.h1></Link>
                </div>
                <p>© 2025 FakeStore. All rights reserved.</p>
            </div>
        </footer>
    )
}

export default Footer
