import { useState, useEffect } from "react";
import { collection, getDocs, addDoc, deleteDoc, doc } from "firebase/firestore";
import { db } from "../../Firestore/config";
import styles from "./GestionCupones.module.css";

const cuponesDB = collection(db, "cupones");

export function GestionCupones() {
  const [cupones, setCupones] = useState([]);
  const [codigo, setCodigo] = useState("");
  const [descuento, setDescuento] = useState("");
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const obtenerCupones = async () => {
      try {
        const resp = await getDocs(cuponesDB);
        const lista = resp.docs.map((documento) => ({
          id: documento.id,
          ...documento.data(),
        }));
        setCupones(lista);
      } catch (err) {
        console.error("Error al cargar cupones:", err);
        setError("No se pudieron cargar los cupones.");
      } finally {
        setCargando(false);
      }
    };

    obtenerCupones();
  }, []);

  const manejarEnvio = async (e) => {
    e.preventDefault();

    const codigoLimpio = codigo.trim().toUpperCase();
    const porcentaje = Number(descuento);

    if (!codigoLimpio) {
      alert("El código del cupón es obligatorio.");
      return;
    }

    if (Number.isNaN(porcentaje) || porcentaje <= 0 || porcentaje > 100) {
      alert("El porcentaje de descuento debe ser un número entre 1 y 100.");
      return;
    }

    const nuevoCupon = {
      codigo: codigoLimpio,
      descuento: porcentaje,
    };

    try {
      const docRef = await addDoc(cuponesDB, nuevoCupon);
      setCupones((prev) => [...prev, { id: docRef.id, ...nuevoCupon }]);
      setCodigo("");
      setDescuento("");
      alert("Cupón creado con éxito.");
    } catch (err) {
      console.error("Error al crear cupón:", err);
      alert("No se pudo crear el cupón.");
    }
  };

  const manejarEliminar = async (id) => {
    const confirmar = window.confirm("¿Desea eliminar este cupón?");
    if (!confirmar) return;

    try {
      const docRef = doc(db, "cupones", id);
      await deleteDoc(docRef);
      setCupones((prev) => prev.filter((cupon) => cupon.id !== id));
      alert("Cupón eliminado correctamente.");
    } catch (err) {
      console.error("Error al eliminar cupón:", err);
      alert("No se pudo eliminar el cupón.");
    }
  };

  if (cargando) {
    return <p className={styles.estado}>Cargando cupones...</p>;
  }

  if (error) {
    return <p className={`${styles.estado} ${styles.error}`}>{error}</p>;
  }

  return (
    <div className={styles.container}>
      <h2>Gestión de Cupones</h2>

      <form onSubmit={manejarEnvio} className={styles.formulario}>
        <h3>Nuevo cupón de descuento</h3>

        <div>
          <label htmlFor="codigo">Código del cupón: </label>
          <input
            id="codigo"
            type="text"
            placeholder="Ej: IRON20"
            value={codigo}
            onChange={(e) => setCodigo(e.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="descuento">Porcentaje de descuento (%): </label>
          <input
            id="descuento"
            type="number"
            placeholder="Ej: 20"
            value={descuento}
            onChange={(e) => setDescuento(e.target.value)}
            min="1"
            max="100"
            required
          />
        </div>

        <button type="submit">Guardar cupón</button>
      </form>

      <h3>Cupones activos</h3>
      {cupones.length === 0 ? (
        <p>No hay cupones cargados.</p>
      ) : (
        <ul className={styles.lista}>
          {cupones.map((cupon) => (
            <li key={cupon.id} className={styles.item}>
              <span>
                <strong>{cupon.codigo}</strong> — {cupon.descuento}% OFF
              </span>
              <button
                type="button"
                className={styles.btnEliminar}
                onClick={() => manejarEliminar(cupon.id)}
              >
                Eliminar
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default GestionCupones;