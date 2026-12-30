import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';
import './CartItem.css';

const CartItem = ({ onContinueShopping }) => {

    const cart = useSelector(state => state.cart.items);
    const dispatch = useDispatch();

    // Calculate total cost of all items
    const calculateTotalAmount = () => {
        return cart.reduce((total, item) => {
            const price = parseFloat(item.cost.toString().replace('$', ''));
            return total + price * item.quantity;
        }, 0);
    };

    // Continue shopping
    const handleContinueShopping = (e) => {
        onContinueShopping(e);
    };

    // Checkout
    const handleCheckout = () => {
        alert('Functionality to be added for future reference');
    };

    // Increase quantity
    const handleIncrement = (item) => {
        dispatch(updateQuantity({
            name: item.name,
            quantity: item.quantity + 1
        }));
    };

    // Decrease quantity
    const handleDecrement = (item) => {
        if (item.quantity > 1) {
            dispatch(updateQuantity({
                name: item.name,
                quantity: item.quantity - 1
            }));
        } else {
            dispatch(removeItem(item.name));
        }
    };

    // Remove item
    const handleRemove = (item) => {
        dispatch(removeItem(item.name));
    };

    return (
        <div className="cart-container">

            <h2 className="total_cart_amount">Total Cart Amount: ${calculateTotalAmount().toFixed(2)}</h2>

            {cart.length === 0 ? (
                <h3>Your cart is empty</h3>
            ) : (

                <div className="cart-items">

                    {cart.map((item) => {

                        const price = parseFloat(
                            item.cost.toString().replace('$', '')
                        );

                        const subtotal = price * item.quantity;

                        return (
                            <div className="cart-item" key={item.name}>

                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="cart-item-image"
                                />

                                <div className="cart-item-details">

                                    <h3 className="cart-item-name">{item.name}</h3>

                                    <p className="cart-item-cost">Unit Price: ${price.toFixed(2)}</p>

                                    <p className="cart-item-total">
                                        Subtotal: ${subtotal.toFixed(2)}
                                    </p>

                                    <div className="cart-item-quantity">

                                        <button
                                            className="cart-item-button cart-item-button-dec"
                                            onClick={() => handleDecrement(item)}
                                        >
                                            -
                                        </button>

                                        <span className="cart-item-quantity-value">{item.quantity}</span>

                                        <button
                                            className="cart-item-button cart-item-button-inc"
                                            onClick={() => handleIncrement(item)}
                                        >
                                            +
                                        </button>

                                    </div>

                                    <button
                                        className="cart-item-delete"
                                        onClick={() => handleRemove(item)}
                                    >
                                        Delete
                                    </button>

                                </div>

                            </div>
                        );
                    })}

                </div>
            )}

            <div className="cart-buttons">

                <button className="continue_shopping_btn get-started-button1" onClick={handleContinueShopping}>
                    Continue Shopping
                </button>

                <button className="get-started-button1" onClick={handleCheckout}>
                    Checkout
                </button>

            </div>

        </div>
    );
};

export default CartItem;