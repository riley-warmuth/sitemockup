// Fake CMDB application data
const cmdbApps = [
    { name: "BillingService", owner: "Finance IT", supportGroup: "App Support A", description: "Handles billing workflows" },
    { name: "InventoryAPI", owner: "Supply Chain", supportGroup: "App Support B", description: "Tracks inventory levels" },
    { name: "UserPortal", owner: "Customer Experience", supportGroup: "App Support C", description: "Customer-facing portal" }
];

// Fake Datadog host data
const datadogHosts = [
    { hostname: "host-001", env: "prod", awsAccount: "AccountA", tags: ["role:web", "team:platform"] },
    { hostname: "host-002", env: "dev", awsAccount: "AccountB", tags: ["role:api", "team:backend"] }
];

// Fake Splunk data
const splunkSources = [
    { index: "app_logs", sourcetype: "json", description: "Application logs" },
    { index: "infra_metrics", sourcetype: "metrics", description: "Infrastructure metrics" }
];