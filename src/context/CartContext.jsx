import { createContext, useEffect, useMemo, useState } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {

    const [initialProducts, setInitialProducts] = useState([]);

    const [cart, setCart] = useState(() => {
        const storedCart = localStorage.getItem("cart");
        return storedCart ? JSON.parse(storedCart) : [];
    });

    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cart));
    }, [cart]);

    useEffect(() => {
        (async () => {
            try {
                // Get recipes (for food details)
                const recipesRes = await fetch('https://dummyjson.com/recipes/?limit=50');
                const recipesData = await recipesRes.json();

                // Get products (for prices)
                const productsRes = await fetch('https://dummyjson.com/products/?limit=50');
                const productsData = await productsRes.json();

                // Combine them
                const dishesWithPrices = recipesData.recipes.map((recipe, index) => ({
                    ...recipe,
                    price: productsData.products[index]?.price || 9.99
                }));

                setInitialProducts(dishesWithPrices);
            } catch (error) {
                console.error('Error fetching:', error);
            }
        })();
    }, []);

    const addToCart = (product) => {
        setCart((prevCart) => {
            const existingItem = prevCart.find((item) => item.id === product.id);
            if (existingItem) {
                return prevCart.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item,
                );
            } else {
                return [...prevCart, { ...product, quantity: 1 }];
            }
        });
    };

    const removeFromCart = (productId, removeAll = false) => {
        setCart((prevCart) => {
            const existingItem = prevCart.find((item) => item.id === productId);

            if (!existingItem) return prevCart;

            if (removeAll || existingItem.quantity === 1) {
                return prevCart.filter((item) => item.id !== productId);
            } else {
                return prevCart.map((item) =>
                    item.id === productId
                        ? { ...item, quantity: item.quantity - 1 }
                        : item,
                );
            }
        });
    };

    const clearCart = () => {
        setCart([]);
        localStorage.removeItem("cart");
    };

    // Number of different items in cart (ignores quantity)
    const cartItemsCount = useMemo(
        () => cart.length,
        [cart]
    );

    const cartCount = useMemo(
        () => cart.reduce((total, item) => total + item.quantity, 0),
        [cart],
    );

    const cartTotal = useMemo(
        () => cart.reduce((total, item) => total + item.price * item.quantity, 0),
        [cart],
    );

    const deliveryCharge = cart.length === 0 ? 0 : cartTotal >= 100 ? 0 : 7;

    const estimatedTotal = cartTotal + deliveryCharge;

    return (
        <CartContext.Provider value={{ initialProducts, addToCart, removeFromCart, clearCart, cartItemsCount, cartCount, cartTotal, cart, deliveryCharge, estimatedTotal }}>
            {children}
        </CartContext.Provider>
    )
}