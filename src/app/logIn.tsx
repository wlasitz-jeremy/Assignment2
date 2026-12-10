import { View, Text, StyleSheet, Pressable, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";
import AccountHeader from "../components/AccountHeader";
import AccountForm from "../components/AccountForm";
import { Checkbox } from "expo-checkbox";
import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import {
  AuthenticationForm,
  authenticationSchema,
} from "../schema/authenticationSchema";
import { useAuth } from "../context/AuthContext";

// Component for the LogIn screen
export default function LogIn() {
  // Initialize the router for navigation
  const router = useRouter();
  const [checkedRememberMe, setCheckedRememberMe] = useState(false);
  const { LogIn } = useAuth();
  const [authError, setAuthError] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AuthenticationForm>({
    resolver: zodResolver(authenticationSchema),
    defaultValues: {
      email: "",
      passWord: "",
    },
    mode: "onBlur",
  });
  // Constant for authentication
  const onSubmit = async (data: AuthenticationForm) => {
    setAuthError(null);
    try {
      await LogIn(data);
      router.replace("/");
    } catch (error) {
      setAuthError(error instanceof Error ? error.message : "Log-In failed.");
    }
  };

  // Function to render a form field with validation and error handling
  const field = (
    name: "email" | "passWord",
    label: string,
    secure = false,
  ) => (
    <View key={name}>
      <Controller
        control={control}
        name={name}
        render={({ field: { onChange, value } }) => (
          <AccountForm
            AccountFormText={label}
            AccountInformation={value}
            onChangeText={onChange}
            secureText={secure}
          />
        )}
      />
      {errors[name]?.message && (
        <Text style={{ color: "red", marginLeft: "10%" }}>
          {errors[name]?.message}
        </Text>
      )}
    </View>
  );

  return (
    // Main container for the welcome screen
    <View style={styles.container}>
      <AccountHeader AccountHeaderText="Cardfolio"></AccountHeader>
      <View style={styles.forms}>
        {field("email", "Email Address")}
        {field("passWord", "Password", true)}
      </View>
      <View>
        <View style={styles.checkBoxRow}>
          <View style={styles.rememberMeTermsConditionsForgotPassword}>
            <Checkbox
              color="black"
              style={{ borderRadius: 5 }}
              value={checkedRememberMe}
              onValueChange={setCheckedRememberMe}
            />
            <Text>Remember Me</Text>
          </View>
          <View style={styles.rememberMeTermsConditionsForgotPassword}>
            <Text>Forgot Password?</Text>
          </View>
        </View>
        {authError && <Text style={{ color: "red", textAlign: "center" }}>{authError}</Text>}
        {/* Log In button */}
        <Pressable disabled={isSubmitting} onPress={() => void handleSubmit(onSubmit)()}>
          <View style={styles.loginButton}>
            {/* Show a loading indicator while the form is submitting, otherwise show the login text. */}
            {isSubmitting ? (<ActivityIndicator size="small" color="black" />) : (<Text style={styles.loginButtonText}>LOGIN</Text>)}
          </View>
        </Pressable>
        <Pressable onPress={() => router.replace("/signUp")}>
          <View style={styles.signUp}>
            <Text style={{ color: "black", fontWeight: "bold", fontSize: 14 }}>
              Don't have an account?
            </Text>
            <Text style={{ color: "grey", fontWeight: "bold", fontSize: 14 }}>
              Sign Up
            </Text>
          </View>
        </Pressable>
      </View>
    </View>
  );
}

// Styles for the welcome screen components
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
    alignItems: "center",
  },
  loginButtonText: {
    color: "#ffffff",
    fontSize: 30,
    fontWeight: "bold",
  },
  loginButton: {
    height: 80,
    width: 280,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
    backgroundColor: "#4a475c",
    borderWidth: 1,
  },
  forms: {
    width: "100%",
    gap: 25,
  },
  signUp: {
    flexDirection: "row",
    gap: 5,
    justifyContent: "center",
    marginBottom: 78,
    marginTop: 5,
  },
  checkBoxRow: {
    flexDirection: "row",
    width: 280,
    justifyContent: "space-between",
    marginTop: 20,
    marginBottom: 5,
  },
  rememberMeTermsConditionsForgotPassword: {
    flexDirection: "row",
    gap: 2,
    alignItems: "center",
  },
});
