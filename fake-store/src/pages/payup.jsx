import { getCartItems } from "../assets/cart";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

function CashoutPage() {
    const [products, setProducts] = useState([]);
    const [total, setTotal] = useState(0);

    useEffect(() => {
        const idsWithQty = getCartItems();

        const loadProducts = async () => {
            const fetched = await Promise.all(
                idsWithQty.map(async ({ id, qty }) => {
                    const data = await fetch(`https://fakestoreapi.com/products/${id}`).then(r => r.json());
                    return { ...data, qty };
                })
            );

            setProducts(fetched);

            const totalPrice = fetched.reduce((sum, p) => sum + p.price * p.qty, 0);
            setTotal(totalPrice);
        };

        loadProducts();
    }, []);

    return (
        <div className="p-4 max-w-lg mx-auto">
            <h1 className="text-2xl font-bold mb-4">Cashout</h1>

            {products.map(p => (
                <div key={p.id} className="flex justify-between my-2">
                    <span>{p.title} x {p.qty}</span>
                    <span>${(p.price * p.qty).toFixed(2)}</span>
                </div>
            ))}

            <hr className="my-2" />

            <div className="flex justify-between font-bold">
                <span>Total:</span>
                <span>${total.toFixed(2)}</span>
            </div>

            <motion.button whileHover={{scale:1.1}} className="cursor-pointer mt-4 w-full bg-green-600 text-white py-2 rounded-lg">Pay Now</motion.button>
        </div>
    );
}

export default CashoutPage