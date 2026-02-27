export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  tags: string[];
  rating: number;
};

export const PRODUCTS: Product[] = [
  {
    id: "p_lap_aurora_14",
    name: "AuroraBook 14",
    category: "Laptop",
    price: 62990,
    description:
      "14-inch lightweight laptop for everyday work. Great battery life, solid keyboard, and quiet thermals.",
    tags: ["budget", "student", "work", "battery", "portable"],
    rating: 4.3
  },
  {
    id: "p_lap_onyx_15_pro",
    name: "OnyxBlade 15 Pro",
    category: "Laptop",
    price: 124990,
    description:
      "15.6-inch performance laptop with high-refresh display and dedicated GPU for gaming and creative workloads.",
    tags: ["gaming", "creator", "high-refresh", "gpu", "performance"],
    rating: 4.6
  },
  {
    id: "p_phone_nova_x",
    name: "Nova X",
    category: "Smartphone",
    price: 37990,
    description:
      "Balanced phone with excellent camera, OLED display, and fast charging. Built for daily all-round use.",
    tags: ["camera", "oled", "fast-charging", "midrange", "all-rounder"],
    rating: 4.4
  },
  {
    id: "p_phone_nova_lite",
    name: "Nova Lite",
    category: "Smartphone",
    price: 18990,
    description:
      "Affordable smartphone with big battery and clean software. Best for calls, messages, and light apps.",
    tags: ["budget", "battery", "lightweight", "value"],
    rating: 4.1
  },
  {
    id: "p_audio_echo_buds_2",
    name: "EchoBuds 2",
    category: "Audio",
    price: 5990,
    description:
      "True wireless earbuds with punchy bass and reliable connectivity. Comfortable fit for long sessions.",
    tags: ["earbuds", "wireless", "bass", "commute"],
    rating: 4.2
  },
  {
    id: "p_audio_sonic_anc",
    name: "Sonic ANC Headphones",
    category: "Audio",
    price: 14990,
    description:
      "Over-ear headphones with strong active noise cancellation and warm sound signature. Great for travel.",
    tags: ["headphones", "anc", "travel", "comfort"],
    rating: 4.5
  },
  {
    id: "p_wear_pulse_watch",
    name: "PulseFit Watch",
    category: "Wearables",
    price: 9990,
    description:
      "Fitness watch with accurate heart-rate tracking, sleep insights, and 7-day battery life.",
    tags: ["fitness", "health", "sleep", "battery"],
    rating: 4.3
  },
  {
    id: "p_office_focus_hub",
    name: "FocusHub Desk Dock",
    category: "Home Office",
    price: 4490,
    description:
      "USB-C desk dock with HDMI, Ethernet, and fast charging pass-through. One cable for your workspace.",
    tags: ["usb-c", "dock", "workspace", "productivity"],
    rating: 4.4
  }
];

