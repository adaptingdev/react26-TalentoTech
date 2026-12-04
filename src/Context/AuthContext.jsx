import { createContext, useContext, useState, useEffect } from "react";
import { getDoc, doc } from "firebase/firestore";
import { auth, db } from "../Firestore/config";
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";

//Contexto
export const AuthContext = createContext();

//Consumer
export const useAuth = () => {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            "useAuth debe utilizarse dentro de AuthProvider"
        );
    }

    return context;
};

//Provider
export const AuthProvider = ({children}) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const login = (email, password) => {
        return signInWithEmailAndPassword(
            auth,
            email,
            password
        );
    };

    const signup = (email, password) => {
        return createUserWithEmailAndPassword(
            auth,
            email,
            password
        );
    };

    const logout = () => {
        return signOut(auth);
    };

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(
            auth,
            async (currentUser) => {

                try {
                    if(currentUser) {

                        const userRef = doc(
                            db,
                            "usuariosRoles",
                            currentUser.uid
                        );

                        const userSnap = await getDoc(userRef);

                        const rol = userSnap.exists()
                            ? userSnap.data().rol
                            : "user";

                        setUser({
                            ...currentUser,
                            rol
                        });
                    } else {
                        setUser(null);
                    }
                } catch (error) {
                    console.error(
                        "Error al obtener el usuario:",
                        error
                    );
                    setUser(null);
                } finally {
                    setLoading(false);
                }
            }
        );

        return () => unsubscribe();

    }, []);

    const value = {
        user,
        loading,
        login,
        signup,
        logout
    };

    return(
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}