import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { User } from "@supabase/supabase-js";
import {
    storeSession,
    clearSession,
    generateDeviceFingerprint,
} from "@/lib/auth-utils";
import type { RegistrationFormData, LoginFormData } from "@/lib/auth-validation";

export interface AuthUser extends User {
    userType?: "buyer" | "seller" | "agent";
    phone?: string;
    agencyName?: string;
    reraNumber?: string;
    kycStatus?: string;
}

export const useAuth = () => {
    const [user, setUser] = useState<AuthUser | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Check for existing session on mount
    useEffect(() => {
        checkSession();

        // Listen for auth state changes
        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange(async (event, session) => {
            if (session?.user) {
                const userData = await getUserData(session.user.id);
                setUser({ ...session.user, ...userData });
            } else {
                setUser(null);
            }
            setLoading(false);
        });

        return () => {
            subscription.unsubscribe();
        };
    }, []);

    const checkSession = async () => {
        try {
            const {
                data: { session },
            } = await supabase.auth.getSession();

            if (session?.user) {
                const userData = await getUserData(session.user.id);
                setUser({ ...session.user, ...userData });
            }
        } catch (err) {
            console.error("Session check error:", err);
        } finally {
            setLoading(false);
        }
    };

    const getUserData = async (userId: string) => {
        try {
            // Fetch additional user data from profiles table
            const { data, error } = await supabase
                .from("profiles")
                .select("*")
                .eq("id", userId)
                .single();

            if (error) throw error;
            return data;
        } catch (err) {
            console.error("Error fetching user data:", err);
            return {};
        }
    };

    const signUp = async (formData: RegistrationFormData) => {
        try {
            setLoading(true);
            setError(null);

            const deviceFingerprint = generateDeviceFingerprint();

            // Sign up with Supabase
            const { data, error: signUpError } = await supabase.auth.signUp({
                email: formData.email,
                password: formData.password,
                options: {
                    data: {
                        name: formData.name,
                        phone: formData.phone,
                        user_type: formData.userType,
                        agency_name: formData.agencyName,
                        rera_number: formData.reraNumber,
                        device_fingerprint: deviceFingerprint,
                    },
                },
            });

            if (signUpError) throw signUpError;

            if (data.user) {
                // Create profile entry
                const { error: profileError } = await supabase.from("profiles").insert({
                    id: data.user.id,
                    name: formData.name,
                    email: formData.email,
                    phone: formData.phone,
                    user_type: formData.userType,
                    agency_name: formData.agencyName,
                    rera_number: formData.reraNumber,
                    kyc_status: "basic",
                });

                if (profileError) {
                    console.error("Profile creation error:", profileError);
                }

                return {
                    success: true,
                    user: data.user,
                    needsEmailVerification: !data.user.email_confirmed_at,
                };
            }

            return { success: false, error: "Registration failed" };
        } catch (err: any) {
            const errorMessage = err.message || "Registration failed";
            setError(errorMessage);
            return { success: false, error: errorMessage };
        } finally {
            setLoading(false);
        }
    };

    const login = async (formData: LoginFormData) => {
        try {
            setLoading(true);
            setError(null);

            const deviceFingerprint = generateDeviceFingerprint();

            const { data, error: loginError } = await supabase.auth.signInWithPassword({
                email: formData.email,
                password: formData.password,
            });

            if (loginError) throw loginError;

            if (data.session) {
                storeSession(data.session.access_token, data.session.refresh_token);

                // Log login event
                await supabase.from("auth_logs").insert({
                    user_id: data.user.id,
                    event_type: "login",
                    device_fingerprint: deviceFingerprint,
                    ip_address: "", // Would be populated by backend
                    success: true,
                });

                const userData = await getUserData(data.user.id);
                setUser({ ...data.user, ...userData });

                return { success: true, user: data.user };
            }

            return { success: false, error: "Login failed" };
        } catch (err: any) {
            const errorMessage = err.message || "Login failed";
            setError(errorMessage);

            // Log failed login attempt
            try {
                await supabase.from("auth_logs").insert({
                    user_id: null,
                    event_type: "login_failed",
                    device_fingerprint: generateDeviceFingerprint(),
                    success: false,
                    error_message: errorMessage,
                });
            } catch (logError) {
                console.error("Failed to log error:", logError);
            }

            return { success: false, error: errorMessage };
        } finally {
            setLoading(false);
        }
    };

    const logout = async () => {
        try {
            setLoading(true);
            const { error } = await supabase.auth.signOut();
            if (error) throw error;

            clearSession();
            setUser(null);
            return { success: true };
        } catch (err: any) {
            const errorMessage = err.message || "Logout failed";
            setError(errorMessage);
            return { success: false, error: errorMessage };
        } finally {
            setLoading(false);
        }
    };

    const resetPassword = async (email: string) => {
        try {
            setLoading(true);
            setError(null);

            const { error } = await supabase.auth.resetPasswordForEmail(email, {
                redirectTo: `${window.location.origin}/reset-password`,
            });

            if (error) throw error;

            return { success: true };
        } catch (err: any) {
            const errorMessage = err.message || "Password reset failed";
            setError(errorMessage);
            return { success: false, error: errorMessage };
        } finally {
            setLoading(false);
        }
    };

    return {
        user,
        loading,
        error,
        signUp,
        login,
        logout,
        resetPassword,
        isAuthenticated: !!user,
    };
};
