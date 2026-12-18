import { Link } from "expo-router";
import { Text, View, StyleSheet } from "react-native";
import { Image } from "expo-image";
import "../../global.css"



export default function Index() {
  return (
    <View style={styles.container}>
      <Text className="text-4xl bg-yellow-500 text-blue-600">Hello Faisu, you are the great!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
