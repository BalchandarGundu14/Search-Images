import axios from "axios";
import React, { useEffect, useState } from "react";

const Pixabay = () => {
  const [values, setValues] = useState([]);
  const [changeImage, setChangeImage] = useState("");

  const SearchImages = (e) => {
    setChangeImage(e.target.value);
  };

  useEffect(() => {
    if (changeImage.trim() === "") return;
    axios
      .get(
        `https://pixabay.com/api/?key=51328669-11e1b88504ada26a8767450df&q=${changeImage}&image_type=photo&pretty=true`
      )
      .then((res) => setValues(res.data.hits))
      .catch((err) => console.log(err));
  }, [changeImage]);

  return (
    <div className="image-search-container">
      <h1>Pixabay Image Search</h1>
      <input
        type="text"
        placeholder="🔍 Search images here..."
        onChange={SearchImages}
      />
      <div className="image-gallery">
        {values.map((res, i) => (
          <img key={i} src={res.webformatURL} alt="gallery" />
        ))}
      </div>
    </div>
  );
};

export default Pixabay;
