import React from "react";

const Filter = ({ setTitleFilter, setRatingFilter }) => {
  return (
    <div style={styles.filter}>
      <input
        type="text"
        placeholder="Rechercher par titre..."
        onChange={(e) => setTitleFilter(e.target.value)}
      />
      <input
        type="number"
        placeholder="Note minimale"
        onChange={(e) => setRatingFilter(Number(e.target.value))}
        min="0"
        max="10"
      />
    </div>
  );
};

const styles = {
  filter: {
    marginBottom: "20px",
    display: "flex",
    gap: "10px",
  },
};

export default Filter;
