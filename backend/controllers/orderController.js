const db = require('../config/db');

// PLACE ORDER
const placeOrder = (req, res) => {
  const user_id = req.user.id;

  // Step 1: Get all cart items for this user
  const cartQuery = `
    SELECT cart.product_id, cart.quantity, products.price
    FROM cart
    JOIN products ON cart.product_id = products.id
    WHERE cart.user_id = ?
  `;

  db.query(cartQuery, [user_id], (err, cartItems) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    if (cartItems.length === 0) return res.status(400).json({ message: 'Cart is empty' });

    // Step 2: Calculate total amount
    const totalAmount = cartItems.reduce((sum, item) => {
      return sum + item.price * item.quantity;
    }, 0);

    // Step 3: Create order
    const orderQuery = 'INSERT INTO orders (user_id, total_amount) VALUES (?, ?)';
    db.query(orderQuery, [user_id, totalAmount], (err, orderResult) => {
      if (err) return res.status(500).json({ message: 'Error creating order' });

      const order_id = orderResult.insertId;

      // Step 4: Insert order items
      const orderItems = cartItems.map(item => [
        order_id,
        item.product_id,
        item.quantity,
        item.price
      ]);

      const orderItemsQuery = 'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES ?';
      db.query(orderItemsQuery, [orderItems], (err) => {
        if (err) return res.status(500).json({ message: 'Error saving order items' });

        // Step 5: Clear the cart
        const clearCartQuery = 'DELETE FROM cart WHERE user_id = ?';
        db.query(clearCartQuery, [user_id], (err) => {
          if (err) return res.status(500).json({ message: 'Error clearing cart' });

          res.status(201).json({
            message: 'Order placed successfully',
            order_id: order_id,
            total_amount: totalAmount
          });
        });
      });
    });
  });
};

// GET all orders of logged in user
const getOrders = (req, res) => {
  const user_id = req.user.id;

  const query = `
    SELECT orders.id AS order_id, orders.total_amount, orders.status, orders.created_at,
    order_items.quantity, order_items.price,
    products.name AS product_name
    FROM orders
    JOIN order_items ON orders.id = order_items.order_id
    JOIN products ON order_items.product_id = products.id
    WHERE orders.user_id = ?
    ORDER BY orders.created_at DESC
  `;

  db.query(query, [user_id], (err, results) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    res.status(200).json(results);
  });
};

module.exports = { placeOrder, getOrders };