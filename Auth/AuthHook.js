import { createContext, useContext } from "react";

export const SignInContext = createContext();

export function useIsSignedIn(){
    const isSigned = useContext(SignInContext);
    return isSigned;
}

export function useIsSignedOut(){
    const isSigned = useContext(SignInContext);
    return !isSigned
}
