import { Session, User } from "@supabase/supabase-js";
import { 
    createContext, 
    PropsWithChildren, 
    useContext, 
    useEffect, 
    useMemo, 
    useState 
} from "react";
import { supabase } from "../lib/supabase";
import type { RegistrationForm } from "../schema/registrationSchema";
import type { AuthenticationForm } from "../schema/authenticationSchema";

// Define the shape of the AuthContextType. This includes the session, user, loading state, and functions for authentication.
type AuthContextType = {
    session: Session | null;
    user: User | null;
    isLoading: boolean;
    LogIn: (authentication: AuthenticationForm) => Promise<void>;
    SignUp: (registration: RegistrationForm) => Promise<void>;
    SignOut: () => Promise<void>;
};

// Create the AuthContext with an undefined initial value. This context will be used to provide authentication state and functions to the rest of the application.
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// AuthProvider component that wraps the application and provides authentication state and functions to its children.
export function AuthProvider({ children }: PropsWithChildren) {
    const [session, setSession] = useState<Session | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    // Effect to handle session restoration and auth state changes.
    useEffect(() => {
        let isMounted = true;
        supabase.auth.getSession().then(({ data, error }) => {
            if (!isMounted) return;
            if (error) console.warn("Session restore failed: ", error.message);
            setSession(data.session ?? null);
            setIsLoading(false);
        });
        const {data: { subscription }, } = supabase.auth.onAuthStateChange((_event, nextSession) => {
            setSession(nextSession);
            setIsLoading(false);        
        });
        return () => {
            isMounted = false;
            subscription.unsubscribe();
        };
    }, []);

    // LogIn function that uses Supabase to authenticate a user with email and password.
    const LogIn: AuthContextType["LogIn"] = async (authentication) => {
        const { error } = await supabase.auth.signInWithPassword({ 
            email: authentication.email.trim(),
            password: authentication.passWord,
        });
        if(error) throw error;
    };

    // SignUp function that uses Supabase to register a new user with the provided registration data.
    const SignUp: AuthContextType["SignUp"] = async (registration) => {
        const { error } = await supabase.auth.signUp({ 
            email: registration.email.trim(),
            password: registration.passWord,
            options: {
                data: {
                    username: registration.userName.trim(),
                    first_name: registration.firstName.trim(),
                    last_name: registration.lastName.trim(),
                    phone_number: registration.phoneNumber,
                    date_of_birth: registration.dateOfBirth?.toISOString() ?? null,
                },
            },
        });
        if(error) throw error;
    };

    // SignOut function that uses Supabase to sign out the current user.
    const SignOut = async () => {
        const { error } = await supabase.auth.signOut();
        if(error) throw error;
    };

    // Memoize the context value to optimize performance and prevent unnecessary re-renders.
    const value = useMemo(() => ({
        session,
        user: session?.user ?? null,
        isLoading,
        LogIn,
        SignUp,
        SignOut,
    }), [session, isLoading]);

    // Provide the AuthContext to the children components, allowing them to access authentication state and functions.
    return<AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// Custom hook to access the AuthContext. This hook ensures that the context is used within an AuthProvider and provides type safety.
export function useAuth() {
    const context = useContext(AuthContext);
    if(!context) throw new Error("useAuth must be used within AuthProvider");
    return context;
}
