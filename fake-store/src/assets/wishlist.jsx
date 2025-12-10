let wishlist = []; 


export const addToWishlist = (id) => {
    const exists = wishlist.find(item => item.id === id);

    if (!exists) {
        wishlist.push({ id });
    }
};

export const removeFromWishlist = (id) => {
    wishlist = wishlist.filter(item => item.id !== id);
};

export const getWishlistItems = () => {
    return wishlist;
};
