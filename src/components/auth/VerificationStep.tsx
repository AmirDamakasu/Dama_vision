import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatTimeRemaining } from "@/lib/auth-utils";
import { Loader2, Mail, Smartphone } from "lucide-react";

interface VerificationStepProps {
    type: "email" | "sms";
    target: string; // email or phone number
    onVerify: (code: string) => Promise<{ success: boolean; error?: string }>;
    onResend: () => Promise<{ success: boolean; error?: string }>;
    timeRemaining: number;
    canResend: boolean;
}

export const VerificationStep = ({
    type,
    target,
    onVerify,
    onResend,
    timeRemaining,
    canResend,
}: VerificationStepProps) => {
    const [code, setCode] = useState(["", "", "", "", "", ""]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

    useEffect(() => {
        // Focus first input on mount
        inputRefs.current[0]?.focus();
    }, []);

    const handleChange = (index: number, value: string) => {
        if (!/^\d*$/.test(value)) return; // Only allow digits

        const newCode = [...code];
        newCode[index] = value.slice(-1); // Only take last character
        setCode(newCode);
        setError(null);

        // Auto-focus next input
        if (value && index < 5) {
            inputRefs.current[index + 1]?.focus();
        }

        // Auto-submit when all fields are filled
        if (newCode.every((digit) => digit !== "") && index === 5) {
            handleVerify(newCode.join(""));
        }
    };

    const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
        if (e.key === "Backspace" && !code[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    const handlePaste = (e: React.ClipboardEvent) => {
        e.preventDefault();
        const pastedData = e.clipboardData.getData("text").replace(/\D/g, "");

        if (pastedData.length === 6) {
            const newCode = pastedData.split("");
            setCode(newCode);
            inputRefs.current[5]?.focus();
            handleVerify(pastedData);
        }
    };

    const handleVerify = async (verificationCode: string) => {
        setLoading(true);
        setError(null);

        const result = await onVerify(verificationCode);

        if (result.success) {
            setSuccess(true);
        } else {
            setError(result.error || "Verification failed");
            setCode(["", "", "", "", "", ""]);
            inputRefs.current[0]?.focus();
        }

        setLoading(false);
    };

    const handleResend = async () => {
        if (!canResend) return;

        setLoading(true);
        setError(null);

        const result = await onResend();

        if (!result.success) {
            setError(result.error || "Failed to resend code");
        }

        setLoading(false);
    };

    const Icon = type === "email" ? Mail : Smartphone;

    return (
        <div className="w-full max-w-md mx-auto space-y-6">
            {/* Header */}
            <div className="text-center space-y-2">
                <div className="w-16 h-16 mx-auto bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                    <Icon className="w-8 h-8 text-white" />
                </div>

                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    Verify Your {type === "email" ? "Email" : "Phone"}
                </h2>

                <p className="text-gray-600 dark:text-gray-400">
                    We've sent a 6-digit code to{" "}
                    <span className="font-medium text-gray-900 dark:text-white">
                        {target}
                    </span>
                </p>
            </div>

            {/* OTP Input */}
            <div className="space-y-4">
                <div className="flex gap-2 justify-center" onPaste={handlePaste}>
                    {code.map((digit, index) => (
                        <Input
                            key={index}
                            ref={(el) => (inputRefs.current[index] = el)}
                            type="text"
                            inputMode="numeric"
                            maxLength={1}
                            value={digit}
                            onChange={(e) => handleChange(index, e.target.value)}
                            onKeyDown={(e) => handleKeyDown(index, e)}
                            className={`w-12 h-14 text-center text-xl font-bold ${error
                                    ? "border-red-500"
                                    : success
                                        ? "border-green-500"
                                        : ""
                                }`}
                            disabled={loading || success}
                        />
                    ))}
                </div>

                {error && (
                    <p className="text-sm text-red-500 text-center">{error}</p>
                )}

                {success && (
                    <p className="text-sm text-green-500 text-center flex items-center justify-center gap-2">
                        <span className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center text-white text-xs">
                            ✓
                        </span>
                        Verification successful!
                    </p>
                )}
            </div>

            {/* Resend Button */}
            <div className="text-center space-y-2">
                {!canResend ? (
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                        Resend code in{" "}
                        <span className="font-medium text-blue-600 dark:text-blue-400">
                            {formatTimeRemaining(timeRemaining)}
                        </span>
                    </p>
                ) : (
                    <Button
                        variant="ghost"
                        onClick={handleResend}
                        disabled={loading}
                        className="text-blue-600 hover:text-blue-700 dark:text-blue-400"
                    >
                        {loading ? (
                            <>
                                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                Sending...
                            </>
                        ) : (
                            "Resend Code"
                        )}
                    </Button>
                )}
            </div>

            {/* Manual Verify Button (if needed) */}
            {code.every((digit) => digit !== "") && !success && (
                <Button
                    onClick={() => handleVerify(code.join(""))}
                    disabled={loading}
                    className="w-full"
                >
                    {loading ? (
                        <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            Verifying...
                        </>
                    ) : (
                        "Verify Code"
                    )}
                </Button>
            )}
        </div>
    );
};
