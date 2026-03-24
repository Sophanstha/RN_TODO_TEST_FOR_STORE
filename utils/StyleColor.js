import { createContext, useState } from "react";

export const THeamColor = {
  headerBG: "#22577A",
  bodyBG: "#38A3A5",
  headerText: "#C7F9CC",
  listItemBG: "#57CC99",
  inputBG: "#C7F9CC",
  listItemText: "#C7F9CC",
  inputFieldStyle: {
    fontSize: 20,
    color: "#22577A",
    fontWeight: "bold",
  },
  inputFieldPlaceholder: "#A5A58D",
  errors: "#A53860",
};

export const THeamColor2 = {
  headerBG: "#283618",
  bodyBG: "#606C38",
  headerText: "#B6C625",
  listItemBG: "#DDA15E",
  inputBG: "white",
  listItemText: "#283618",
  inputFieldStyle: {
    fontSize: 20,
    color: "#283618",
    fontWeight: "bold",
  },
inputFieldPlaceholder: "#A5A58D",
  errors: "#A53860",
};

const ThemeContext = createContext();

const ThemeContextProvider =({childerm})=>{
  const [theme,settheme] = useState(THeamColor);
  const ToogleTheme = ()=>{
    settheme((prev)=>prev.mode === THeamColor ? THeamColor2 : THeamColor)
  }
  return(
    <ThemeContext.Provider value={{ToogleTheme,theme}}>
      {childerm}
    </ThemeContext.Provider>
  )
}
export default ThemeContextProvider;