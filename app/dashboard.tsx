import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
} from "react-native";

import { useRouter, useLocalSearchParams } from "expo-router";
import { useEffect } from "react";

export default function Dashboard() {

  const router = useRouter();
  const { email, isLoggedIn } = useLocalSearchParams();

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
              DASHBOARD
            </Text>

            <TouchableOpacity
              onPress={() => router.replace("/login")}
            >
              <Text style={styles.logoutText}>
                Logout
              </Text>
            </TouchableOpacity>

          </View>


          <Text style={styles.welcome}>
            Welcome {email}
          </Text>


          <TouchableOpacity
            style={styles.btn}
            onPress={() =>
              router.push({
                pathname: "/profile",
                params: { email, isLoggedIn: "true" },
              })
            }
          >
            <Text style={styles.btnText}>
              Go to Profile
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

  // ✅ GLASS BOX
  box: {
    width: 320,
    padding: 25,

    backgroundColor: "rgba(0,0,0,0.35)",

    borderRadius: 15,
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

  logoutText: {
    color: "#4CAF50",
    fontWeight: "bold",
  },

  welcome: {
    color: "white",
    marginTop: 15,
    fontSize: 16,
  },

  btn: {
    marginTop: 20,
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