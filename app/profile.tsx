import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
} from "react-native";

import {
  useRouter,
  useLocalSearchParams,
} from "expo-router";

import { useEffect } from "react";

export default function Profile() {

  const router = useRouter();
  const { email, isLoggedIn } =
    useLocalSearchParams();

  useEffect(() => {
    if (isLoggedIn !== "true") {
      router.replace("/login");
    }
  }, []);

  return (

    <ImageBackground
      source={require("./bg.jpg")}
      resizeMode="cover"
      style={styles.bg}
    >

      <View style={styles.container}>

        <View style={styles.box}>

          {/* TOP */}
          <View style={styles.topRow}>

            <Text style={styles.title}>
              PROFILE
            </Text>

            <Text style={styles.status}>
              Logged in
            </Text>

          </View>


          <Text style={styles.label}>
            Email
          </Text>

          <Text style={styles.email}>
            {email}
          </Text>


          <TouchableOpacity
            style={styles.btn}
            onPress={() => router.back()}
          >
            <Text style={styles.btnText}>
              Back
            </Text>
          </TouchableOpacity>


        </View>

      </View>

    </ImageBackground>
  );
}

const styles = StyleSheet.create({

  bg: {
    flex: 1,
  },

  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  // ✅ glass style
  box: {
    width: 320,
    padding: 25,
    borderRadius: 15,

    backgroundColor: "rgba(0,0,0,0.35)",
  },

  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  title: {
    fontSize: 22,
    color: "white",
    fontWeight: "bold",
  },

  status: {
    color: "#4CAF50",
    fontWeight: "bold",
  },

  label: {
    color: "white",
    marginTop: 15,
  },

  email: {
    color: "white",
    fontSize: 16,
    marginBottom: 20,
  },

  btn: {
    backgroundColor: "#4CAF50",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
  },

  btnText: {
    color: "white",
    fontWeight: "bold",
  },

});