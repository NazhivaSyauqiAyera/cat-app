import { useState, useEffect } from "react";
import axios from "axios";
import CatCard from "./components/CatCard";
import BreedButton from "./components/BreedButton";
import { catBreeds } from "./constants";
import "./App.css";

export default function App() {
  const [cats, setCats] = useState([]);
  const [selectedBreed, setSelectedBreed] = useState("");

  useEffect(() => {
    let url = "https://api.thecatapi.com/v1/images/search?limit=12&include_breeds=true";
    if (selectedBreed) url += `&breed_ids=${selectedBreed}`;

    setCats([]); // clear sebelum fetch
    axios.get(url)
      .then(res => setCats(res.data))
      .catch(err => console.log(err));
  }, [selectedBreed]);

  return (
    <div className="container">
      <h1>🐾 Cat's Gallery 🐾</h1>

      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        {catBreeds.map(breed => (
          <BreedButton
            key={breed.id || "all"}
            breed={breed}
            onClick={setSelectedBreed}
            active={selectedBreed === breed.id}
          />
        ))}
      </div>

      <div className="grid">
        {cats.length === 0 && <p style={{textAlign:"center"}}>Loading...</p>}
        {cats.map(cat => (
          <CatCard key={cat.id} cat={cat} />
        ))}
      </div>
    </div>
  );
}