import { Stack } from "expo-router";

export default function Layout() {
    return (
        <Stack
            screenOptions={{
                headerStyle: {
                    backgroundColor: "#F9F9F9",
                },
                headerTintColor: "#000000",
                headerTitleStyle: {
                    fontWeight: "bold",
                },
            }}
        />
    );
}
