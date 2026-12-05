// Generated from the Watchlog OpenAPI document. Do not edit by hand.

import type { EndpointEntry } from "./types.js";

export const MODE: "catalog" | "tools" = "tools";

export const CATALOG: readonly EndpointEntry[] = [
  {
    name: "check_product",
    title: "Check the price now",
    path: "/products/{product_id}/check",
    methods: ["POST"],
    description:
      "Check the price now. Asks for a check right away (1 credit), at most once per 5 minutes; earlier calls return the product unchanged. A paused product has to be resumed first. The check runs in the background; with wait=true the answer waits for it. Read last_e…",
    params: [
      {
        name: "product_id",
        type: "string",
        required: true,
        description: "product_id returned when the product was added",
      },
      {
        name: "wait",
        type: "boolean",
        required: false,
        description: "Answer once the check is done (up to 45 seconds)",
        default: true,
      },
    ],
    hints: {
      readOnlyHint: false,
      destructiveHint: false,
      openWorldHint: true,
    },
  },
  {
    name: "untrack_product",
    title: "Stop tracking a product",
    path: "/products/{product_id}",
    methods: ["DELETE"],
    description:
      "Stop tracking a product. Removes the product and its price history.",
    params: [
      {
        name: "product_id",
        type: "string",
        required: true,
        description: "product_id returned when the product was added",
      },
    ],
    hints: {
      readOnlyHint: false,
      destructiveHint: true,
      idempotentHint: true,
      openWorldHint: false,
    },
  },
  {
    name: "get_account",
    title: "Plan and remaining credits",
    path: "/account",
    methods: ["GET"],
    description:
      "Plan and remaining credits. Your plan, the credits left (monthly allowance and packs), how many products you track and the credits they use per month, the credits each alert email costs, the days of history you can read and, on the free plan, the API and MCP requests…",
    params: [],
    hints: {
      readOnlyHint: true,
      destructiveHint: false,
      openWorldHint: false,
    },
  },
  {
    name: "get_price_history",
    title: "Get a product and its price history",
    path: "/products/{product_id}",
    methods: ["GET"],
    description:
      "Get a product and its price history. The product's latest state and every price read of the period, oldest first. The history covers every read of this reference on this marketplace, including those made before you added it, so a product added today can come with months of pr…",
    params: [
      {
        name: "product_id",
        type: "string",
        required: true,
        description: "product_id returned when the product was added",
      },
      {
        name: "days",
        type: "integer",
        required: false,
        description:
          "History period in days. The free plan reads the last 30: history_days says which period was returned.",
        default: 90,
      },
    ],
    hints: {
      readOnlyHint: true,
      destructiveHint: false,
      openWorldHint: false,
    },
  },
  {
    name: "get_watch_history",
    title: "Price history of any watch",
    path: "/history",
    methods: ["GET"],
    description:
      "Price history of any watch. Every price Watchlog read for a reference or listing id in a currency over the period, whoever tracks it, oldest first, with the lowest, highest and average of those prices. A model with filters (126610LN:used:europe) has its own history,…",
    params: [
      {
        name: "watch_id",
        type: "string",
        required: true,
        description:
          "watch reference number (126610LN), optionally narrowed to a condition and sellers' region (126610LN:used:europe), or listing id (id49860660)",
      },
      {
        name: "marketplace",
        type: "string",
        required: false,
        description: "Currency of the prices: com (USD), eu (EUR), co.uk (GBP)",
        enum: ["com", "eu", "co.uk"],
        default: "com",
      },
      {
        name: "days",
        type: "integer",
        required: false,
        description:
          "History period in days. The free plan reads the last 30: history_days says which period was returned.",
        default: 90,
      },
    ],
    hints: {
      readOnlyHint: true,
      destructiveHint: false,
      openWorldHint: false,
    },
  },
  {
    name: "list_products",
    title: "List tracked products",
    path: "/products",
    methods: ["GET"],
    description:
      "List tracked products. Your watchlist, newest first, with each product's latest state and its recent prices (trend). Filter with watch_id (and marketplace) to know if a product is tracked, or with filter to get the same lists as the app's tabs.",
    params: [
      {
        name: "watch_id",
        type: "string",
        required: false,
        description: "Only this reference",
      },
      {
        name: "marketplace",
        type: "string",
        required: false,
        description: "Only watches priced in this currency",
        enum: ["com", "eu", "co.uk"],
      },
      {
        name: "filter",
        type: "string",
        required: false,
        description:
          "Only the products of one of the app's watchlist filters. all: Every tracked product (default). drops: Cheaper now than when the product was added. target: At or below its target price. out_of_stock: No offer at the last check. attention: The last check didn't go through (last_error is set): no cred…",
        enum: ["all", "drops", "target", "out_of_stock", "attention", "paused"],
        default: "all",
      },
      {
        name: "page",
        type: "integer",
        required: false,
        description: "Page number",
        default: 1,
      },
      {
        name: "limit",
        type: "integer",
        required: false,
        description: "Products per page",
        default: 20,
      },
    ],
    hints: {
      readOnlyHint: true,
      destructiveHint: false,
      openWorldHint: false,
    },
  },
  {
    name: "search_watches",
    title: "Search watches",
    path: "/search",
    methods: ["GET"],
    description:
      "Search watches. Watch models matching the keywords first (watch_id is their reference number, price the lowest asking price last seen across the whole market), then current listings (watch_id is the listing id, price its asking price), to find what to tra…",
    params: [
      {
        name: "query",
        type: "string",
        required: true,
        description: "Keywords",
      },
      {
        name: "marketplace",
        type: "string",
        required: false,
        description: "Currency of the prices: com (USD), eu (EUR), co.uk (GBP)",
        enum: ["com", "eu", "co.uk"],
        default: "com",
      },
    ],
    hints: {
      readOnlyHint: true,
      destructiveHint: false,
      openWorldHint: true,
    },
  },
  {
    name: "track_product",
    title: "Track a watch",
    path: "/products",
    methods: ["POST"],
    description:
      "Track a watch. Adds a watch to your watchlist: a model by its reference number (126610LN), priced at the lowest asking price among the current listings that match its filters, with how many there are as stock; or one listing by its id (id49860660) or its…",
    params: [
      {
        name: "product",
        type: "string",
        required: true,
        description:
          "Reference number (126610LN), with its filters if any (126610LN:used:europe), listing id (id49860660) or listing link",
      },
      {
        name: "marketplace",
        type: "string",
        required: false,
        description: "Currency of the prices: com (USD), eu (EUR), co.uk (GBP)",
        enum: ["com", "eu", "co.uk"],
        default: "com",
      },
      {
        name: "target_price",
        type: "number",
        required: false,
        description:
          "Email the owner when the price goes at or below this amount (on the free plan, for the first 5 products with an alert). null removes it.",
        nullable: true,
      },
      {
        name: "interval_minutes",
        type: "integer",
        required: false,
        description:
          "Minutes between two checks (1440 = daily). Checks faster than daily need a plan or a credit pack: every 60 minutes with a pack or Starter, 30 with Pro, 5 with Business.",
        default: 1440,
      },
      {
        name: "wait",
        type: "boolean",
        required: false,
        description: "Answer once the first check is done (up to 45 seconds)",
        default: true,
      },
    ],
    hints: {
      readOnlyHint: false,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: true,
    },
  },
  {
    name: "update_product",
    title: "Change alerts and checks",
    path: "/products/{product_id}",
    methods: ["PATCH"],
    description:
      "Change alerts and checks. Target price, drop alerts, check interval, or pause. Send only what changes. On the free plan, alerts (price drop, back on the market, target price) email for the first 5 products added among the active ones with an alert set; the others s…",
    params: [
      {
        name: "product_id",
        type: "string",
        required: true,
        description: "product_id returned when the product was added",
      },
      {
        name: "target_price",
        type: "number",
        required: false,
        description:
          "Email the owner when the price goes at or below this amount (on the free plan, for the first 5 products with an alert). null removes it.",
        nullable: true,
      },
      {
        name: "interval_minutes",
        type: "integer",
        required: false,
        description:
          "Minutes between two checks (1440 = daily). Checks faster than daily need a plan or a credit pack: every 60 minutes with a pack or Starter, 30 with Pro, 5 with Business.",
      },
      {
        name: "alert_on_drop",
        type: "boolean",
        required: false,
        description:
          "Email when the price drops or the product is back on the market (on the free plan, for the first 5 products with an alert)",
      },
      {
        name: "paused",
        type: "boolean",
        required: false,
        description:
          "Stop checking (and charging) for now; false resumes, unless our team paused it (paused_by_team)",
      },
    ],
    hints: {
      readOnlyHint: false,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
  },
];
