import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);

  useEffect(() => {
    const savedUser =
      localStorage.getItem("healthring_user");

    const savedRole =
      localStorage.getItem("healthring_role");

    if (savedUser && savedRole) {
      setUser(JSON.parse(savedUser));
      setRole(savedRole);
    }
  }, []);

  const login = (email, password) => {
    let assignedRole = "patient";

    if (email.includes("doctor")) {
      assignedRole = "doctor";
    } else if (email.includes("family")) {
      assignedRole = "family";
    }

    const userData = { email };

    setUser(userData);
    setRole(assignedRole);

    localStorage.setItem(
      "healthring_user",
      JSON.stringify(userData)
    );

    localStorage.setItem(
      "healthring_role",
      assignedRole
    );
  };

  const logout = () => {
    setUser(null);
    setRole(null);

    localStorage.removeItem(
      "healthring_user"
    );

    localStorage.removeItem(
      "healthring_role"
    );
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}