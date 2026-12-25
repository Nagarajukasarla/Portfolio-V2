import phoneStep1Img from "@/assets/images/atithi/atithi-phone-step1.png";
import phoneStep2Img from "@/assets/images/atithi/atithi-phone-step2.png";
import phoneResidentsImg from "@/assets/images/atithi/atithi-phone-residents.png";
import phoneDailyStaysImg from "@/assets/images/atithi/atithi-phone-daily-stays.png";
import phoneRoomsImg from "@/assets/images/atithi/atithi-phone-rooms.png";
import phonePropertyImg from "@/assets/images/atithi/atithi-phone-property.png";

// TODO: Paste your MediaFire / direct APK download URL here once uploaded
export const ATITHI_DOWNLOAD_URL = "";
export const ATITHI_CONTACT_PHONE_DISPLAY = "9876543210";
export const ATITHI_CONTACT_PHONE_TEL = "tel:+919876543210";

export interface AtithiScreenItem {
    id: string;
    tabLabel: string;
    shortLabel: string;
    title: string;
    caption: string;
    badge: string;
    image: string;
    alt: string;
    highlights?: string[];
    floatingBadges?: {
        topRight: { label: string; value: string };
        bottomLeft: { label: string; value: string };
    };
}

export interface AtithiHighlightStat {
    value: string;
    label: string;
}

export interface AtithiOnboardingStep {
    step: string;
    title: string;
    subtitle: string;
    description: string;
}

export type AtithiFeatureIconKey =
    | "residents"
    | "daily"
    | "rooms"
    | "onboarding"
    | "payments"
    | "qr";

export interface AtithiFeature {
    id: string;
    title: string;
    description: string;
    tags: string[];
    icon: AtithiFeatureIconKey;
}

export interface AtithiPlan {
    id: string;
    name: string;
    price: string;
    period: string;
    capacity: string;
    badge: string | null;
    highlighted?: boolean;
    features: string[];
}

export const SIGNUP_SCREENS: AtithiScreenItem[] = [
    {
        id: "step1",
        tabLabel: "Step 1: Hostel Details",
        shortLabel: "Step 1",
        title: "Register Your Hostel",
        caption:
            "Add your hostel or PG name, street address, city, state, and pincode in seconds.",
        badge: "Step 1 of 2",
        image: phoneStep1Img,
        alt: "Atithi Android app signup step 1 displayed in realistic tilted phone showing hostel details form",
        floatingBadges: {
            topRight: { label: "Quick Onboarding", value: "2-Step Setup" },
            bottomLeft: { label: "2 Booking Modes", value: "Monthly + Daily" },
        },
    },
    {
        id: "step2",
        tabLabel: "Step 2: Owner Account",
        shortLabel: "Step 2",
        title: "Create Owner Account",
        caption:
            "Set your owner name, 10-digit mobile number, login email, and password to get started.",
        badge: "Step 2 of 2",
        image: phoneStep2Img,
        alt: "Atithi Android app signup step 2 displayed in realistic tilted phone showing owner account form",
        floatingBadges: {
            topRight: { label: "Owner Access", value: "Ready in 60s" },
            bottomLeft: { label: "Guest Check-In", value: "Aadhaar + QR" },
        },
    },
];

export const APP_TOUR_SCREENS: AtithiScreenItem[] = [
    {
        id: "residents",
        tabLabel: "Residents",
        shortLabel: "Residents",
        title: "Residents & Monthly Directory",
        caption:
            "Search by name, room, or mobile, filter by All, Active, Due, or Exited, and collect rent or initiate checkout in one tap.",
        badge: "Monthly Mode",
        image: phoneResidentsImg,
        alt: "Atithi Residents directory in tilted realistic phone showing active residents, balances, and Pay and Checkout actions",
        highlights: [
            "All, Active, Due & Exited instant filters",
            "Per-resident Paid, Deposit & Due overview",
            "One-tap Pay & Checkout actions",
        ],
        floatingBadges: {
            topRight: { label: "Rent & Dues", value: "One-Tap Pay" },
            bottomLeft: { label: "Resident Directory", value: "Live Check-In" },
        },
    },
    {
        id: "daily",
        tabLabel: "Daily Stays",
        shortLabel: "Daily Stays",
        title: "Daily Basis Bookings",
        caption:
            "Manage short-term guests alongside monthly residents with live In-House, Upcoming, and Total Due counters.",
        badge: "Daily Mode",
        image: phoneDailyStaysImg,
        alt: "Atithi Daily Stays screen in tilted realistic phone showing live in-house metrics and daily guest booking cards",
        highlights: [
            "Live In-House, Upcoming & Total Due banner",
            "Check-in and Check-out date tracking",
            "Fast + Add Booking workflow",
        ],
        floatingBadges: {
            topRight: { label: "Short Stays", value: "Daily Billing" },
            bottomLeft: { label: "Guest Tracking", value: "Live Counters" },
        },
    },
    {
        id: "rooms",
        tabLabel: "Rooms & Beds",
        shortLabel: "Rooms",
        title: "Floor & Bed Inventory",
        caption:
            "Track every room grouped by floor with Available, Partial, and Full bed availability indicators and housekeeping status.",
        badge: "Bed Map",
        image: phoneRoomsImg,
        alt: "Atithi Rooms and Bed Inventory in tilted realistic phone grouped by floor with available beds per room",
        highlights: [
            "Floor-by-floor filter tabs (Floor 1, Floor 2...)",
            "Visual bed count & sharing type labels",
            "Quick edit & housekeeping status toggles",
        ],
        floatingBadges: {
            topRight: { label: "Bed Inventory", value: "Floor-Wise Map" },
            bottomLeft: { label: "Housekeeping", value: "1-Tap Status" },
        },
    },
    {
        id: "property",
        tabLabel: "Property Setup",
        shortLabel: "Settings",
        title: "Property Profile & Receipt Sync",
        caption:
            "Maintain your property name, contact mobile, address, and floor count — synced directly to your registry and invoice receipts.",
        badge: "Live Synced",
        image: phonePropertyImg,
        alt: "Atithi Property Profile screen in tilted realistic phone showing hostel contact details synced to registry and invoice receipts",
        highlights: [
            "Hostel name, phone & full address registry",
            "Total floors & branch configuration",
            "Live synced to invoice receipts",
        ],
        floatingBadges: {
            topRight: { label: "Property Registry", value: "Auto-Synced" },
            bottomLeft: { label: "Invoice Details", value: "Always Up to Date" },
        },
    },
];

export const ATITHI_STATS: AtithiHighlightStat[] = [
    {
        value: "2 Booking Modes",
        label: "Monthly Residents + Daily Stays",
    },
    {
        value: "5-Step Onboarding",
        label: "Aadhaar lookup to Room & Bed check-in",
    },
    {
        value: "QR Self-Registration",
        label: "Public registration link & printable QR",
    },
    {
        value: "Light & Dark Mode",
        label: "Built for day and night desk operations",
    },
];

export const ATITHI_ONBOARDING_STEPS: AtithiOnboardingStep[] = [
    {
        step: "01",
        title: "Download & Install APK",
        subtitle: "1 Tap Install on Android",
        description:
            "Grab the official Atithi Android APK directly on your mobile phone and open it right away.",
    },
    {
        step: "02",
        title: "Create Hostel Account",
        subtitle: "2-Step Signup Shown Above",
        description:
            "Fill in your property details and owner credentials in under 60 seconds with zero clutter.",
    },
    {
        step: "03",
        title: "Call 9876543210 or Submit Plan",
        subtitle: "Quick Onboarding & Activation",
        description:
            "Get a direct live demo, room setup guidance, and instant activation tailored to your hostel.",
    },
];

export const ATITHI_FEATURES: AtithiFeature[] = [
    {
        id: "residents",
        title: "Residents & Monthly Management",
        description:
            "Searchable directory with All, Active, Due, and Exited filters, full resident profile (Aadhaar, mobile, emergency contact), per-resident ledger (Charges, Profile, Payments, Allocations), and checkout settlement.",
        tags: ["All / Due / Exited", "Resident Ledger", "Checkout"],
        icon: "residents",
    },
    {
        id: "daily-stays",
        title: "Daily Basis Bookings",
        description:
            "Handle short-term guests alongside monthly residents with live In-House/Upcoming counters, stay-duration rate calculation, and instant checkout.",
        tags: ["Short-Term Guests", "Live Counters", "Daily Tariff"],
        icon: "daily",
    },
    {
        id: "rooms-inventory",
        title: "Floor & Bed Inventory",
        description:
            "Grouped by floor (Floor 1, Floor 2, etc.) with Available, Partial, and Full bed maps plus one-tap housekeeping cleanliness toggles (Clean / Needs Cleaning).",
        tags: ["Floor Grouping", "Bed Maps", "Housekeeping"],
        icon: "rooms",
    },
    {
        id: "registration",
        title: "Smart 5-Step Registration",
        description:
            "Built-in 12-digit Aadhaar lookup to autofill returning residents, optional deferred KYC, visual room/bed selector, and auto-filled tariff & deposit terms.",
        tags: ["Aadhaar Lookup", "Deferred KYC", "Auto Tariff"],
        icon: "onboarding",
    },
    {
        id: "payments",
        title: "Payments & Receipt Ledger",
        description:
            "Track Cash, UPI, Card, and Bank Transfer payments with revenue summaries, receipt numbers, and pending dues alerts.",
        tags: ["Cash / UPI / Card", "Receipts", "Dues Alerts"],
        icon: "payments",
    },
    {
        id: "qr-settings",
        title: "Self-Registration QR & Settings",
        description:
            "Generate a property-specific QR code & public guest link, manage Room Types (2 Sharing, 3 Sharing, ...), and track date-effective tariff revisions.",
        tags: ["Printable QR", "Room Types", "Tariff History"],
        icon: "qr",
    },
];

export const ATITHI_PLANS: AtithiPlan[] = [
    {
        id: "quarterly",
        name: "Quarterly Starter",
        price: "₹10,499",
        period: "/ 3 Months",
        capacity: "Up to 50 beds",
        badge: null,
        features: [
            "Monthly Residents + Daily Stays",
            "Floor & Bed Inventory Map",
            "Payments & Receipt Ledger",
        ],
    },
    {
        id: "half-yearly",
        name: "Half-Yearly Pro",
        price: "₹19,945",
        period: "/ 6 Months",
        capacity: "Up to 250 beds",
        badge: "Save 5%",
        features: [
            "Everything in Starter",
            "QR Guest Self-Registration",
            "Priority WhatsApp & Phone Support",
        ],
    },
    {
        id: "annual",
        name: "Annual Enterprise",
        price: "₹35,689",
        period: "/ 12 Months",
        capacity: "Unlimited beds & multi-branches",
        badge: "Popular • Save 15%",
        highlighted: true,
        features: [
            "Unlimited Beds & Multi-Branch Ready",
            "Full 5-Step Aadhaar Onboarding & Tariff History",
            "Dedicated Direct Onboarding Support",
        ],
    },
];

export { phoneStep1Img };
