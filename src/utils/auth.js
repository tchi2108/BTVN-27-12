export const login = (username, password) => {
    if (username === "admin" && password === "123456") {
      localStorage.setItem("isLogin", "true");
      return true;
    }
    return false;
  };
  
  export const logout = () => {
    localStorage.removeItem("isLogin");
  };
  
  export const isAuthenticated = () => {
    return localStorage.getItem("isLogin") === "true";
  };
  