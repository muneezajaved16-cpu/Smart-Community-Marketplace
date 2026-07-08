import { createContext, useState } from "react";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);

  const login = (userData) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
  };

  return (

    <AuthContext.Provider
      value={{
        user,
        setUser,
        login,
        logout,
      }}
    >

      {children}

    </AuthContext.Provider>

  );

};

export default AuthProvider;