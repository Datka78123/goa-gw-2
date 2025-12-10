import { useState } from "react";


const [cart,setCart] = useState([])

const handleAddToCart = (product, quantity) => {
    setCart(prev => {
    const existing = prev.find(item => item.id === product.id);

    if (existing) {
        return prev.map(item =>
        item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
    }

    return [...prev, { ...product, quantity }];
    });
};