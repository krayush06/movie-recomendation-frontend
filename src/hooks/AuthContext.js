import { createContext, useContext, useEffect, useState } from "react";
import API from "../api/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [initialCheckDone, setInitialCheckDone] = useState(false); // Add this flag

  // Function to fetch user data
  const fetchUser = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      setLoading(false);
      setInitialCheckDone(true); // Mark initial check as done
      return;
    }

    try {
      const res = await API.get("/auth/me");
      setUser(res.data.user);
    } catch (error) {
      console.log("Token invalid or expired");
      localStorage.removeItem("token");
      setUser(null);
    } finally {
      setLoading(false);
      setInitialCheckDone(true); // Mark initial check as done
    }
  };

  // load user from token (page refresh ke baad)
  useEffect(() => {
    fetchUser();
  }, []);

  const login = async (userData, token) => {
    localStorage.setItem("token", token);
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ 
        user, 
        login, 
        logout, 
        loading, 
        initialCheckDone, // Expose this flag
        fetchUser 
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);