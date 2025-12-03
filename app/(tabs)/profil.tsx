import {StyleSheet, Text, View} from "react-native";

export default function Profil() {
    return (
    <View style={styles.body}>
        <Text style={styles.page}>Profil</Text>

    </View>
);
}

const styles = StyleSheet.create({
    body: {
        backgroundColor: '#E8E8E8',
        height: '100%',
        width: '100%',

    },

    page: {
        marginTop:80,
        marginLeft:'7%',
        fontWeight: '600',
        fontSize: 40,
    },
});