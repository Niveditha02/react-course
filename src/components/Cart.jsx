import {useDispatch, useSelector} from "react-redux";
import {clearCart} from "../utils/cartSlice";

const Cart = ()=>{
    const dispatch = useDispatch();
    const cartItems = useSelector((store)=>store.cart.items);

    return(
        <main className="mx-auto my-8 max-w-[850px] px-5">
            <div className="mb-6 flex items-center justify-between">
                <h1 className="text-2xl font-bold">Your Cart ({cartItems.length})</h1>
                {cartItems.length > 0 && (
                    <button
                        className="rounded bg-black px-4 py-2 text-white"
                        onClick={() => dispatch(clearCart())}
                    >
                        Clear cart
                    </button>
                )}
            </div>
            {cartItems.length === 0 ? (
                <p className="text-gray-600">Your cart is empty. Add items from a restaurant menu.</p>
            ) : (
                <ul className="space-y-4">
                    {cartItems.map((item, index) => {
                        const rawPrice = item?.price || item?.defaultPrice || 0;
                        const price = rawPrice > 1000 ? Math.round(rawPrice / 100) : rawPrice;

                        return (
                            <li
                                key={`${item?.id || item?.name || "cart-item"}-${index}`}
                                className="flex items-center gap-4 rounded-lg border border-gray-200 p-4"
                            >
                                <div>
                                    <h2 className="font-semibold">{item?.name || "Menu item"}</h2>
                                    <p className="mt-1 text-gray-700">₹{price}</p>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            )}
        </main>
    )
}

export default Cart;