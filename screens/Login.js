import { View, Text, Button, TextInput, StyleSheet } from "react-native";
import React, { useContext, useRef, useState } from "react";
import { AuthContext } from "../Auth/AuthContext";

const Login = () => {
  const authcontext = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const emailRef = useRef(null);
  const passRef = useRef(null);

  const [errormessage, seterrormessgae] = useState(null);

 const handleLogin = async () => {
  try {
    if (email.length < 1 && password.length < 1) {
      seterrormessgae("Both email and password fields are required");
      return;
    }
    await authcontext.signIn({ email, password }); // ✅ FIXED
  } catch (error) {
    seterrormessgae(error.message); // ✅ FIXED
  }
};
  const handleRegister = async () => {
    try {
      if (email.length < 1 && password.length < 1) {
        seterrormessgae("both email and password field are required");
        return;
      }
      await authcontext.signUp({ email, password });
    } catch (err) {
      seterrormessgae(err.message ?? "Failed to register");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login / Register</Text>

      <View style={styles.formContainer}>
        <TextInput
          style={styles.inputField}
          ref={emailRef}
          placeholder="Enter your email"
          value={email}
          onChangeText={setEmail}
          onSubmitEditing={() => passRef.current && passRef.current.focus()}
          returnKeyType="next"
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <TextInput
          style={styles.inputField}
          ref={passRef}
          placeholder="Enter your password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          returnKeyType="done"
          onSubmitEditing={handleLogin}
        />

        <View style={styles.buttonContainer}>
          <Button title="Login" color="#1E90FF" onPress={handleLogin} />
          <Button title="Register" color="orange" onPress={handleRegister} />
        </View>
      </View>
      {errormessage ? (
        <View
          style={{
            alignContent: "center",
            marginTop: 10,
          }}
        >
          <Text
            style={{
              color: "red",
              fontSize: 20,
              fontWeight: "600",
            }}
          >
            {errormessage}
          </Text>
        </View>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#2563EB",
    marginBottom: 40,
  },
  formContainer: {
    width: "100%",
    alignItems: "center",
  },
  inputField: {
    width: "90%",
    borderWidth: 2,
    borderColor: "#CBD5E1",
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 16,
    backgroundColor: "#FFFFFF",
    marginBottom: 15,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  buttonContainer: {
    width: "90%",
    marginTop: 10,
    borderRadius: 12,
    overflow: "hidden",
    gap: 10,
  },
});

export default Login;
