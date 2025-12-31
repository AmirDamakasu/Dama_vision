import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

interface PhoneInputProps {
    value: string;
    onChange: (value: string) => void;
    error?: string;
    label?: string;
    required?: boolean;
}

// Popular country codes
const COUNTRY_CODES = [
    { code: "+971", name: "🇦🇪 UAE", flag: "🇦🇪" },
    { code: "+1", name: "🇺🇸 USA/Canada", flag: "🇺🇸" },
    { code: "+44", name: "🇬🇧 UK", flag: "🇬🇧" },
    { code: "+91", name: "🇮🇳 India", flag: "🇮🇳" },
    { code: "+92", name: "🇵🇰 Pakistan", flag: "🇵🇰" },
    { code: "+20", name: "🇪🇬 Egypt", flag: "🇪🇬" },
    { code: "+966", name: "🇸🇦 Saudi Arabia", flag: "🇸🇦" },
    { code: "+974", name: "🇶🇦 Qatar", flag: "🇶🇦" },
    { code: "+965", name: "🇰🇼 Kuwait", flag: "🇰🇼" },
    { code: "+968", name: "🇴🇲 Oman", flag: "🇴🇲" },
    { code: "+973", name: "🇧🇭 Bahrain", flag: "🇧🇭" },
    { code: "+961", name: "🇱🇧 Lebanon", flag: "🇱🇧" },
    { code: "+962", name: "🇯🇴 Jordan", flag: "🇯🇴" },
    { code: "+33", name: "🇫🇷 France", flag: "🇫🇷" },
    { code: "+49", name: "🇩🇪 Germany", flag: "🇩🇪" },
    { code: "+39", name: "🇮🇹 Italy", flag: "🇮🇹" },
    { code: "+34", name: "🇪🇸 Spain", flag: "🇪🇸" },
    { code: "+86", name: "🇨🇳 China", flag: "🇨🇳" },
    { code: "+81", name: "🇯🇵 Japan", flag: "🇯🇵" },
    { code: "+82", name: "🇰🇷 South Korea", flag: "🇰🇷" },
    { code: "+61", name: "🇦🇺 Australia", flag: "🇦🇺" },
    { code: "+7", name: "🇷🇺 Russia", flag: "🇷🇺" },
    { code: "+55", name: "🇧🇷 Brazil", flag: "🇧🇷" },
    { code: "+27", name: "🇿🇦 South Africa", flag: "🇿🇦" },
];

export const PhoneInput = ({
    value,
    onChange,
    error,
    label = "Phone Number",
    required = true,
}: PhoneInputProps) => {
    const [countryCode, setCountryCode] = useState("+971"); // Default to UAE

    const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const input = e.target.value.replace(/\D/g, ""); // Remove non-digits

        // Combine country code with number
        const fullNumber = `${countryCode}${input}`;
        onChange(fullNumber);
    };

    const handleCountryChange = (newCode: string) => {
        setCountryCode(newCode);

        // Update the full number with new country code
        const phoneDigits = value.replace(/\D/g, "").replace(/^\d{1,4}/, ""); // Remove old country code
        onChange(`${newCode}${phoneDigits}`);
    };

    // Extract phone number without country code for display
    const getPhoneDigits = () => {
        if (!value) return "";

        const cleaned = value.replace(/\D/g, "");
        const codeDigits = countryCode.replace(/\D/g, "");

        if (cleaned.startsWith(codeDigits)) {
            return cleaned.slice(codeDigits.length);
        }

        return cleaned;
    };

    const formatDisplay = (phone: string) => {
        if (!phone) return "";

        // Simple formatting: add spaces every 3-4 digits
        const match = phone.match(/(\d{1,4})(\d{1,3})?(\d{1,4})?/);
        if (match) {
            return [match[1], match[2], match[3]].filter(Boolean).join(" ");
        }

        return phone;
    };

    const phoneDigits = getPhoneDigits();
    const selectedCountry = COUNTRY_CODES.find((c) => c.code === countryCode);

    return (
        <div className="space-y-2">
            {label && (
                <Label htmlFor="phone">
                    {label}
                    {required && <span className="text-red-500 ml-1">*</span>}
                </Label>
            )}

            <div className="flex gap-2">
                {/* Country Code Selector */}
                <div className="w-32">
                    <Select value={countryCode} onValueChange={handleCountryChange}>
                        <SelectTrigger>
                            <SelectValue>
                                {selectedCountry ? (
                                    <span className="flex items-center gap-1">
                                        <span>{selectedCountry.flag}</span>
                                        <span className="text-sm">{selectedCountry.code}</span>
                                    </span>
                                ) : (
                                    countryCode
                                )}
                            </SelectValue>
                        </SelectTrigger>
                        <SelectContent className="max-h-[300px]">
                            {COUNTRY_CODES.map((country) => (
                                <SelectItem key={country.code} value={country.code}>
                                    <span className="flex items-center gap-2">
                                        <span>{country.flag}</span>
                                        <span className="text-sm">{country.name}</span>
                                        <span className="text-xs text-gray-500">{country.code}</span>
                                    </span>
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                {/* Phone Number Input */}
                <div className="flex-1">
                    <Input
                        id="phone"
                        type="tel"
                        placeholder="123 456 7890"
                        value={formatDisplay(phoneDigits)}
                        onChange={handlePhoneChange}
                        className={error ? "border-red-500" : ""}
                    />
                </div>
            </div>

            {error && <p className="text-sm text-red-500">{error}</p>}

            {!error && phoneDigits.length > 0 && phoneDigits.length < 7 && (
                <p className="text-xs text-gray-500">
                    Enter a valid phone number
                </p>
            )}

            {phoneDigits.length >= 7 && !error && (
                <p className="text-xs text-green-600">
                    ✓ Valid phone number
                </p>
            )}
        </div>
    );
};
