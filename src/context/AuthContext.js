// import { createContext ,useState} from "react";

// // Create a context
// export const AuthContext = createContext();
// const AuthProvider=({children})=>{
//     // Create a state to store the logged in information
//     const[user,setUser]=useState(null);
//     // Function to login the user
//     const login=(name)=>{
//         setUser(name);
//     }
//     // Function to logout the user
//     const logout=()=>{
//         setUser(null);
//     }
//     return(
//         <AuthContext.Provider value={{user,login,logout}}>
//             {/* All wrapped component can access */}
//             {children}
//         </AuthContext.Provider>
//     )
// }
// export default AuthProvider

// // // // ------------------------------------------------------------------------------------------------
// // // // import React, { createContext, useState } from 'react';

// // // // export const AuthContext = createContext();

// // // // const AuthProvider = ({ children }) => {
// // // //   const [isLoggedIn, setIsLoggedIn] = useState(false);
// // // //   const [user, setUser] = useState(null);

// // // //   const login = () => {
// // // //     setIsLoggedIn(true);
// // // //     setUser({ name: "Sharmi" });
// // // //   };

// // // //   const logout = () => {
// // // //     setIsLoggedIn(false);
// // // //     setUser(null);
// // // //   };

// // // //   return (
// // // //     <AuthContext.Provider value={{ isLoggedIn, user, login, logout }}>
// // // //       {children}
// // // //     </AuthContext.Provider>
// // // //   );
// // // // };

// // // // export default AuthProvider;

// // // // ---------------------------------------------------------------------------------------
// // // import { createContext, useState } from "react";

// // // export const AuthContext = createContext();

// // // export const AuthProvider = ({ children }) => {
// // //   const [isAuthenticated, setIsAuthenticated] = useState(false);

// // //   const login = () => setIsAuthenticated(true);
// // //   const logout = () => setIsAuthenticated(false);

// // //   return (
// // //     <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
// // //       {children}
// // //     </AuthContext.Provider>
// // //   );
// // // };


// // import { createContext, useState } from "react";

// // export const AuthContext = createContext();

// // export const AuthProvider = ({ children }) => {
// //   const [isAuthenticated, setIsAuthenticated] = useState(false);

// //   const login = () => setIsAuthenticated(true);
// //   const logout = () => setIsAuthenticated(false);

// //   return (
// //     <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
// //       {children}
// //     </AuthContext.Provider>
// //   );
// // };


import { createContext , useState } from "react";

export const AuthContext = createContext();
const AuthProvider = ({ children }) =>
{
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [user, setUser] = useState(null);
    const login = () =>
    {
        setUser({ name: "Manasha" });
        setIsLoggedIn(true);
    }
    const logout = () =>
    {
        setUser(null);
        setIsLoggedIn(false);
    }
    return (
        <AuthContext.Provider value={{ isLoggedIn,user, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
}
export default AuthProvider;