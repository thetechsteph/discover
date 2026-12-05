import type {Movie} from "../types/movie";

interface MovieCardProps {
    movie: Movie;
}

function MovieCard({movie}: MovieCardProps){
    return(
        <article className="p-5 bg-white norder border-yellow-100 rounded-x1 hover:shadow-md transition">
            <h3 className="font-semi-bold taxt-lg ">{movie.title}</h3>
        </article>
    )
}

export default MovieCard;