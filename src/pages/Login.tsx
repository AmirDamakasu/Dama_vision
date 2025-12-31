import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { LoginForm } from "@/components/auth/LoginForm";
import { Card } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle, Lock, Shield, Zap } from "lucide-react";
import type { LoginFormData } from "@/lib/auth-validation";

const Login = () => {
    const navigate = useNavigate();
    const { login, loading } = useAuth();
    const [error, setError] = useState<string | null>(null);

    const handleLogin = async (data: LoginFormData) => {
        setError(null);

        const result = await login(data);

        if (result.success) {
            // Redirect to home or dashboard
            navigate("/");
        } else {
            setError(result.error || "Login failed");
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
            <div className="w-full max-w-6xl">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                    {/* Left Side - Branding */}
                    <div className="hidden md:block space-y-6">
                        <div>
                            <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                Welcome Back
                            </h1>
                            <p className="text-xl text-gray-600 dark:text-gray-400 mt-2">
                                Sign in to continue to Dama_vision
                            </p>
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-start gap-3">
                                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                                    <Lock className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-900 dark:text-white">
                                        Secure Login
                                    </h3>
                                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                                        Multi-factor authentication and risk-based security
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                                    <Shield className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-900 dark:text-white">
                                        Data Protection
                                    </h3>
                                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                                        Your information is encrypted and secure
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <div className="w-12 h-12 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                                    <Zap className="w-6 h-6 text-green-600 dark:text-green-400" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-900 dark:text-white">
                                        Instant Access
                                    </h3>
                                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                                        Quick login to access all your saved properties
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Trust Badges */}
                        <div className="pt-6 border-t border-gray-200 dark:border-gray-700">
                            <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                                Trusted by thousands of users
                            </p>
                            <div className="flex gap-4 items-center">
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                                        <span className="text-white text-xs font-bold">✓</span>
                                    </div>
                                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                        RERA Verified
                                    </span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                                        <Lock className="w-4 h-4 text-white" />
                                    </div>
                                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                        SSL Secured
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Side - Login Form */}
                    <Card className="p-8 backdrop-blur-sm bg-white/80 dark:bg-gray-900/80 shadow-2xl">
                        <div className="space-y-6">
                            {/* Header */}
                            <div className="text-center">
                                <div className="w-16 h-16 mx-auto bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mb-4">
                                    <Lock className="w-8 h-8 text-white" />
                                </div>
                                <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                                    Sign In
                                </h2>
                                <p className="text-gray-600 dark:text-gray-400 mt-2">
                                    Enter your credentials to access your account
                                </p>
                            </div>

                            {/* Error Alert */}
                            {error && (
                                <Alert variant="destructive">
                                    <AlertCircle className="h-4 w-4" />
                                    <AlertDescription>{error}</AlertDescription>
                                </Alert>
                            )}

                            {/* Login Form */}
                            <LoginForm onSubmit={handleLogin} loading={loading} />

                            {/* Sign Up Link */}
                            <div className="text-center text-sm">
                                <span className="text-gray-600 dark:text-gray-400">
                                    Don't have an account?{" "}
                                </span>
                                <Link
                                    to="/signup"
                                    className="text-blue-600 hover:text-blue-700 dark:text-blue-400 font-medium hover:underline"
                                >
                                    Create one now
                                </Link>
                            </div>

                            {/* Security Notice */}
                            <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                                <p className="text-xs text-center text-gray-500 dark:text-gray-400">
                                    By signing in, you agree to our{" "}
                                    <Link to="/terms" className="underline hover:text-gray-700">
                                        Terms of Service
                                    </Link>{" "}
                                    and{" "}
                                    <Link to="/privacy" className="underline hover:text-gray-700">
                                        Privacy Policy
                                    </Link>
                                </p>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default Login;
