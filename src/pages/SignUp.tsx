import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { useVerification } from "@/hooks/useVerification";
import { RegistrationForm } from "@/components/auth/RegistrationForm";
import { VerificationStep } from "@/components/auth/VerificationStep";
import { Card } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { CheckCircle2, AlertCircle } from "lucide-react";
import type { RegistrationFormData } from "@/lib/auth-validation";

type Step = "register" | "verify-email" | "verify-phone" | "complete";

const SignUp = () => {
    const navigate = useNavigate();
    const { signUp, loading: authLoading } = useAuth();
    const {
        sendEmailVerification,
        sendSMSVerification,
        verifyEmailCode,
        verifySMSCode,
        resendCode,
        timeRemaining,
        canResend,
        loading: verificationLoading,
    } = useVerification();

    const [currentStep, setCurrentStep] = useState<Step>("register");
    const [formData, setFormData] = useState<RegistrationFormData | null>(null);
    const [userId, setUserId] = useState<string>("");
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);

    const handleRegistration = async (data: RegistrationFormData) => {
        setError(null);
        setFormData(data);

        const result = await signUp(data);

        if (result.success && result.user) {
            setUserId(result.user.id);
            setSuccess("Account created successfully!");

            if (result.needsEmailVerification) {
                // Send email verification
                await sendEmailVerification(result.user.id);
                setCurrentStep("verify-email");
            } else {
                setCurrentStep("verify-phone");
            }
        } else {
            setError(result.error || "Registration failed");
        }
    };

    const handleEmailVerification = async (code: string) => {
        const result = await verifyEmailCode(userId, code);

        if (result.success) {
            setSuccess("Email verified successfully!");

            // Send SMS verification
            if (formData?.phone) {
                await sendSMSVerification(formData.phone);
            }

            setTimeout(() => {
                setCurrentStep("verify-phone");
            }, 1500);
        }

        return result;
    };

    const handlePhoneVerification = async (code: string) => {
        if (!formData?.phone) {
            return { success: false, error: "Phone number not found" };
        }

        const result = await verifySMSCode(formData.phone, code);

        if (result.success) {
            setSuccess("Phone verified successfully!");

            setTimeout(() => {
                setCurrentStep("complete");

                // Redirect based on user type
                setTimeout(() => {
                    if (formData.userType === "agent") {
                        navigate("/agent-verification");
                    } else {
                        navigate("/");
                    }
                }, 2000);
            }, 1500);
        }

        return result;
    };

    const handleResendEmail = async () => {
        return resendCode("email", userId);
    };

    const handleResendSMS = async () => {
        if (!formData?.phone) {
            return { success: false, error: "Phone number not found" };
        }
        return resendCode("sms", formData.phone);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
            <div className="w-full max-w-6xl">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                    {/* Left Side - Branding */}
                    <div className="hidden md:block space-y-6">
                        <div>
                            <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                Dama_vision
                            </h1>
                            <p className="text-xl text-gray-600 dark:text-gray-400 mt-2">
                                Property Management Platform
                            </p>
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-start gap-3">
                                <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                                <div>
                                    <h3 className="font-semibold text-gray-900 dark:text-white">
                                        Verified Listings
                                    </h3>
                                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                                        All properties verified by RERA-certified agents
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                                <div>
                                    <h3 className="font-semibold text-gray-900 dark:text-white">
                                        Secure Transactions
                                    </h3>
                                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                                        Bank-level security for all your transactions
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                                <div>
                                    <h3 className="font-semibold text-gray-900 dark:text-white">
                                        UAE Compliant
                                    </h3>
                                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                                        Fully compliant with UAE real estate regulations
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Side - Form */}
                    <Card className="p-8 backdrop-blur-sm bg-white/80 dark:bg-gray-900/80 shadow-2xl">
                        <div className="space-y-6">
                            {/* Header */}
                            <div className="text-center">
                                <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                                    {currentStep === "register" && "Create Account"}
                                    {currentStep === "verify-email" && "Verify Email"}
                                    {currentStep === "verify-phone" && "Verify Phone"}
                                    {currentStep === "complete" && "All Set!"}
                                </h2>
                                <p className="text-gray-600 dark:text-gray-400 mt-2">
                                    {currentStep === "register" &&
                                        "Join thousands of users on Dama_vision"}
                                    {currentStep === "verify-email" &&
                                        "Check your email for verification code"}
                                    {currentStep === "verify-phone" &&
                                        "Enter the code sent to your phone"}
                                    {currentStep === "complete" &&
                                        "Your account is ready to use!"}
                                </p>
                            </div>

                            {/* Error Alert */}
                            {error && (
                                <Alert variant="destructive">
                                    <AlertCircle className="h-4 w-4" />
                                    <AlertDescription>{error}</AlertDescription>
                                </Alert>
                            )}

                            {/* Success Alert */}
                            {success && (
                                <Alert className="border-green-500 text-green-700 dark:text-green-400">
                                    <CheckCircle2 className="h-4 w-4" />
                                    <AlertDescription>{success}</AlertDescription>
                                </Alert>
                            )}

                            {/* Step Content */}
                            {currentStep === "register" && (
                                <RegistrationForm
                                    onSubmit={handleRegistration}
                                    loading={authLoading}
                                />
                            )}

                            {currentStep === "verify-email" && formData && (
                                <VerificationStep
                                    type="email"
                                    target={formData.email}
                                    onVerify={handleEmailVerification}
                                    onResend={handleResendEmail}
                                    timeRemaining={timeRemaining}
                                    canResend={canResend}
                                />
                            )}

                            {currentStep === "verify-phone" && formData && (
                                <VerificationStep
                                    type="sms"
                                    target={formData.phone}
                                    onVerify={handlePhoneVerification}
                                    onResend={handleResendSMS}
                                    timeRemaining={timeRemaining}
                                    canResend={canResend}
                                />
                            )}

                            {currentStep === "complete" && (
                                <div className="text-center space-y-4 py-8">
                                    <div className="w-20 h-20 mx-auto bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center">
                                        <CheckCircle2 className="w-12 h-12 text-green-600 dark:text-green-400" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                                        Welcome to Dama_vision!
                                    </h3>
                                    <p className="text-gray-600 dark:text-gray-400">
                                        {formData?.userType === "agent"
                                            ? "Please complete your agent verification to start listing properties"
                                            : "You can now start exploring properties"}
                                    </p>
                                </div>
                            )}

                            {/* Sign In Link */}
                            {currentStep === "register" && (
                                <div className="text-center text-sm">
                                    <span className="text-gray-600 dark:text-gray-400">
                                        Already have an account?{" "}
                                    </span>
                                    <Link
                                        to="/login"
                                        className="text-blue-600 hover:text-blue-700 dark:text-blue-400 font-medium hover:underline"
                                    >
                                        Sign in
                                    </Link>
                                </div>
                            )}
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default SignUp;
