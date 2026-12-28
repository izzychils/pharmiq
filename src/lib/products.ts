/**
 * What Pharmiq offers today and what is still planned. The Products and
 * Company Verification pages both read from here. Only list something as live
 * once it works on the deployed site.
 */
export const liveProducts = [
  {
    name: "Inventory and catalog",
    audience: "For the stock room",
    copy: "Search and filter medicines by status and category, with quantities, reorder levels and weeks of cover for each line.",
    points: ["Search and filters", "Low-stock flags", "Weeks of cover"],
    href: "/dashboard/inventory",
  },
  {
    name: "Expiry and FEFO",
    audience: "For the shelf",
    copy: "Batches ranked by expiry date and valued at cost, so the earliest-expiring stock is seen and used first.",
    points: ["Batches by urgency", "Value at risk", "Earliest expiry first"],
    href: "/dashboard/expiry",
  },
  {
    name: "Prescription queue",
    audience: "For the counter",
    copy: "A working view of prescriptions by status, with items, allergy flags, counselling notes and a dispensing step.",
    points: ["Status filters", "Allergy flags", "Counselling notes"],
    href: "/dashboard/prescriptions",
  },
  {
    name: "Reorder planner",
    audience: "For purchasing",
    copy: "Suggested quantities worked out from dispensing rate and stock on hand. Pick the lines you want and see the units and cost of the order.",
    points: ["Suggested quantities", "Running order total", "Cover-based"],
    href: "/dashboard/reorders",
  },
  {
    name: "Assistant",
    audience: "For quick questions",
    copy: "Prepared answers to common stock and safety questions, each shown with the record or reference behind it. When there is no answer it says so.",
    points: ["Sources shown", "Declines when unsure", "Never prescribes"],
    href: "/dashboard/assistant",
  },
];

export const plannedFeatures = [
  "Your own pharmacy's stock, with CSV and Excel import",
  "Accounts with saved data for each pharmacy and branch",
  "Dispensing that updates stock, with an audit trail",
  "Barcode intake",
  "Assistant answers searched live from clinical references",
  "Offline dispensing and paid plans",
];
