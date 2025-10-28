import React from "react";

const MovieCard = ({ movie }) => {
  return (
    <div style={styles.card}>
      <img src={movie.posterURL} alt={movie.title} style={styles.image} />
      <h3>{movie.title}</h3>
      <p>{movie.description}</p>
      <p>⭐ {movie.rating}</p>
    </div>
  );
};

const styles = {
  card: {
    border: "1px solid #ccc",
    borderRadius: "8px",
    padding: "10px",
    width: "200px",
    textAlign: "center",
    backgroundColor: "#f8f8f8",
  },
  image: {
    width: "100%",
    borderRadius: "6px",
  },
};

export default MovieCard;
