import { createStaticNavigation, ThemeContext } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import ListBuddy from "./screens/ListBuddy";
import TodoContextProvider from "./store/TodoContext";
import { useEffect, useReducer } from "react";
import AuthReducer from "./Auth/AuthReducer";
import * as Securestore from "expo-secure-store";
import { AuthDispatch } from "./Auth/AuthState";
import AuthContextProvider from "./Auth/AuthContext";
import { SignInContext, useIsSignedIn, useIsSignedOut } from "./Auth/AuthHook";
import Login from "./screens/Login";
import Logout from "./screens/Logout";
import { ChangeAuth, getFbAuth } from "./store/FireBaseDb";
import ThemeContextProvider, { THeamColor } from "./utils/StyleColor";
export default function App() {
  const initialState = {
    isLoading: true,
    isSignout: false,
    usertoken: null,
  };
  const [state, dispatch] = useReducer(AuthReducer, initialState);
  let userdata;

  const handleUser = (data) => {
    if (data !== null) {
      dispatch({
        type: "SIGN_IN",
        token: data,
      });
    } else {
      dispatch({
        type: "SIGN_OUT",
      });
    }
  };
  useEffect(() => {
    const bootstrapAsyn = async () => {
      let userToken;
      let userid;
      const auth = getFbAuth();
      await auth.authStateReady();
      userid = auth && auth.currentUser ? auth.currentUser.uid : null;
      userdata = ChangeAuth(handleUser);

      try {
        userToken = await Securestore.getItemAsync("usertoken4");
      } catch (error) {
        console.log("====================================");
        console.log("error in bootstap function ", error);
        console.log("====================================");
      }
      dispatch({
        type: "RESTORE_TOKEN",
        token: userid,
      });
    };
    bootstrapAsyn();
    return () => {
      userdata();
    };
  }, []);
  if (state.isLoading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text
          style={{
            color: "blue",
            fontSize: 20,
            fontWeight: "800",
          }}
        >
          Loading the App..........
        </Text>
      </View>
    );
  }
  const isSigned = state.usertoken != null;

  const RootStack = createNativeStackNavigator({
    screens: {
      home: {
        if: useIsSignedIn,
        screen: ListBuddy,
        options: {
          title: "log Out",
          headerTitleStyle: { color: THeamColor.headerText, fontSize: 20 },
          headerStyle: { backgroundColor: THeamColor.headerBG },
          headerRight: () => <Logout />,
        },
      },
      signed: {
        if: useIsSignedOut,
        screen: Login,
        options: {
          headerShown: false,
        },
      },
    },
  });

  const Navigation = createStaticNavigation(RootStack);

  return (
    <AuthDispatch.Provider value={dispatch}>
      <AuthContextProvider>
        <SignInContext.Provider value={isSigned}>
          <TodoContextProvider>
            <ThemeContextProvider>
              <Navigation />
              <StatusBar style="light" />
            </ThemeContextProvider>
          </TodoContextProvider>
        </SignInContext.Provider>
      </AuthContextProvider>
    </AuthDispatch.Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
