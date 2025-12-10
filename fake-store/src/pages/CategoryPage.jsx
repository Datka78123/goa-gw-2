import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { motion } from "framer-motion";
import LocationBar from "../components/LocationBar"


export default function CategoryPage({language}) {
    const { category } = useParams()
    const [data, setData] = useState([])
    const [cat, setCat] = useState(category)


    useEffect(() => {
        fetch(`https://fakestoreapi.com/products/category/${cat}`)
            .then(res => res.json())
            .then(data => setData(data))
    }, [cat])

    return (
        <>
            <LocationBar title={category} language={language} />

            <section className="mt-10 px-4">
                <div className="container mx-auto w-full max-w-[90%] sm:max-w-[90%] md:max-w-[80%] lg:max-w-[80%]">

                    <div className="w-full relative border border-solid border-[rgba(0,0,0,0.1)] mb-10 px-6 py-6 rounded-lg">
                        <h1 className="fira-caps font-bold underline decoration-2 decoration-amber-600">filter</h1>

                        <form className="mt-3 flex gap-5">
                            <div className="flex flex-row-reverse gap-3">
                                <label htmlFor="Men's Clothing" className="fira-caps font-bold text-sm">{language === true ? "კაცის ტანსაცმელი" : "Men's Clothing"}</label>
                                <input type="checkbox" name="Men's Clothing" id="Men's Clothing" onClick={() => setCat("men's clothing")} />
                            </div>

                            <div className="flex flex-row-reverse gap-3">
                                <label htmlFor="Women's Clothing" className="fira-caps font-bold text-sm">{language === true ? "ქალის ტანსაცმელი" : "Women's Clothing"}</label>
                                <input type="checkbox" name="Women's Clothing" id="Women's Clothing" onClick={() => setCat("women's clothing")} />
                            </div>

                            <div className="flex flex-row-reverse gap-3">
                                <label htmlFor="Electronics" className="fira-caps font-bold text-sm">{language === true ? "ელექტრონიკა" : "Electronics"}</label>
                                <input type="checkbox" name="Electronics" id="Electronics" onClick={() => setCat("electronics")} />
                            </div>

                            <div className="flex flex-row-reverse gap-3">
                                <label htmlFor="Jewelery" className="fira-caps font-bold text-sm">{language === true ? "სამკაულები" : "Jewelery"}</label>
                                <input type="checkbox" name="Jewelery" id="Jewelery" onClick={() => setCat("jewelery")} />
                            </div>
                        </form>
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                        {data.map((item, i) => (
                            <motion.div whileHover={{ scale: 1.1, }} key={i} className="bg-white rounded-lg shadow-md p-3 cursor-pointer">
                                <img src={item.image} alt={item.title} className="h-[50px] w-[300px] md:h-67 md:w-full object-cover rounded-md" />
                                <h3 className="font-semibold text-sm mt-2 line-clamp-2">{item.title}</h3>
                                <p className="text-[#828386] text-xs line-clamp-2">{item.description}</p>
                                <p className="text-sm font-bold mt-1">${item.price}</p>
                            </motion.div>
                        ))}
                    </div>

                </div>
            </section>
        </>
    )
}