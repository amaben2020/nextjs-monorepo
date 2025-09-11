const PokemonList = async () => {
  const fetchData = await fetch('https://pokeapi.co/api/v2/pokemon?limit=10');

  const data = await fetchData.json();
  return <div>{JSON.stringify(data)}</div>;
};

export default PokemonList;
