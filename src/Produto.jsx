const Produto = ({nome, propriedades}) => {
  return (
    <div className='produto'>
        <h2>{nome}</h2>
        <ul>
            {propriedades.map(propriedade => (
                <li key={propriedade}>{propriedade}</li>
            ))}
        </ul>
    </div>
  )
}

export default Produto