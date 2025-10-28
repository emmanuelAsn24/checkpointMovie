import React, { useState } from "react";

const AddMovie = ({ onAdd }) => {
  const [newMovie, setNewMovie] = useState({
    title: "",
    description: "",
    posterURL: "",
    rating: 0,
  });

  const handleChange = (e) => {
    setNewMovie({ ...newMovie, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(newMovie);
    setNewMovie({ title: "", description: "", posterURL: "", rating: 0 });
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <input name="title" placeholder="Titre" onChange={handleChange} value={newMovie.title} />
      <input name="description" placeholder="Description" onChange={handleChange} value={newMovie.description} />
      <input name="posterURL" placeholder="URL de l'affiche" onChange={handleChange} value={newMovie.posterURL} />
      <input type="number" name="rating" placeholder="Note" onChange={handleChange} value={newMovie.rating} min="0" max="10" />
      <button type="submit">Ajouter</button>
    </form>
  );
};

const styles = {
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    marginBottom: "30px",
    width: "250px",
  },
};

export default AddMovie;
