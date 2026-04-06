import { Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function Button({ text, onPress }) {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
        <Text style={styles.text}>{text}</Text>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
    button: {
        backgroundColor: "#5c5a5a",
        width: 70,
        height: 70,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 50
    },

    text: {
        fontSize: 30
    }
})