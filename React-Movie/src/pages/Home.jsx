import MovieCard from "../components/MovieCard.Jsx"
import { use, useState } from "react";
import '../css/Home.css'

function Home() {
    const [searchQuery, setSearchQuery] = useState("");


    const movies = [
        {id: 1, title:"John Wick", release_date: "2020"},
        {id: 2, title:"Black Panther", release_date: "2020"},
        {id: 3, title:"Wicked", release_date: "2020"},
        {id: 4, title:"Wicked For Good", release_date: "2020"},
    ];

    const handleSearch = (e) => {
        e.preventDefault()
        alert(searchQuery)
        setSearchQuery("")
    };
    

    return (
        <div className="home">
            <form onSubmit={handleSearch} className="search-form">
                <input 
                type=" text" 
                placeholder="Search for Movies..." 
                className="search-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                />
                 <button type="submit" className="search-button">Search</button>
            </form>
           
            <div className="movies-grid">
                {movies.map
                    (movie => 
                        (
                        <MovieCard movie={movie} key={movie.id}/> 
                        )
                    )}
            </div>
        </div>
    );        
}

export default Home