import { Link } from "react-router-dom";

export default function Cart({ cartItems, setCartItems }) {
  function increaseItem(id) {
    setCartItems((previousItems) =>
      previousItems.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  }

  function decreaseItem(id) {
    setCartItems((previousItems) =>
      previousItems.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity - 1) }
          : item,
      ),
    );
  }

  function removeItem(id) {
    setCartItems((previousItems) =>
      previousItems.filter((item) => item.id !== id),
    );
  }

  return (
    <main className="cart container" id="main">
      <h1>Your cart</h1>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {cartItems.map((i) => (
            <div className="cart-row" key={i.id}>
              <img src={i.imageUrl} alt="" />
              <span className="cart-title">{i.title}</span>
              <span className="cart-artist">{i.artist}</span>
              <span className="cart-row-price">
                €{(i.quantity * i.price).toFixed(2)}
              </span>
              <div className="cart-quantity">
                <button
                  aria-label={`Decrease quantity of ${i.title}`}
                  onClick={() => decreaseItem(i.id)}
                >
                  -
                </button>
                <span>{i.quantity}</span>
                <button
                  aria-label={`Increase quantity of ${i.title}`}
                  onClick={() => increaseItem(i.id)}
                >
                  +
                </button>
                <button
                  type="button"
                  className="cart-remove"
                  aria-label={`Remove ${i.title} from cart`}
                  onClick={() => removeItem(i.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
          <Link className="checkout-button" to="/checkout">
            Proceed to checkout
          </Link>
        </>
      )}
    </main>
  );
}
