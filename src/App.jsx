import { useState } from "react";
import "./App.css";
import APIForm from "./Components/APIForm";
import Gallery from "./Components/Gallery";

const ACCESS_KEY = import.meta.env.VITE_APP_ACCESS_KEY;

function App() {
  const [prevImages, setPrevImages] = useState([]);
  const [inputs, setInputs] = useState({
    url: "",
    format: "",
    no_ads: "",
    no_cookie_banners: "",
    width: "",
    height: "",
  });

  const [currentImage, setCurrentImage] = useState(null);

  const submitForm = (e) => {
    e.preventDefault();
    let defaultValues = {
      format: "jpeg",
      no_ads: "true",
      no_cookie_banners: "true",
      width: "1920",
      height: "1080",
    };

    if (inputs.url.trim() === "") {
      alert("You forgot to submit a URL!");
      return;
    }

    const updatedInputs = { ...inputs };
    for (const [key, value] of Object.entries(inputs)) {
      if (value === "") {
        updatedInputs[key] = defaultValues[key];
      }
    }

    setInputs(updatedInputs);
    makeQuery(updatedInputs);
  };

  const makeQuery = (queryInputs) => {
    const wait_until = "network_idle";
    const response_type = "json";
    const fail_on_status = "400%2C404%2C500-511";
    const fullURL = "https://" + queryInputs.url;

    const query = `https://api.apiflash.com/v1/urltoimage?access_key=${ACCESS_KEY}&url=${fullURL}&format=${queryInputs.format}&width=${queryInputs.width}&height=${queryInputs.height}&no_cookie_banners=${queryInputs.no_cookie_banners}&no_ads=${queryInputs.no_ads}&wait_until=${wait_until}&response_type=${response_type}&fail_on_status=${fail_on_status}`;

    callAPI(query).catch(console.error);
  };

  const callAPI = async (query) => {
    const response = await fetch(query);
    const json = await response.json();

    if (!json.url) {
      alert("Oops!");
    } else {
      setCurrentImage(json.url);
      setPrevImages((images) => [...images, json.url]);
      reset();
    }
  };

  const reset = () => {
    setInputs({
      url: "",
      format: "",
      no_ads: "",
      no_cookie_banners: "",
      width: "",
      height: "",
    });
  };

  return (
    <div className="whole-page">
      <h1>Build Your Own Screenshot! 📸</h1>
      <APIForm
        inputs={inputs}
        handleChange={(e) =>
          setInputs((prevState) => ({
            ...prevState,
            [e.target.name]: e.target.value,
          }))
        }
        onSubmit={submitForm}
      />

      {currentImage && (
        <img className="screenshot" src={currentImage} alt="Screenshot" />
      )}

      <div className="container">
        <h3>Current Query:</h3>
        <code>{`https://api.apiflash.com/v1/urltoimage?access_key=ACCESS_KEY&url=${inputs.url}`}</code>
      </div>
      
      <Gallery images={prevImages} />
    </div>
  );
}

export default App;