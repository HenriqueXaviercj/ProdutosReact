import Header from './Header'
import Home from './Home'
import Produtos from './Produtos'

const App = () => {
  const {pathname} = window.location;

  let Componete;
  if (pathname === '/produtos')
    Componete = Produtos;
  else
    Componete = Home;

  return <>
    <Header />
    <Componete />
  </>
}

export default App
