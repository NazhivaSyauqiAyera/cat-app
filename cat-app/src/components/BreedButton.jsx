export default function BreedButton({ breed, onClick, active }) {
  return (
    <button
      onClick={() => onClick(breed.id)}
      style={{
        padding: "10px 15px",
        margin: "5px",
        borderRadius: "15px",
        border: active ? "2px solid #ff69b4" : "2px solid #ffb6c1",
        backgroundColor: active ? "#ffb6c1" : "#fff",
        color: active ? "#fff" : "#ff1493",
        cursor: "pointer"
      }}
    >
      {breed.name}
    </button>
  );
}