import { ItemListContainer } from './Componentes/CatalogoItem/ItemListContainer/ItemListContainer';
import './App.css'
import Layout from './Componentes/Layout/Layout';
import { Routes, Route } from 'react-router-dom';
import { EquipoListContainer } from './Componentes/Equipo/EquipoListContainer/EquipoListContainer';
import { ItemDetalle } from './Componentes/CatalogoItem/ItemDetalle/ItemDetalle';
import Inicio from './Componentes/Layout/Inicio/Inicio';
import Cart from './Componentes/Cart/Cart';
import Gestion from './Componentes/Gestion/Gestion';
import GestionCupones from './Componentes/GestionCupones/GestionCupones';
import Login from './Componentes/Login/Login';
import ProtectedRoute from './Componentes/ProtectedRoute/ProtectedRoute';

function App() {

  return(
    <>
    <Routes>
      <Route element={<Layout />}>

        <Route path='/' element={<Inicio />} />
        <Route path='/productos' element={<ItemListContainer mensaje={"Nuestro catálogo de productos"} />} />
        <Route path='/nosotros' element={<EquipoListContainer mensaje={"Nuestro Equipo"} />} />
        <Route path='/productos/:id' element={<ItemDetalle />} />
        <Route path='*' element={<h1>Página no encontrada</h1>} />
        <Route path='/carrito' element={<Cart />} />
        <Route path="/cupones" element={<GestionCupones />} />
        <Route path="/login" element={<Login />} />

        <Route 
          path="/gestion"
          element={
            <ProtectedRoute rolesPermitidos={["admin"]}>
              <Gestion />
            </ProtectedRoute>
          }
        />

      </Route>
    </Routes>
    </>
  );
}

export default App;

