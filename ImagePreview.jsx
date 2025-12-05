import React from 'react';

function ImageGallery() {
  const images = new Array(6).fill("https://via.placeholder.com/150");

  return (
    <div style={styles.gallery}>
      {images.map((src, i) => (
        <img key={i} src={src} alt={`Gallery ${i}`} style={styles.image} />
      ))}
    </div>
  );
}

const styles = {
  gallery: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "15px",
    padding: "20px",
    maxWidth: "500px",
    margin: "auto"
  },
  image: {
    width: "100%",
    borderRadius: "8px"
  }
};

export default ImageGallery;
