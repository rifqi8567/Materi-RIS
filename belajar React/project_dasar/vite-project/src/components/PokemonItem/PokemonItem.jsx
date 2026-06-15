import "./PokemonItem.css";

import { colours } from "../../data/colours";


function PokemonItem({ pokemon }){
    return(
        <div
        className="pokemon-card"
        style={{
            borderColor: `${pokemon.color}`,
        }}
        >
        <img src={pokemon.imageUrl} alt={pokemon.name} width={250} />
        <h1>{pokemon.name}</h1>

        <div className="types-container">
            {pokemon.types.map((item, index) => (
                <span
                key={index}
                className="type-badge"
                style={{
                    borderColor: colours[item.toLowerCase()],
                }}
                >
                
                {item}

                </span>
            ))}

        </div>

        <p className="description">{pokemon.description}</p>

        </div>
    )
}

export default PokemonItem;