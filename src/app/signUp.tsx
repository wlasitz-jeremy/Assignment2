import { View, Text, StyleSheet, Pressable, Platform, ScrollView, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import AccountHeader from '../components/AccountHeader';
import AccountForm from '../components/AccountForm';
import { useState } from 'react';
import { Checkbox } from 'expo-checkbox';
import DateTimePicker, {DateTimePickerAndroid } from "@react-native-community/datetimepicker";
import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { RegistrationForm, RegistrationFormInput, registrationSchema } from '../schema/registrationSchema';
import { useAuth } from '../context/AuthContext';

/*
SignUp screen allows the user to create an account by filling out the registration form details.

-Form fields include first name, last name, phone number, email, username, password, and date of birth.
-Each field is validated through the RegistrationSchema that requires the user to adhere to some specifications during the signup, while an error message will appear if the user does not meet the field requirments.
-When the form is completed, the user can click on "Create Account" and the information placed in the registrrtaion form will be saved to the UserContext.
-Users with existing accounts can go straight to the log in page from the signup page using the link at the bottom.
*/

// Component for the SignUp screen
export default function SignUp() {
    // Initialize the router for navigation
    const router = useRouter();
    const [checkedRememberMe, setCheckedRememberMe] = useState(false);
    const [checkedTermsConditions, setCheckedTermsConditions] = useState(false);
    const [dateOfBirth, setDateOfBirth] = useState<Date | null>(null);
    
    const { SignUp } = useAuth();
    const [authError, setAuthError] = useState<string | null>(null);
    const [message, setMessage] = useState<string | null>(null);

    const { control, 
        handleSubmit, 
        setValue,
        formState: {errors, isSubmitting}, 
    } = useForm<RegistrationFormInput, any, RegistrationForm>({
        resolver: zodResolver(registrationSchema),
        defaultValues: {
            firstName: "",
            lastName: "",
            phoneNumber: "",
            email: "",
            userName: "",
            passWord: "",
            dateOfBirth: null,
        },
        mode: "onBlur",
    })
    // Constant for authentication via the SignUp function from the AuthContext using the data from the registration form and navigating to the home page after successful account creation. 
    const onSubmit = async (data: RegistrationForm) => {
        setAuthError(null);
        try {
            await SignUp(data);
            setMessage("Account created successfully! If conformation is enabled please check your email.");
            router.replace("/");
        } catch (error) {
            setAuthError(error instanceof Error ? error.message : "Sign-Up failed.");
        }
    }
    const openAndroidDatePicker = () => {
        DateTimePickerAndroid.open({
            value: dateOfBirth ?? new Date(),
            mode: 'date',
            display: 'calendar',
            maximumDate: new Date(),
            onValueChange: (_event, selectedDate) => {
                if (selectedDate) {
                    setDateOfBirth(selectedDate);
                    setValue("dateOfBirth", selectedDate, { shouldValidate: true });
                }
            },
        })
    }

    // Helper function to render form fields based on the field name and label.
    const field = (
        name: "firstName" | "lastName" | "phoneNumber" | "email" | "userName" | "passWord",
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
                        AccountInformation={value ?? ""}
                        onChangeText={onChange}
                        secureText={secure}
                    />
                )}
            />
            {errors[name]?.message && (
                <Text style={{color: "red", marginLeft: "10%"}}>
                    {errors[name]?.message}
                </Text>
            )}
        </View>
    );

    return (
        // Main container for the signup screen
        <View style={styles.container}>
            <AccountHeader AccountHeaderText="Cardfolio"></AccountHeader>
            <ScrollView style={styles.forms}>
                <View style={styles.forms}>
                    {field("firstName", "First Name")}
                    {field("lastName", "Last Name")}
                    {field("phoneNumber", "Phone Number")}
                    {field("email", "Email Address")}
                    {field("userName", "Username")}
                    {field("passWord", "Password", true)}
                    <View style={styles.dateSection}>
                        <View style={styles.dateForm}>
                            <Text style={Platform.OS === "android" ? styles.formTitleAndroid : styles.formTitle}>
                                Date of Birth
                            </Text>
                            {Platform.OS === "android" ? (
                            <Pressable onPress={openAndroidDatePicker}>
                                <View style={styles.datePicker}>
                                    <Text>
                                        {dateOfBirth ? dateOfBirth.toLocaleDateString() : "Select a date"}
                                    </Text>
                                </View>
                            </Pressable>
                            ) : (
                            <DateTimePicker
                                value={dateOfBirth ?? new Date()}
                                mode="date"
                                display="compact"
                                maximumDate={new Date()}
                                onValueChange={(_event, selectedDate) => {
                                    if (selectedDate) {
                                        setDateOfBirth(selectedDate);
                                        setValue("dateOfBirth", selectedDate, { shouldValidate: true });
                                    }
                                }}
                            />
                            )}
                        </View>
                        {errors.dateOfBirth?.message && (
                            <Text style={{ color: "red", marginTop: 4 }}>
                            {errors.dateOfBirth.message}
                            </Text>
                        )}
                    </View>
                </View>
            </ScrollView>
            <View>
                <View style={styles.checkBoxRow}>
                    <View style={styles.rememberMeTermsConditionsForgotPassword}>
                        <Checkbox color="black" style={{borderRadius: 5}} value={checkedRememberMe} onValueChange={setCheckedRememberMe}/>
                        <Text>Remember Me</Text>
                    </View>
                    <View style={styles.rememberMeTermsConditionsForgotPassword}>
                        <Checkbox color="black" style={{borderRadius: 5}} value={checkedTermsConditions} onValueChange={setCheckedTermsConditions}/>
                        <Text>Terms & Conditions</Text>
                    </View>
                </View>
                {/* Create Account button */}
                {authError && <Text style={{ color: "red", textAlign: "center" }}>{authError}</Text>}
                <Pressable disabled={isSubmitting} onPress={() => void handleSubmit(onSubmit)()}>
                    <View style={styles.signupButton}>
                        {/* Show a loading indicator while the form is submitting, otherwise show the "CREATE ACCOUNT" text */}
                        {isSubmitting ? (<ActivityIndicator size="small" color="black" />) : (<Text style={styles.signupButtonText}>CREATE ACCOUNT</Text>)}
                    </View>
                </Pressable>
                <Pressable onPress={() => router.replace('/logIn')}>
                    <View style={styles.logIn}>
                        <Text style={{color: "black", fontWeight: "bold", fontSize: 14}}>Already have an account?</Text>
                        <Text style={{color: "grey", fontWeight: "bold", fontSize: 14}}>Log In</Text>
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
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    signupButtonText: {
        color: '#4a475c',
        fontSize: 30,
        fontWeight: 'bold',
    },
    signupButton: {
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 10,
        backgroundColor: '#e2e1f4',
        borderWidth: 1,
        height: 80,
        width: 280,
    },
    forms: {
      width: '100%',
      gap: 25,
    },
    logIn: {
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
    dateForm: {
      flexDirection: "row",
    },
    formTitle: {
      fontSize: 30,
      fontWeight: "bold",
    },
    datePicker: {
        backgroundColor: "lightgrey",
        borderRadius: 20,
        padding: 10,
    },
    formTitleAndroid: {
      fontSize: 30,
      fontWeight: "bold",
    },
    dateSection: {
      width: "80%",
      marginLeft: "10%",
    },
});
