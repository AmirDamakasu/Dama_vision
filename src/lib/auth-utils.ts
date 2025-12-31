// Authentication utility functions

// Generate device fingerprint
export const generateDeviceFingerprint = (): string => {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    if (ctx) {
        ctx.textBaseline = "top";
        ctx.font = "14px 'Arial'";
        ctx.textBaseline = "alphabetic";
        ctx.fillStyle = "#f60";
        ctx.fillRect(125, 1, 62, 20);
        ctx.fillStyle = "#069";
        ctx.fillText("Browser Fingerprint", 2, 15);
    }

    const fingerprint = {
        userAgent: navigator.userAgent,
        language: navigator.language,
        colorDepth: screen.colorDepth,
        deviceMemory: (navigator as any).deviceMemory,
        hardwareConcurrency: navigator.hardwareConcurrency,
        screenResolution: `${screen.width}x${screen.height}`,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        canvas: canvas.toDataURL(),
    };

    return btoa(JSON.stringify(fingerprint)).slice(0, 32);
};

// Calculate risk score based on various factors
export const calculateRiskScore = (factors: {
    isNewDevice?: boolean;
    isVPN?: boolean;
    failedAttempts?: number;
    unusualTime?: boolean;
    locationMismatch?: boolean;
}): number => {
    let score = 0;

    if (factors.isNewDevice) score += 20;
    if (factors.isVPN) score += 30;
    if (factors.failedAttempts) score += factors.failedAttempts * 10;
    if (factors.unusualTime) score += 15;
    if (factors.locationMismatch) score += 25;

    return Math.min(score, 100);
};

// Get risk level from score
export const getRiskLevel = (
    score: number
): "low" | "medium" | "high" => {
    if (score <= 30) return "low";
    if (score <= 70) return "medium";
    return "high";
};

// Generate random OTP code
export const generateOTP = (length: number = 6): string => {
    const digits = "0123456789";
    let otp = "";

    for (let i = 0; i < length; i++) {
        otp += digits[Math.floor(Math.random() * digits.length)];
    }

    return otp;
};

// Format time remaining for OTP expiry
export const formatTimeRemaining = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
};

// Store session data
export const storeSession = (token: string, refreshToken?: string) => {
    localStorage.setItem("access_token", token);
    if (refreshToken) {
        localStorage.setItem("refresh_token", refreshToken);
    }
};

// Clear session data
export const clearSession = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("user");
};

// Get stored token
export const getStoredToken = (): string | null => {
    return localStorage.getItem("access_token");
};

// Check if user is authenticated
export const isAuthenticated = (): boolean => {
    return !!getStoredToken();
};

// Parse JWT token (basic - for display purposes only)
export const parseJWT = (token: string): any => {
    try {
        const base64Url = token.split(".")[1];
        const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
        const jsonPayload = decodeURIComponent(
            atob(base64)
                .split("")
                .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
                .join("")
        );
        return JSON.parse(jsonPayload);
    } catch (error) {
        return null;
    }
};

// Check if token is expired
export const isTokenExpired = (token: string): boolean => {
    const decoded = parseJWT(token);
    if (!decoded || !decoded.exp) return true;

    const currentTime = Date.now() / 1000;
    return decoded.exp < currentTime;
};

// Debounce function for input validation
export const debounce = <T extends (...args: any[]) => any>(
    func: T,
    wait: number
): ((...args: Parameters<T>) => void) => {
    let timeout: NodeJS.Timeout;

    return (...args: Parameters<T>) => {
        clearTimeout(timeout);
        timeout = setTimeout(() => func(...args), wait);
    };
};

// Sanitize user input
export const sanitizeInput = (input: string): string => {
    return input
        .trim()
        .replace(/[<>]/g, "") // Remove potential HTML tags
        .slice(0, 1000); // Limit length
};
