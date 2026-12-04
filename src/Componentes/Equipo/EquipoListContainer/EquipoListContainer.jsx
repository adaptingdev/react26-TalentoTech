import styles from "./EquipoListContainer.module.css";
import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../../Firestore/config"; // Ajustá los "../" según la profundidad de tu carpeta EquipoListContainer
import { EquipoList } from "../EquipoList/EquipoList";

export function EquipoListContainer({ mensaje }) {
  const [equipo, setEquipo] = useState([]);
  const [error, setError] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const nosotrosRef = collection(db, "nosotros");

    getDocs(nosotrosRef)
      .then((resp) => {
        if (resp.empty) {
          throw new Error("No se encontró información de los integrantes.");
        }

        const datos = resp.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setEquipo(datos);
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => {
        setCargando(false);
      });
  }, []);

  if (cargando) {
    return <p>Cargando integrantes, por favor espere...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    <section className={styles.contenedor}>
      <h1 className={styles.titulo}>{mensaje}</h1>
      <EquipoList equipo={equipo} />
    </section>
  );
}