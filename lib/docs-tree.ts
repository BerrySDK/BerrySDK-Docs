export const docsTree = {
  name: "BerrySDK Docs",
  children: [
    {
      type: "folder",
      name: "BerryProtocol",
      icon: "Package2",
      children: [
        { type: "page", name: "Overview", url: "/docs/berryprotocol" },
        { type: "page", name: "Getting Started", url: "/docs/berryprotocol/getting-started" },
        { type: "page", name: "Messaging", url: "/docs/berryprotocol/messaging" },
        { type: "page", name: "AI Label", url: "/docs/berryprotocol/ai-label" }
      ]
    },
    {
      type: "folder",
      name: "BerryOTP",
      icon: "ShieldCheck",
      children: [
        { type: "page", name: "Overview", url: "/docs/berryotp" },
        { type: "page", name: "Quick Start", url: "/docs/berryotp/quick-start" },
        { type: "page", name: "Flows", url: "/docs/berryotp/flows" },
        { type: "page", name: "Security", url: "/docs/berryotp/security" }
      ]
    }
  ]
} as const;
