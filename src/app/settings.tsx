import { useState } from "react";
import { ActivityIndicator, Pressable, Text, View, StyleSheet } from "react-native";
import { useAuth } from "../context/AuthContext";
import { useRouter } from "expo-router";

// Settings component that provides a user interface for signing out of the application.
export default function Settings() {

    // Access the SignOut function from the AuthContext and manage local state for error handling and loading state.
    const { SignOut } = useAuth();
    const [error, setError] = useState<string | null>(null);
    const [isSigningOut, setIsSigningOut] = useState<boolean>(false);
    const router = useRouter();

    // Function to handle the sign-out process. It manages the loading state and error handling during the sign-out operation catching any errors.
    const handleSignOut = async () => {
        try {
            setError(null);
            setIsSigningOut(true);
            await SignOut();
            router.replace("/welcome");
        } catch (e) {
            setError(e instanceof Error ? e.message : "An error occurred while signing out.");
            setIsSigningOut(false);
        }
    };

    // Render the settings screen with a sign-out button and display any errors that occur during the sign-out process.
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Settings</Text>
            {error && <Text style={styles.error}>{error}</Text>}    
            <Pressable onPress={handleSignOut} style={styles.signOutButton} disabled={isSigningOut}>
                {isSigningOut ? (
                    <ActivityIndicator size="small" color="#fff" />
                ) : (
                    <Text style={styles.signOutText}>Sign Out</Text>
                )}    
            </Pressable>  
        </View>          
    );
}

// Styles for the Settings component, including layout, text, and button styles.
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
    backgroundColor: "#f8fafc",
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#0f172a",
    marginBottom: 24,
  },
  error: { color: "#b91c1c", marginBottom: 12 },
  signOutButton: {
    backgroundColor: "#dc2626",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  signOutText: { color: "white", fontWeight: "700" },
});