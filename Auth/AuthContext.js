import { useContext, useMemo, createContext } from "react";
import { AuthDispatch } from "./AuthState";
import { login, register, signOutUser } from "../store/FireBaseDb";

export const AuthContext = createContext({
  signIn: async () => {},
  signOut: async () => {},
  signUp: async () => {},
});

export default function AuthContextProvider({ children }) {
  const dispatch = useContext(AuthDispatch);

  const authContext = useMemo(
    () => ({
      signIn: async (data) => {
        const userid = await login(data)
        dispatch({ type: "SIGN_IN", token: userid });
      },
      signUp: async (data) => {
        const userid = await register(data);
        console.log("helll");

        dispatch({ type: "SIGN_IN", token: userid });
      },
      signOut: async () => {
        await signOutUser()
        dispatch({ type: "SIGN_OUT" });
      },
    }),
    [dispatch]
  );

  return (
    <AuthContext.Provider value={authContext}>{children}</AuthContext.Provider>
  );
}
