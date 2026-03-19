import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
} from "react-native";

import { useRouter } from "expo-router";
import { useState } from "react";

export default function Login() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (!email || !password) return;

    router.replace({
      pathname: "/dashboard",
      params: {
        email,
        isLoggedIn: "true",
      },
    });
  };

  return (
    <View style={{ flex: 1 }}>

      {/* BACKGROUND */}
      <ImageBackground
        source={require("./bg.jpg")}
        resizeMode="cover"
        style={StyleSheet.absoluteFillObject}
      />

      <View style={styles.container}>

        <View style={styles.box}>

          {/* LEFT SIDE */}
          <View style={styles.left}>

            <Text style={styles.title}>
              Log in
            </Text>

            {/* ✅ EMAIL */}
            <TextInput
              placeholder="Email"
              placeholderTextColor="#ccc"
              style={styles.input}
              value={email}
              onChangeText={setEmail}
            />

            <TextInput
              placeholder="Password"
              placeholderTextColor="#ccc"
              secureTextEntry
              style={styles.input}
              value={password}
              onChangeText={setPassword}
            />

            <Text style={styles.forgot}>
              Forgot your password?
            </Text>

            <TouchableOpacity
              style={styles.btn}
              onPress={handleLogin}
            >
              <Text style={styles.btnText}>
                Login
              </Text>
            </TouchableOpacity>

            <Text style={styles.signup}>
              Don't have an account?{" "}
              <Text style={styles.signupBold}>
                Sign up
              </Text>
            </Text>

          </View>


          {/* RIGHT SIDE IMAGE */}
          <ImageBackground
            source={require("./welcome.jpg")}
            resizeMode="cover"
            style={styles.right}
            imageStyle={{ width: "100%", height: "100%" }} // ✅ FIX
          >
            <View style={styles.overlay}>

              <Text style={styles.welcome}>
                WELCOME
              </Text>

              <Text style={styles.sub}>
                Login to continue
              </Text>

            </View>
          </ImageBackground>

        </View>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  box: {
    width: "90%",
    height: 440,
    flexDirection: "row",
    backgroundColor: "rgba(0,0,0,0.35)",
    borderRadius: 15,
    overflow: "hidden",
  },

  left: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.4)",
  },

  // ✅ FIXED IMAGE SIDE
  right: {
    flex: 1,
    width: "100%",
    height: "100%",
  },

  // ✅ mas light overlay para kita pic
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.1)",
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    fontSize: 26,
    color: "white",
    marginBottom: 15,
  },

  input: {
    width: "80%",
    backgroundColor: "rgba(255,255,255,0.9)",
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },

  forgot: {
    color: "#ddd",
    marginBottom: 10,
    fontSize: 12,
  },

  btn: {
    backgroundColor: "#4CAF50",
    padding: 10,
    borderRadius: 8,
    width: 120,
    alignItems: "center",
  },

  btnText: {
    color: "white",
    fontWeight: "bold",
  },

  signup: {
    marginTop: 15,
    color: "white",
    fontSize: 12,
  },

  signupBold: {
    fontWeight: "bold",
    color: "#90ee90",
  },

  welcome: {
    fontSize: 32,
    color: "white",
    fontWeight: "bold",
  },

  sub: {
    color: "white",
  },

});