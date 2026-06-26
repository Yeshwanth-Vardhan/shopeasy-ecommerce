const db = require('../config/db');

// ADD to cart
const addToCart = (req, res) => {
  const { product_id, quantity } = req.body;
  const user_id = req.user.id;

  const checkQuery = 'SELECT * FROM cart WHERE user_id = ? AND product_id = ?';
  db.query(checkQuery, [user_id, product_id], (err, results) => {
    if (err) return res.status(500).json({ message: 'Database error' });

    if (results.length > 0) {
      const updateQuery = 'UPDATE cart SET quantity = quantity + ? WHERE user_id = ? AND product_id = ?';
      db.query(updateQuery, [quantity, user_id, product_id], (err) => {
        if (err) return res.status(500).json({ message: 'Error updating cart' });
        res.status(200).json({ message: 'Cart updated successfully' });
      });
    } else {
      const insertQuery = 'INSERT INTO cart (user_id, product_id, quantity) VALUES (?, ?, ?)';
      db.query(insertQuery, [user_id, product_id, quantity], (err) => {
        if (err) return res.status(500).json({ message: 'Error adding to cart' });
        res.status(201).json({ message: 'Product added to cart' });
      });
    }
  });
};

// GET cart items
const getCart = (req, res) => {
  const user_id = req.user.id;
  const query = `
    SELECT cart.id, products.name, products.price, products.image_url, cart.quantity,
    (products.price * cart.quantity) AS total
    FROM cart
    JOIN products ON cart.product_id = products.id
    WHERE cart.user_id = ?
  `;
  db.query(query, [user_id], (err, results) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    res.status(200).json(results);
  });
};

// REMOVE from cart
const removeFromCart = (req, res) => {
  const { id } = req.params;
  const user_id = req.user.id;

  const query = 'DELETE FROM cart WHERE id = ? AND user_id = ?';
  db.query(query, [id, user_id], (err) => {
    if (err) return res.status(500).json({ message: 'Error removing from cart' });
    res.status(200).json({ message: 'Item removed from cart' });
  });
};

module.exports = { addToCart, getCart, removeFromCart };