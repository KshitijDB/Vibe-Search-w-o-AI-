import { useState } from "react";

function SearchBar({ setSearch }) {
    const [input, setInput] = useState("");
    const handleSearch = () => {
        setSearch(input);
    };

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search movies... by vibe (ex. sad, action)"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") handleSearch();
        }}
      />
        <button onClick={handleSearch}>Search</button>
    </div>
  );
}

export default SearchBar;