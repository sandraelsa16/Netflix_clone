import { Card } from "@/components/ui/Card";
const TMDB_IMAGES_ASSET_URL = "https://image.tmdb.org/t/p/w500/";

const MovieCard = ({ movie }) => {
   const rank = movie.rank ?? null; 
  return (
     <div className="relative flex items-end">
      {/* Number */}
      <span
        className="
    absolute left-[10.5 rem] bottom-0
    font-extrabold
    text-black
    text-[4.5rem] leading-none
    z-20
    drop-shadow-[3px_3px_0px_#fff]
  "
  style={{
    WebkitTextStroke: "6px black",
    paintOrder: "stroke fill"
  }}
      >
        {rank}
      </span>
    <Card className="group relative overflow-hidden cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-xl outline-blue-200 p-0 border-0 w-[7rem] h-[9.8rem] rounded-sm">
      <img
        src={
          movie?.poster_path
            ? TMDB_IMAGES_ASSET_URL + movie?.poster_path
            : "/placeholder.svg"
        }
        alt={movie?.title}
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110 z-10"
      />
    </Card>
    </div>
  );
};

export default MovieCard;
