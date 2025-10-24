const PokemonCard = ({ pokemon, error }) => {

    if (error) {
        return (
            <div>
                <h2>Erro</h2>
                <p>{error}</p>
            </div>
        )
    }

    if (!pokemon) {
        return null
    }

    const bgColor = "bg-gray-100"

  return (
    <div className={`${bgColor}`}>
        <div>
            <span>#{String(pokemon.id).padStart(3, "0")}</span>
            <h1>{pokemon.name}</h1>
            <img src={pokemon.image} alt={pokemon.name} />
        </div>
        <div>
            {pokemon.type.map((type) => (
                <span key={type}>
                    {type}
                </span>
            ))}
        </div>
        <p>
            {pokemon.description}
        </p>

        <div>
            <div>
                <p>Altura: </p>
                <p>{pokemon.height}</p>
            </div>
            <div>
                <p>Peso: </p>
                <p>{pokemon.weight}</p>
            </div>
        </div>

        <div>
            <p>
                {pokemon.abilities.map((ability) => (
                    <span key={ability}>
                        {ability}
                    </span>
                ))}
            </p>
        </div>
    </div>
  )
}

export default PokemonCard