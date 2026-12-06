import {View, StyleSheet, Text} from "react-native";

export default function WideSettings() {
  return (
    <View
      style={{
        flexGrow: 1,
        justifyContent: "center",
        alignItems: "center",
        width: "100%",
      }}
    >
      <Text style={styles.comingSoon}>Coming soon.</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  comingSoon: {
    margin: 30,
    fontFamily: "Rubik_400Regular",
    fontSize: 30,
  },
});
