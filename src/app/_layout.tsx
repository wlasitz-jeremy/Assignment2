import { Stack, useRouter, useSegments } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { UserProvider } from "../context/UserContext";
import { AuthProvider, useAuth } from "../context/AuthContext";
import { PropsWithChildren, useEffect } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";

// AuthGuard component to protect routes based on authentication status
function AuthGuard({ children }: PropsWithChildren) {
  const { session, isLoading } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  // useEffect to handle redirection based on authentication status and route segments
  useEffect(() => {
    if(isLoading) return;
  
    // Determine if the user is in a tab group or on a public authentication screen
    const inTabGroup = segments[0] === "(tabs)";
    const inPublicAuthScreen = segments[0] === "logIn" || segments[0] === "signUp";

    if(!session && inTabGroup) router.replace("/logIn");
    else if(session && inPublicAuthScreen) router.replace("/");
  }, [session, isLoading, segments, router]);

  // Show a loading indicator while checking authentication status
  if(isLoading) return (
    <View style={styles.loading}>
      <ActivityIndicator size="large" color="#2727bf" />
    </View>
  );

  // Render children if the user is authenticated or on a public authentication screen
  return<>{children}</>;

}

export const unstable_settings = {
  anchor: "welcome",
};

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <AuthGuard>
          <UserProvider>
            <Stack screenOptions={{ headerShown: false }}>
              <Stack.Screen name="(tabs)" />
            </Stack>
          </UserProvider>
        </AuthGuard>
      </AuthProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#dacfcf",
  },
});
