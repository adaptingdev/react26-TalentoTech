import styles from './Header.module.css';
import { Link } from 'react-router-dom';
import { useCart } from '../../../Context/CartContext';
import { useAuth } from '../../../Context/AuthContext';

function Header() {
    const { getCartQuantity } = useCart();
    const totalItems = getCartQuantity();

    const { user, logout } = useAuth();

    return (
        <header className={styles.header}>
            <Link to="/" className={styles.logoLink}>
                <h1 className={styles.titulo}>IRON<span>NUTRI</span></h1>
            </Link>

            <nav className={styles.nav}>
                <Link to="/" className={styles.link}>Inicio</Link>
                <Link to="/productos" className={styles.link}>Productos</Link>
                <Link to="/nosotros" className={styles.link}>Nosotros</Link>
            </nav>

            <div className={styles.acciones}>
                {user && user.rol === "admin" && (
                    <div className={styles.adminGroup}>
                        <Link to="/gestion" className={styles.linkAdmin}>
                            + Productos
                        </Link>
                        <Link to="/cupones" className={styles.linkAdmin}>
                            + Cupones
                        </Link>
                    </div>
                )}

                <Link to="/carrito" className={`${styles.link} ${styles.linkCarrito}`}>
                    🛒 Carrito {totalItems > 0 && <span className={styles.carrito}>{totalItems}</span>}
                </Link>

                {user ? (
                    <div className={styles.userGroup}>
                        <span className={styles.saludo}>Hola, {user.email.split('@')[0]}</span>
                        <button onClick={logout} className={styles.btnLogout}>
                            Salir
                        </button>
                    </div>
                ) : (
                    <Link to="/login" className={styles.btnLogin}>
                        Iniciar sesión
                    </Link>
                )}
            </div>
        </header>
    );
}

export default Header;