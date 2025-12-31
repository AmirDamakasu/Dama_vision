import { useState, useCallback, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { generateOTP } from "@/lib/auth-utils";

export const useVerification = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [timeRemaining, setTimeRemaining] = useState(300); // 5 minutes
    const [canResend, setCanResend] = useState(false);

    // Countdown timer
    useEffect(() => {
        if (timeRemaining <= 0) {
            setCanResend(true);
            return;
        }

        const timer = setInterval(() => {
            setTimeRemaining((prev) => {
                if (prev <= 1) {
                    setCanResend(true);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [timeRemaining]);

    const sendEmailVerification = useCallback(async (userId: string) => {
        try {
            setLoading(true);
            setError(null);

            // In a real implementation, this would call your backend API
            // For now, we'll use Supabase's built-in email verification
            const { error } = await supabase.auth.resend({
                type: "signup",
                email: "", // Would need to get from user context
            });

            if (error) throw error;

            setTimeRemaining(300);
            setCanResend(false);

            return { success: true };
        } catch (err: any) {
            const errorMessage = err.message || "Failed to send verification email";
            setError(errorMessage);
            return { success: false, error: errorMessage };
        } finally {
            setLoading(false);
        }
    }, []);

    const sendSMSVerification = useCallback(async (phone: string) => {
        try {
            setLoading(true);
            setError(null);

            // Generate OTP
            const otp = generateOTP(6);

            // In a real implementation, this would call your backend API
            // to send SMS via Unifonic/Infobip
            console.log("SMS OTP:", otp, "to", phone);

            // Store OTP in database for verification
            const { error } = await supabase.from("verification_codes").insert({
                phone,
                code: otp,
                type: "sms",
                expires_at: new Date(Date.now() + 5 * 60 * 1000).toISOString(),
            });

            if (error) throw error;

            setTimeRemaining(300);
            setCanResend(false);

            return { success: true };
        } catch (err: any) {
            const errorMessage = err.message || "Failed to send SMS verification";
            setError(errorMessage);
            return { success: false, error: errorMessage };
        } finally {
            setLoading(false);
        }
    }, []);

    const verifyEmailCode = useCallback(async (userId: string, code: string) => {
        try {
            setLoading(true);
            setError(null);

            // In a real implementation, verify with backend
            // For now, we'll check against stored codes
            const { data, error } = await supabase
                .from("verification_codes")
                .select("*")
                .eq("user_id", userId)
                .eq("code", code)
                .eq("type", "email")
                .single();

            if (error || !data) {
                throw new Error("Invalid verification code");
            }

            // Check if expired
            if (new Date(data.expires_at) < new Date()) {
                throw new Error("Verification code has expired");
            }

            // Mark as verified
            const { error: updateError } = await supabase
                .from("profiles")
                .update({ email_verified: true })
                .eq("id", userId);

            if (updateError) throw updateError;

            // Delete used code
            await supabase.from("verification_codes").delete().eq("id", data.id);

            return { success: true };
        } catch (err: any) {
            const errorMessage = err.message || "Verification failed";
            setError(errorMessage);
            return { success: false, error: errorMessage };
        } finally {
            setLoading(false);
        }
    }, []);

    const verifySMSCode = useCallback(async (phone: string, code: string) => {
        try {
            setLoading(true);
            setError(null);

            const { data, error } = await supabase
                .from("verification_codes")
                .select("*")
                .eq("phone", phone)
                .eq("code", code)
                .eq("type", "sms")
                .single();

            if (error || !data) {
                throw new Error("Invalid verification code");
            }

            // Check if expired
            if (new Date(data.expires_at) < new Date()) {
                throw new Error("Verification code has expired");
            }

            // Mark phone as verified
            const { error: updateError } = await supabase
                .from("profiles")
                .update({ phone_verified: true })
                .eq("phone", phone);

            if (updateError) throw updateError;

            // Delete used code
            await supabase.from("verification_codes").delete().eq("id", data.id);

            return { success: true };
        } catch (err: any) {
            const errorMessage = err.message || "Verification failed";
            setError(errorMessage);
            return { success: false, error: errorMessage };
        } finally {
            setLoading(false);
        }
    }, []);

    const resendCode = useCallback(
        async (type: "email" | "sms", target: string) => {
            if (!canResend) {
                setError("Please wait before requesting a new code");
                return { success: false, error: "Too soon to resend" };
            }

            if (type === "email") {
                return sendEmailVerification(target);
            } else {
                return sendSMSVerification(target);
            }
        },
        [canResend, sendEmailVerification, sendSMSVerification]
    );

    return {
        loading,
        error,
        timeRemaining,
        canResend,
        sendEmailVerification,
        sendSMSVerification,
        verifyEmailCode,
        verifySMSCode,
        resendCode,
    };
};
