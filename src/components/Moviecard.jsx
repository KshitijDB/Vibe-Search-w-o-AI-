function Moviecard({ movie }) {
    return (
        <div className="card">
            <h3>{movie.title}</h3>
            <p>{movie.year}</p>
            <p>{movie.genre}</p>
        </div>
  );
}

export default Moviecard;