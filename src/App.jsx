import React from "react";
import ProductCard from "./components/ProductCard";

function App() {
  const products = [
    {
      image: "https://cdn-cf.ginx.tv/imgcdn/DVvHxbla3sNEbLAJd1HQOfgIDM0jy-tQHZRwArz1DMs/rs:fill:720:0:1/g:ce/aHR0cHM6Ly93d3cuZ2lueC50di91cGxvYWRzMi9kb3RhXzIvd2Vla2x5X3F1ZXN0cy9tZXRhZGF0YV9pbWcud2VicA",
      name: "The International 2022 Battle Pass Set",
      price: "899",
      description: "Exclusive TI 2022 cosmetic set.",
    },
    {
      image: "https://media.karousell.com/media/photos/products/2021/3/20/exalted_manifold_paradox_dota__1616248002_0dfde270_progressive.jpg",
      name: "Phantom Assassin - Manifold Paradox",
      price: "1200",
      description: "Arcana set with custom animations.",
    },
    {
      image: "https://th.bing.com/th/id/R.d6a9e19064070306b600abc6107b3ac6?rik=SFKJ5%2bhDa1qKwA&riu=http%3a%2f%2fcdn.dota2.com%2fapps%2fdota2%2fimages%2fblogfiles%2fblog_bflegacy.jpg&ehk=TeLHKeLzKymwHzdMxw0RU%2fI3ds6jPGGp92Zp9LTuEvc%3d&risl=&pid=ImgRaw&r=0",
      name: "Juggernaut - Bladeform Legacy",
      price: "999",
      description: "Arcana with custom effects and voice.",
    },
    {
      image: "https://media.karousell.com/media/photos/products/2017/07/23/invoker_art_set_for_sell_1500807038_8686076a.jpg",
      name: "Invoker - Dark Artistry",
      price: "1100",
      description: "Legendary Invoker set with custom spell effects.",
    },
    {
      image: "https://i.ytimg.com/vi/xEtiIhbu5mY/maxresdefault.jpg",
      name: "Pudge - Feast of Abscession",
      price: "1050",
      description: "Arcana set with hooks and unique style.",
    },
    {
      image: "https://images.bigbadtoystore.com/images/p/full/2024/10/8270004b-7005-4b55-a838-304697fade55.jpg",
      name: "Queen of Pain - Eminence of Ristul",
      price: "1150",
      description: "Arcana set with wings and unique voice lines.",
    },
  ];

  return (
    <div style={styles.container}>
      <h1 style={styles.header}>🎯 Dota 2 Set Marketplace</h1>
      <div style={styles.grid}>
        {products.map((product, index) => (
          <ProductCard
            key={index}
            image={product.image}
            name={product.name}
            price={product.price}
            description={product.description}
            onBuy={() => console.log(`Buying: ${product.name}`)}
          />
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    backgroundColor: "#0f0f0f",
    minHeight: "100vh",
    padding: "20px",
    color: "#fff",
  },
  header: {
    textAlign: "center",
    marginBottom: "20px",
    fontSize: "28px",
  },
  grid: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
  },
};

export default App;
