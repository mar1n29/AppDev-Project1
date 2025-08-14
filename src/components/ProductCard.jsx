import React from "react";

function ProductCard({ image, name, price, description, onBuy }) {
  return (
    <div style={styles.card}>
      <img src={image} alt={name} style={styles.image} />
      <h2 style={styles.title}>{name}</h2>
      <p style={styles.price}>₱{price}</p>
      <p style={styles.desc}>{description}</p>
      <button style={styles.button} onClick={onBuy}>
        Buy Now
      </button>
    </div>
  );
}

const styles = {
  card: {
    width: "250px",
    padding: "15px",
    margin: "15px",
    backgroundColor: "#1b1b1b",
    borderRadius: "12px",
    color: "#fff",
    boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
    textAlign: "center",
  },
  image: {
    width: "100%",
    borderRadius: "8px",
    marginBottom: "10px",
  },
  title: {
    fontSize: "18px",
    margin: "10px 0 5px",
  },
  price: {
    color: "#ffcc00",
    fontWeight: "bold",
  },
  desc: {
    fontSize: "14px",
    marginBottom: "15px",
    color: "#ccc",
  },
  button: {
    backgroundColor: "#e74c3c",
    color: "#fff",
    padding: "8px 15px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

export default ProductCard;
