const Gallery = ({ images }) => {
  return (
    <div>
      <h2> Your Screenshot Gallery!</h2>
      <div className="image-container">
        {images && images.length > 0 ? (
          images.map((pic, index) => (
            <div className="gallery" key={index}>
              <img
                className="gallery-screenshot"
                src={pic}
                alt="Screenshot from query"
                width="500"
              />
            </div>
          )) // This closes the .map()
        ) : (
          // This colon starts the "else" part of your ternary
          <div>
            <h3>You haven't made a screenshot yet!</h3>
          </div>
        )}
      </div>
    </div>
  );
};

export default Gallery;
