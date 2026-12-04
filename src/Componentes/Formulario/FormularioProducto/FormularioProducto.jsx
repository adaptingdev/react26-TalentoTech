import styles from "./FormularioProducto.module.css";

function FormularioProducto({
  datosForm,
  manejarCambio,
  manejarEnvio,
  modoEdicion = false,
  onCancelar
}) {
  return (
    <form onSubmit={manejarEnvio} className={styles.formulario}>
      <h3>{modoEdicion ? "Editar producto" : "Agregar nuevo producto"}</h3>

      <div>
        <label htmlFor="id">ID: </label>
        <input
          id="id"
          type="text"
          name="id"
          placeholder="Ej: 6914"
          value={datosForm.id}
          onChange={manejarCambio}
          disabled={modoEdicion}
          required
          title="Solo letras, números, guiones y guiones bajos"
        />
      </div>

      <div>
        <label htmlFor="nombre">Nombre del producto: </label>
        <input
          id="nombre"
          type="text"
          name="nombre"
          placeholder="Ej: Whey Protein Isolate 1kg Chocolate"
          value={datosForm.nombre}
          onChange={manejarCambio}
          required
          minLength={3}
          maxLength={80}
        />
      </div>

      <div>
        <label htmlFor="precio">Precio: </label>
        <input
          id="precio"
          type="number"
          name="precio"
          placeholder="Ej: 40000"
          value={datosForm.precio}
          onChange={manejarCambio}
          min="0.01"
          step="0.01"
          required
        />
      </div>

      <div>
        <label htmlFor="stock">Stock: </label>
        <input
          id="stock"
          type="number"
          name="stock"
          placeholder="Ej: 15"
          value={datosForm.stock}
          onChange={manejarCambio}
          min="0"
          step="1"
          required
        />
      </div>

      <div>
        <label htmlFor="imagen">Imagen (URL): </label>
        <input
          id="imagen"
          type="url"
          name="imagen"
          placeholder="https://ejemplo.com/whey-protein.jpg"
          value={datosForm.imagen}
          onChange={manejarCambio}
        />
      </div>
      
      <div>
        <label htmlFor="detalle">Descripción del producto: </label>
        <input
          id="detalle"
          type="text"
          name="detalle"
          placeholder="Ej: Proteína aislada de suero de rápida absorción..."
          value={datosForm.detalle}
          onChange={manejarCambio}
          required
          minLength={10}
          maxLength={80}
        />
      </div>
      
      <div>
        <label htmlFor="oferta">Producto en oferta</label>			
        <input
          id="oferta"
          type="checkbox"
          name="oferta"
          checked={datosForm.oferta}
          onChange={manejarCambio}
        />
      </div>

      <button type="submit">
        {modoEdicion ? "Actualizar producto" : "Guardar producto"}
      </button>

      {modoEdicion && (
        <button type="button" onClick={onCancelar}>
          Cancelar edición
        </button>
      )}
    </form>
  );
}

export default FormularioProducto;