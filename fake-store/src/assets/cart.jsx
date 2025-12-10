

let items = []; 


export const addToCart = (id, quantity = 1) => {
    const existing = items.find(item => item.id === id);

    if (existing) {
        existing.qty += quantity;
    } else {
        items.push({ id, qty: quantity }); 
    }
};

export const removeFromCart = (id) => {
    items = items.filter(item => item.id !== id);
};

export const updateQuantity = (id, quantity) => {
    const item = items.find(i => i.id === id);
    if (item) item.qty = quantity;
};

export const getCartItems = () => {
    return items;
};
