import { getWishlistItems } from "../assets/wishlist";
import { useEffect, useState } from "react";

function Favourites() {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        const ids = getWishlistItems();

        const load = async () => {
            const fetched = await Promise.all(
                ids.map(async ({ id }) => {
                    return await fetch(`https://fakestoreapi.com/products/${id}`)
                        .then(r => r.json());
                })
            );

            setProducts(fetched);
        };

        load();
    }, []);

    return (
        <section className="mt-10 px-4">
            <h1 className="text-left font-bold text-[2rem] ml-[210px]">Favourites </h1>
            <div className="container mx-auto w-full max-w-[90%] sm:max-w-[90%] md:max-w-[80%] lg:max-w-[80%]">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 overflow-hidden my-10">
                    {products.map((item) => (
                        <div key={item.id} className="bg-white rounded-sm shadow-md p-3 cursor-pointer ">
                                <div>
                                    <img src={item.image} alt={item.title} className="h-[130px] w-[300px] md:h-67 md:w-full object-cover rounded-md shadow-md" />
                                </div>  
                                <div>
                                    <h3 className="font-semibold text-sm mt-2 line-clamp-1">{item.title}</h3>
                                    <p className="text-sm font-bold mt-1">${item.price}</p>
                                    <p className="text-[#828386] text-xs line-clamp-2">{item.description}</p>
                                </div>
                            </div>
                        
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Favourites