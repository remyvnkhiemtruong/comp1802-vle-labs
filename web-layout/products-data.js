// Shared product catalog for products.html and product-detail.html
const PRODUCTS = [
    {
        id: 1,
        name: "Laptop Pro 15 Ultra",
        category: "Laptops",
        price: "$1,099",
        oldPrice: "$1,249",
        image: "images/product-1.png",
        shortDesc: "Thin and lightweight performance laptop powered by Intel Core i7, 16GB RAM, and 512GB NVMe SSD for programming and design.",
        fullDesc: "Laptop Pro 15 Ultra features a precision unibody aluminum chassis weighing just 1.45 kg, making it easy to carry between lectures and labs. Its 15.6-inch Full HD IPS display covers 100% sRGB for crisp visuals, paired with up to 10 hours of all-day battery life.",
        specs: [
            ["Processor", "Intel Core i7 13th Gen (12 cores, 16 threads)"],
            ["Memory", "16GB LPDDR5 5200MHz"],
            ["Storage", "512GB NVMe PCIe Gen 4 SSD"],
            ["Display", "15.6-inch Full HD (1920x1080) IPS, 100% sRGB"],
            ["Weight", "1.45 kg"],
            ["Warranty", "24 months official warranty"]
        ]
    },
    {
        id: 2,
        name: "Smartphone X 5G",
        category: "Smartphones",
        price: "$679",
        oldPrice: "$749",
        image: "images/product-2.png",
        shortDesc: "Fluid 120Hz AMOLED display, 108MP OIS camera system, and ultra-fast 67W charging in a sleek 5G handset.",
        fullDesc: "Smartphone X 5G combines ultra-slim bezels with a pro-grade triple camera array supporting 4K video and crisp night photography. Its 5000mAh battery recharges from 0% to 100% in just 42 minutes with 67W fast charging.",
        specs: [
            ["Display", "6.67-inch AMOLED, 120Hz, HDR10+"],
            ["Chipset", "Snapdragon 8 Gen 2 (Octa-core)"],
            ["Memory", "8GB RAM / 256GB Storage"],
            ["Rear Camera", "108MP (OIS) + 8MP Ultra-Wide + 5MP Macro"],
            ["Battery & Charging", "5000mAh, 67W Fast Charge"],
            ["Warranty", "18 months official warranty"]
        ]
    },
    {
        id: 3,
        name: "ANC Studio Wireless Headphones",
        category: "Accessories",
        price: "$149",
        oldPrice: "$179",
        image: "images/product-3.png",
        shortDesc: "Next-generation Active Noise Cancellation, Hi-Res audio drivers, and up to 40 hours of playback.",
        fullDesc: "ANC Studio Wireless Headphones deliver a distraction-free listening space with 6 adaptive noise-cancelling microphones. Soft breathable ear cushions keep you comfortable throughout long study and coding sessions.",
        specs: [
            ["Connectivity", "Bluetooth 5.3 + 3.5mm audio jack"],
            ["Noise Control", "Active Noise Cancelling (-42dB) + Transparency Mode"],
            ["Driver", "40mm Dynamic Hi-Res Audio"],
            ["Battery Life", "40 hours (ANC off) / 28 hours (ANC on)"],
            ["Weight", "245g"],
            ["Warranty", "12 months replacement warranty"]
        ]
    },
    {
        id: 4,
        name: "Smartwatch S9 GPS",
        category: "Wearables",
        price: "$299",
        oldPrice: "$339",
        image: "images/product-4.png",
        shortDesc: "Precision heart-rate, SpO2, and sleep tracking with built-in GPS and 5ATM water resistance.",
        fullDesc: "Smartwatch S9 is built for active daily routines with over 120 workout modes. Its scratch-resistant sapphire glass and bright 1000-nit Always-On AMOLED display stay sharp even in direct sunlight.",
        specs: [
            ["Display", "1.43-inch AMOLED, 1000 nits peak brightness"],
            ["Sensors", "Optical Heart Rate, SpO2, Accelerometer, Dual-Band GPS"],
            ["Water Resistance", "5ATM (up to 50m swimming)"],
            ["Battery Life", "Up to 12 days typical usage"],
            ["Compatibility", "Android & iOS"],
            ["Warranty", "12 months official warranty"]
        ]
    },
    {
        id: 5,
        name: "RGB Mechanical Pro Keyboard",
        category: "Accessories",
        price: "$89",
        oldPrice: "$109",
        image: "images/product-5.png",
        shortDesc: "Compact 75% layout, 5-pin hot-swappable switches, tri-mode wireless connectivity, and PBT doubleshot keycaps.",
        fullDesc: "RGB Mechanical Pro Keyboard uses a cushioned gasket-mount structure for smooth acoustics during long coding marathons. Customize 16.8 million RGB lighting effects and macros effortlessly.",
        specs: [
            ["Layout", "75% (82 keys + rotary volume knob)"],
            ["Switches", "Linear Red Switches (Hot-swappable)"],
            ["Connectivity", "USB-C / Bluetooth 5.1 / 2.4GHz Wireless"],
            ["Keycaps", "PBT Doubleshot Cherry Profile"],
            ["Battery", "4000mAh rechargeable"],
            ["Warranty", "12 months official warranty"]
        ]
    },
    {
        id: 6,
        name: "Tablet Air 11",
        category: "Tablets",
        price: "$549",
        oldPrice: "$599",
        image: "images/product-6.png",
        shortDesc: "11-inch 2.5K display with low-latency stylus support for lecture notes and quad Dolby Atmos speakers.",
        fullDesc: "Tablet Air 11 is tailored for university students taking lecture notes, annotating PDFs, and multitasking in split-screen mode. Snap on a magnetic keyboard to turn it into a portable workstation.",
        specs: [
            ["Display", "11-inch IPS LCD 2.5K (2560x1600), 120Hz"],
            ["Memory", "8GB RAM / 128GB Storage"],
            ["Audio", "Quad Dolby Atmos speakers"],
            ["Accessories", "Supports low-latency stylus & magnetic keyboard"],
            ["Battery", "8600mAh with 33W fast charging"],
            ["Warranty", "12 months official warranty"]
        ]
    }
];
