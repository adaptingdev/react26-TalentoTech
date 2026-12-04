import { collection, getDocs, getDoc, setDoc, doc, updateDoc, deleteDoc } from "firebase/firestore";
import { db } from "../Firestore/config";

const productosDB = collection(db, "productos");

//Read - Obtener todos los documentos de nuestra colección productos
export const readProductos = () => {
    return getDocs(productosDB).then((resp) =>
        resp.docs.map((documento) => (
            {
                ...documento.data(),
                id: documento.id
            }))
    );
}

//Create
export const crearProducto = async (producto) => {
    const { id, ...datosProducto } = producto;
    const idLimpio = id.trim();
    const docRef = doc(db, "productos", idLimpio);

    const documentoExistente = await getDoc(docRef);

    if (documentoExistente.exists()) {
        return null;
    }

    await setDoc(docRef, datosProducto);

    return { ...datosProducto, id: idLimpio};
};

//Update
export const actualizarProducto = async (producto) => {
    const { id, ...datosProducto} = producto;
    const idLimpio = id.trim();
    const docRef = doc(db, "productos", idLimpio);

    await updateDoc(docRef, datosProducto);

    return {...datosProducto, id: idLimpio};
};

//Delete
export const eliminarProducto = async (id) => {
    const idLimpio = id.trim();
    const docRef = doc(db, "productos", idLimpio);

    await deleteDoc(docRef);
}