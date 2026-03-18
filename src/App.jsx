import { useState } from "react";
import SearchBar from "./components/Searchbar";
import MovieGrid from "./components/Moviegrid";
import movies from "./data/movies";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");

  const filteredMovies = movies.filter((movie) => {
     const words = search.toLowerCase().split(" ");

    return words.every((word) =>
      movie.title.toLowerCase().includes(word) ||
      movie.genre.toLowerCase().includes(word) ||
      movie.tags.some((tag) => tag.includes(word))
    );
  });


  return (
    <div className="app">
      <h1>Vibe Search</h1>
      <SearchBar setSearch={setSearch} />
      {filteredMovies.length === 0 && <p>No movies found 😢</p>}
      <MovieGrid movies={filteredMovies} />
    </div>
  );
}
export default App;