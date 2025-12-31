import { z } from "zod";

// International phone number validation - supports most countries
// Format: +[country code][number] (e.g., +971501234567, +14155551234, +447911123456)
const INTERNATIONAL_PHONE_REGEX = /^\+?[1-9]\d{1,14}$/;

// Password validation - minimum 8 chars, at least one uppercase, one lowercase, one number
const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

// RERA number validation
const RERA_NUMBER_REGEX = /^RERA\d{5,10}$/i;

// Emirates ID validation
const EMIRATES_ID_REGEX = /^784-\d{4}-\d{7}-\d$/;

// Registration schema
export const registrationSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters").max(100),
    email: z.string().email("Invalid email address"),
    password: z
        .string()
        .min(8, "Password must be at least 8 characters")
        .regex(
            PASSWORD_REGEX,
            "Password must contain uppercase, lowercase, and number"
        ),
    confirmPassword: z.string(),
    phone: z
        .string()
        .min(1, "Phone number is required")
        .regex(INTERNATIONAL_PHONE_REGEX, "Invalid phone number format")
        .transform((val) => {
            // Ensure phone starts with +
            if (!val.startsWith("+")) {
                return `+${val}`;
            }
            return val;
        }),
    userType: z.enum(["buyer", "seller", "agent"], {
        required_error: "Please select a user type",
    }),
    // Agent-specific fields (optional)
    agencyName: z.string().optional(),
    reraNumber: z.string().regex(RERA_NUMBER_REGEX, "Invalid RERA number").optional(),
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
}).refine((data) => {
    // If user type is agent, require agency name and RERA number
    if (data.userType === "agent") {
        return data.agencyName && data.reraNumber;
    }
    return true;
}, {
    message: "Agency name and RERA number are required for agents",
    path: ["agencyName"],
});

export type RegistrationFormData = z.infer<typeof registrationSchema>;

// Login schema
export const loginSchema = z.object({
    email: z.string().email("Invalid email address"),
    password: z.string().min(1, "Password is required"),
    rememberMe: z.boolean().optional().default(false),
});

export type LoginFormData = z.infer<typeof loginSchema>;

// Email verification schema
export const emailVerificationSchema = z.object({
    code: z
        .string()
        .length(6, "Code must be 6 digits")
        .regex(/^\d{6}$/, "Code must contain only numbers"),
});

export type EmailVerificationData = z.infer<typeof emailVerificationSchema>;

// Phone verification schema
export const phoneVerificationSchema = z.object({
    code: z
        .string()
        .length(6, "Code must be 6 digits")
        .regex(/^\d{6}$/, "Code must contain only numbers"),
});

export type PhoneVerificationData = z.infer<typeof phoneVerificationSchema>;

// Agent application schema
export const agentApplicationSchema = z.object({
    agencyName: z.string().min(2, "Agency name is required"),
    reraNumber: z.string().regex(RERA_NUMBER_REGEX, "Invalid RERA number"),
    officeAddress: z.string().min(10, "Office address is required"),
    officePhone: z.string().regex(INTERNATIONAL_PHONE_REGEX, "Invalid phone number"),
    yearsExperience: z.number().min(0).max(50),
    // Document URLs (uploaded to storage)
    reraLicenseFront: z.string().url().optional(),
    reraLicenseBack: z.string().url().optional(),
    emiratesIdFront: z.string().url().optional(),
    emiratesIdBack: z.string().url().optional(),
    tradeLicense: z.string().url().optional(),
});

export type AgentApplicationData = z.infer<typeof agentApplicationSchema>;

// Password strength checker
export const checkPasswordStrength = (password: string): {
    score: number;
    feedback: string[];
} => {
    const feedback: string[] = [];
    let score = 0;

    if (password.length >= 8) {
        score += 1;
    } else {
        feedback.push("At least 8 characters");
    }

    if (password.length >= 12) {
        score += 1;
    }

    if (/[a-z]/.test(password)) {
        score += 1;
    } else {
        feedback.push("One lowercase letter");
    }

    if (/[A-Z]/.test(password)) {
        score += 1;
    } else {
        feedback.push("One uppercase letter");
    }

    if (/\d/.test(password)) {
        score += 1;
    } else {
        feedback.push("One number");
    }

    if (/[^a-zA-Z\d]/.test(password)) {
        score += 1;
    } else {
        feedback.push("One special character (optional)");
    }

    return { score, feedback };
};

// Validate international phone number
export const validateInternationalPhone = (phone: string): boolean => {
    return INTERNATIONAL_PHONE_REGEX.test(phone);
};

// Format international phone number for display
export const formatInternationalPhone = (phone: string, countryCode: string): string => {
    const cleaned = phone.replace(/\D/g, "");

    // Remove country code from number if present
    const codeDigits = countryCode.replace(/\D/g, "");
    let number = cleaned;

    if (cleaned.startsWith(codeDigits)) {
        number = cleaned.slice(codeDigits.length);
    }

    // Format based on length (simple formatting)
    if (number.length <= 10) {
        const match = number.match(/^(\d{0,3})(\d{0,3})(\d{0,4})$/);
        if (match) {
            return `${countryCode} ${match[1]} ${match[2]} ${match[3]}`.trim();
        }
    }

    return `${countryCode} ${number}`;
};
