import { useEffect, useState } from "react";
import axios from "axios";

export default function CatCard({ cat }) {
  const [fact, setFact] = useState("");
  const [likes, setLikes] = useState(0);

  useEffect(() => {
    axios.get("https://catfact.ninja/fact")
      .then(res => setFact(res.data.fact))
      .catch(err => console.log(err));
  }, []);

  const hasBreed = cat.breeds && cat.breeds.length > 0;

  return (
    <div className="card">
      <img src={cat.url} alt={hasBreed ? cat.breeds[0].name : "kucing"} />

      {/* Ganti Unknown jadi Like button */}
      {hasBreed ? (
        <h3>{cat.breeds[0].name}</h3>
      ) : (
        <button
          onClick={() => setLikes(likes + 1)}
          style={{
            margin: "10px 0",
            padding: "5px 10px",
            borderRadius: "10px",
            border: "2px solid #ff69b4",
            backgroundColor: "#fff",
            color: "#ff1493",
            cursor: "pointer",
            transition: "all 0.3s"
          }}
        >
          ❤️ Like {likes}
        </button>
      )}

      {hasBreed && <p>{cat.breeds[0].temperament}</p>}

      <p className="fact">{fact}</p>

      {/* Tombol Like selalu ada juga */}
      {hasBreed && (
        <button
          onClick={() => setLikes(likes + 1)}
          style={{
            margin: "10px",
            padding: "5px 10px",
            borderRadius: "10px",
            border: "2px solid #ff69b4",
            backgroundColor: "#fff",
            color: "#ff1493",
            cursor: "pointer",
            transition: "all 0.3s"
          }}
        >
          ❤️ Like {likes}
        </button>
      )}
    </div>
  );
}