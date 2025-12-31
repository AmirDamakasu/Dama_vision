import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
    registrationSchema,
    type RegistrationFormData,
} from "@/lib/auth-validation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card } from "@/components/ui/card";
import { PhoneInput } from "./PhoneInput";
import { PasswordStrength } from "./PasswordStrength";
import { Eye, EyeOff, Loader2, User, Building2, UserCheck } from "lucide-react";

interface RegistrationFormProps {
    onSubmit: (data: RegistrationFormData) => Promise<void>;
    loading?: boolean;
}

export const RegistrationForm = ({
    onSubmit,
    loading = false,
}: RegistrationFormProps) => {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const {
        register,
        handleSubmit,
        watch,
        setValue,
        formState: { errors },
    } = useForm<RegistrationFormData>({
        resolver: zodResolver(registrationSchema),
        defaultValues: {
            userType: "buyer",
        },
    });

    const userType = watch("userType");
    const password = watch("password");
    const phone = watch("phone");

    const userTypes = [
        {
            value: "buyer",
            label: "Buyer",
            description: "Looking to buy or rent property",
            icon: User,
        },
        {
            value: "seller",
            label: "Seller",
            description: "Listing property for sale or rent",
            icon: Building2,
        },
        {
            value: "agent",
            label: "Agent",
            description: "Real estate professional (RERA verified)",
            icon: UserCheck,
        },
    ];

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* User Type Selection */}
            <div className="space-y-3">
                <Label className="text-base">I am a *</Label>
                <p className="text-xs text-gray-500 dark:text-gray-400 -mt-1">
                    Select your role (you can change this anytime)
                </p>
                <RadioGroup
                    value={userType}
                    onValueChange={(value) =>
                        setValue("userType", value as "buyer" | "seller" | "agent")
                    }
                    className="grid grid-cols-1 md:grid-cols-3 gap-3"
                >
                    {userTypes.map((type) => {
                        const Icon = type.icon;
                        const isSelected = userType === type.value;
                        return (
                            <Card
                                key={type.value}
                                className={`relative cursor-pointer transition-all duration-300 transform hover:scale-105 ${isSelected
                                        ? "border-2 border-blue-500 bg-blue-50 dark:bg-blue-950/30 shadow-lg ring-2 ring-blue-200 dark:ring-blue-800"
                                        : "border-2 border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-600 hover:shadow-md"
                                    }`}
                                onClick={() =>
                                    setValue("userType", type.value as "buyer" | "seller" | "agent")
                                }
                            >
                                <RadioGroupItem
                                    value={type.value}
                                    id={type.value}
                                    className="absolute top-4 right-4"
                                />
                                <label
                                    htmlFor={type.value}
                                    className="flex flex-col items-center p-6 cursor-pointer"
                                >
                                    <div className={`p-3 rounded-full mb-3 transition-colors ${isSelected
                                            ? "bg-blue-100 dark:bg-blue-900/40"
                                            : "bg-gray-100 dark:bg-gray-800"
                                        }`}>
                                        <Icon className={`w-8 h-8 transition-colors ${isSelected
                                                ? "text-blue-600 dark:text-blue-400"
                                                : "text-gray-600 dark:text-gray-400"
                                            }`} />
                                    </div>
                                    <span className={`font-semibold transition-colors ${isSelected
                                            ? "text-blue-700 dark:text-blue-300"
                                            : "text-gray-900 dark:text-white"
                                        }`}>
                                        {type.label}
                                    </span>
                                    <span className="text-xs text-gray-500 dark:text-gray-400 text-center mt-1">
                                        {type.description}
                                    </span>
                                </label>
                            </Card>
                        );
                    })}
                </RadioGroup>
                {errors.userType && (
                    <p className="text-sm text-red-500">{errors.userType.message}</p>
                )}
            </div>

            {/* Name */}
            <div className="space-y-2">
                <Label htmlFor="name">
                    Full Name <span className="text-red-500">*</span>
                </Label>
                <Input
                    id="name"
                    {...register("name")}
                    placeholder="John Smith"
                    className={errors.name ? "border-red-500" : ""}
                />
                {errors.name && (
                    <p className="text-sm text-red-500">{errors.name.message}</p>
                )}
            </div>

            {/* Email */}
            <div className="space-y-2">
                <Label htmlFor="email">
                    Email Address <span className="text-red-500">*</span>
                </Label>
                <Input
                    id="email"
                    type="email"
                    {...register("email")}
                    placeholder="john@example.com"
                    className={errors.email ? "border-red-500" : ""}
                />
                {errors.email && (
                    <p className="text-sm text-red-500">{errors.email.message}</p>
                )}
            </div>

            {/* Phone */}
            <PhoneInput
                value={phone || ""}
                onChange={(value) => setValue("phone", value)}
                error={errors.phone?.message}
            />

            {/* Password */}
            <div className="space-y-2">
                <Label htmlFor="password">
                    Password <span className="text-red-500">*</span>
                </Label>
                <div className="relative">
                    <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        {...register("password")}
                        placeholder="••••••••"
                        className={errors.password ? "border-red-500" : ""}
                    />
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                    >
                        {showPassword ? (
                            <EyeOff className="w-4 h-4" />
                        ) : (
                            <Eye className="w-4 h-4" />
                        )}
                    </button>
                </div>
                {errors.password && (
                    <p className="text-sm text-red-500">{errors.password.message}</p>
                )}
                <PasswordStrength password={password || ""} />
            </div>

            {/* Confirm Password */}
            <div className="space-y-2">
                <Label htmlFor="confirmPassword">
                    Confirm Password <span className="text-red-500">*</span>
                </Label>
                <div className="relative">
                    <Input
                        id="confirmPassword"
                        type={showConfirmPassword ? "text" : "password"}
                        {...register("confirmPassword")}
                        placeholder="••••••••"
                        className={errors.confirmPassword ? "border-red-500" : ""}
                    />
                    <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                    >
                        {showConfirmPassword ? (
                            <EyeOff className="w-4 h-4" />
                        ) : (
                            <Eye className="w-4 h-4" />
                        )}
                    </button>
                </div>
                {errors.confirmPassword && (
                    <p className="text-sm text-red-500">
                        {errors.confirmPassword.message}
                    </p>
                )}
            </div>

            {/* Agent-specific fields */}
            {userType === "agent" && (
                <>
                    <div className="space-y-2">
                        <Label htmlFor="agencyName">
                            Agency Name <span className="text-red-500">*</span>
                        </Label>
                        <Input
                            id="agencyName"
                            {...register("agencyName")}
                            placeholder="Dubai Prime Properties"
                            className={errors.agencyName ? "border-red-500" : ""}
                        />
                        {errors.agencyName && (
                            <p className="text-sm text-red-500">
                                {errors.agencyName.message}
                            </p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="reraNumber">
                            RERA Number <span className="text-red-500">*</span>
                        </Label>
                        <Input
                            id="reraNumber"
                            {...register("reraNumber")}
                            placeholder="RERA1234567"
                            className={errors.reraNumber ? "border-red-500" : ""}
                        />
                        {errors.reraNumber && (
                            <p className="text-sm text-red-500">
                                {errors.reraNumber.message}
                            </p>
                        )}
                        <p className="text-xs text-gray-500">
                            Your RERA license will be verified after registration
                        </p>
                    </div>
                </>
            )}

            {/* Submit Button */}
            <Button type="submit" className="w-full" size="lg" disabled={loading}>
                {loading ? (
                    <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Creating Account...
                    </>
                ) : (
                    "Create Account"
                )}
            </Button>
        </form>
    );
};
