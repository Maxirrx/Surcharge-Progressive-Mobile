import {StyleSheet, Text, View} from "react-native";
import {useRouter} from "expo-router";

export default function Community() {
    const router = useRouter();
    const handlePress = () => {
        const isLoggedIn = false;
        if (isLoggedIn) {
            router.push("index");
        } else {
            router.push("/auth/login");
        }
    };

    return (
        <View style={styles.body}>
            <Text style={styles.page}>Communauté</Text>
            <View style={styles.centre}>
                <View style={styles.divinfo}>
                </View>
            </View>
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

    centre:{
        alignItems: 'center',
    },

    divinfo: {
        marginTop: "10%",
        borderRadius: 45,
        backgroundColor: '#F9F9F9',
        height: 600,
        width: '90%',
    },

});