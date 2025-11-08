type Movie ={
    id: number;
    name: string;
}

type MovieListProps = {
    movies : Movie[]
}

function MovieList({movies}:MovieListProps) {
  return (
    <div>
      <ul>
        {movies.map((movie : Movie) =>(
            <li key = {movie.id}>{movie.name}</li>
        ))}
      </ul>
    </div>
  )
}

export default MovieList