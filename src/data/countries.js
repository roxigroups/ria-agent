export const COUNTRIES = [
  { name: "India", code: "IN", dialCode: "+91", flag: "🇮🇳", placeholder: "98765 43210" },
  { name: "United States", code: "US", dialCode: "+1", flag: "🇺🇸", placeholder: "(555) 000-0000" },
  { name: "United Kingdom", code: "GB", dialCode: "+44", flag: "🇬🇧", placeholder: "7911 123456" },
  { name: "United Arab Emirates", code: "AE", dialCode: "+971", flag: "🇦🇪", placeholder: "50 123 4567" },
  { name: "Singapore", code: "SG", dialCode: "+65", flag: "🇸🇬", placeholder: "8123 4567" },
  { name: "Canada", code: "CA", dialCode: "+1", flag: "🇨🇦", placeholder: "(555) 000-0000" },
  { name: "Australia", code: "AU", dialCode: "+61", flag: "🇦🇺", placeholder: "412 345 678" },
  { name: "Germany", code: "DE", dialCode: "+49", flag: "🇩🇪", placeholder: "151 23456789" },
  { name: "France", code: "FR", dialCode: "+33", flag: "🇫🇷", placeholder: "6 12 34 56 78" },
  { name: "Saudi Arabia", code: "SA", dialCode: "+966", flag: "🇸🇦", placeholder: "50 123 4567" },
  { name: "Qatar", code: "QA", dialCode: "+974", flag: "🇶🇦", placeholder: "3312 3456" },
  { name: "Kuwait", code: "KW", dialCode: "+965", flag: "🇰🇼", placeholder: "5123 4567" },
  { name: "Oman", code: "OM", dialCode: "+968", flag: "🇴🇲", placeholder: "9123 4567" },
  { name: "Bahrain", code: "BH", dialCode: "+973", flag: "🇧🇭", placeholder: "3612 3456" },
  { name: "Japan", code: "JP", dialCode: "+81", flag: "🇯🇵", placeholder: "90 1234 5678" },
  { name: "Malaysia", code: "MY", dialCode: "+60", flag: "🇲🇾", placeholder: "12-345 6789" },
  { name: "Indonesia", code: "ID", dialCode: "+62", flag: "🇮🇩", placeholder: "812-3456-789" },
  { name: "Philippines", code: "PH", dialCode: "+63", flag: "🇵🇭", placeholder: "917 123 4567" },
  { name: "Vietnam", code: "VN", dialCode: "+84", flag: "🇻🇳", placeholder: "91 234 5678" },
  { name: "Thailand", code: "TH", dialCode: "+66", flag: "🇹🇭", placeholder: "81 234 5678" },
  { name: "South Africa", code: "ZA", dialCode: "+27", flag: "🇿🇦", placeholder: "71 123 4567" },
  { name: "Nigeria", code: "NG", dialCode: "+234", flag: "🇳🇬", placeholder: "802 123 4567" },
  { name: "Kenya", code: "KE", dialCode: "+254", flag: "🇰🇪", placeholder: "712 345678" },
  { name: "Brazil", code: "BR", dialCode: "+55", flag: "🇧🇷", placeholder: "11 91234-5678" },
  { name: "Mexico", code: "MX", dialCode: "+52", flag: "🇲🇽", placeholder: "55 1234 5678" },
  { name: "Netherlands", code: "NL", dialCode: "+31", flag: "🇳🇱", placeholder: "6 12345678" },
  { name: "Switzerland", code: "CH", dialCode: "+41", flag: "🇨🇭", placeholder: "78 123 45 67" },
  { name: "New Zealand", code: "NZ", dialCode: "+64", flag: "🇳🇿", placeholder: "21 123 4567" },
];

export const DEFAULT_COUNTRY = COUNTRIES[0];

export function findCountryByDial(dialCode) {
  return COUNTRIES.find((c) => c.dialCode === dialCode) || DEFAULT_COUNTRY;
}
