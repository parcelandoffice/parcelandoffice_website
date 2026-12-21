import { NextResponse } from "next/server";
import { TRACKING_CARRIERS } from "@/lib/site-data";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

export type SupportedCarrier = "dhl" | "fedex" | "ups" | "usps";

export type TrackingEvent = {
  timestamp: string;
  location: string;
  status: string;
  description: string;
};

export type TrackingResult = {
  trackingNumber: string;
  carrier: SupportedCarrier;
  carrierLabel: string;
  officialUrl: string;
  status: string;
  statusCode?: string;
  estimatedDelivery?: string;
  actualDeliveryDate?: string;
  origin?: string;
  destination?: string;
  lastUpdated: string;
  isLiveApi: boolean;
  isDemoMode?: boolean;
  history: TrackingEvent[];
};

const DEFAULT_APIFY_ACTOR =
  "alizarin_refrigerator-owner~multi-carrier-package-tracking-usps-ups-fedex";

function detectCarrier(trackingNumber: string): SupportedCarrier {
  const clean = trackingNumber.trim().toUpperCase();

  // UPS: starts with 1Z (18 chars), or T + 10 digits
  if (/^1Z[0-9A-Z]{16}$/.test(clean) || /^T\d{10}$/.test(clean)) {
    return "ups";
  }

  // USPS: 20-22 digits starting with 94, 93, 92, 91, 95, 82, or 13-char international ending in US
  if (
    /^(94|93|92|91|95|82)\d{18,20}$/.test(clean) ||
    /^[A-Z]{2}\d{9}US$/.test(clean)
  ) {
    return "usps";
  }

  // DHL: 10 digits, or JD/JJD + digits, or GM/LX + digits
  if (
    /^\d{10}$/.test(clean) ||
    /^J{1,2}D\d{10,18}$/.test(clean) ||
    /^(GM|LX|RX)\d{10,18}$/.test(clean)
  ) {
    return "dhl";
  }

  // FedEx: 12, 14, 15, 20, or 22 digits (including Door Tag DT + 12 digits)
  if (
    /^\d{12}$/.test(clean) ||
    /^\d{14}$/.test(clean) ||
    /^\d{15}$/.test(clean) ||
    /^\d{20}$/.test(clean) ||
    /^\d{22}$/.test(clean) ||
    /^DT\d{12}$/.test(clean)
  ) {
    return "fedex";
  }

  return "fedex";
}

function normalizeCarrierName(
  rawCarrier: unknown,
  fallback: SupportedCarrier
): SupportedCarrier {
  const val = String(rawCarrier || "").trim().toLowerCase();
  if (val.includes("ups")) return "ups";
  if (val.includes("usps")) return "usps";
  if (val.includes("fedex")) return "fedex";
  if (val.includes("dhl")) return "dhl";
  return fallback;
}

function getCarrierMeta(carrier: SupportedCarrier) {
  const found = TRACKING_CARRIERS.find((c) => c.id === carrier);
  return {
    label: found?.label || carrier.toUpperCase(),
    baseUrl: found?.url || "https://www.fedex.com/fedextrack/?trknbr=",
  };
}

function formatLocationNode(node: unknown): string | undefined {
  if (!node) return undefined;
  if (typeof node === "string") return node.trim() || undefined;
  if (typeof node === "object") {
    const obj = node as Record<string, unknown>;
    const parts = [obj.city, obj.state, obj.postalCode, obj.country]
      .map((p) => (typeof p === "string" ? p.trim() : ""))
      .filter(Boolean);
    return parts.length > 0 ? parts.join(", ") : undefined;
  }
  return undefined;
}

function formatTimestamp(raw: unknown): string {
  if (!raw) return "";
  const str = String(raw).trim();
  if (!str) return "";
  const parsed = new Date(str);
  if (Number.isNaN(parsed.getTime())) return str;
  return parsed.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    const trackingNumber = String(body?.trackingNumber || "").trim();
    const requestedCarrier = String(body?.carrier || "auto").toLowerCase();

    if (!trackingNumber || trackingNumber.length < 6) {
      return NextResponse.json(
        { error: "Please enter a valid tracking number (at least 6 characters)." },
        { status: 400 }
      );
    }

    const resolvedCarrier: SupportedCarrier =
      requestedCarrier === "dhl" ||
      requestedCarrier === "fedex" ||
      requestedCarrier === "ups" ||
      requestedCarrier === "usps"
        ? requestedCarrier
        : detectCarrier(trackingNumber);

    const apifyToken =
      process.env.APIFY_TOKEN?.trim() || process.env.APIFY_API_TOKEN?.trim();
    const actorId = process.env.APIFY_ACTOR_ID?.trim() || DEFAULT_APIFY_ACTOR;
    const isDemoMode = process.env.APIFY_DEMO_MODE === "true";

    // Apify multi-carrier actor supports USPS, UPS, and FedEx
    if (apifyToken && resolvedCarrier !== "dhl") {
      const apifyInput: Record<string, unknown> = {
        trackingNumbers: [trackingNumber],
        demoMode: isDemoMode,
      };

      if (process.env.USPS_USER_ID?.trim()) {
        apifyInput.uspsUserId = process.env.USPS_USER_ID.trim();
      }
      if (process.env.UPS_CLIENT_ID?.trim()) {
        apifyInput.upsClientId = process.env.UPS_CLIENT_ID.trim();
      }
      if (process.env.UPS_CLIENT_SECRET?.trim()) {
        apifyInput.upsClientSecret = process.env.UPS_CLIENT_SECRET.trim();
      }
      if (process.env.FEDEX_API_KEY?.trim()) {
        apifyInput.fedexApiKey = process.env.FEDEX_API_KEY.trim();
      }
      if (process.env.FEDEX_SECRET_KEY?.trim()) {
        apifyInput.fedexSecretKey = process.env.FEDEX_SECRET_KEY.trim();
      }
      if (process.env.FEDEX_ACCOUNT_NUMBER?.trim()) {
        apifyInput.fedexAccountNumber = process.env.FEDEX_ACCOUNT_NUMBER.trim();
      }

      const apifyUrl = `https://api.apify.com/v2/acts/${actorId}/run-sync-get-dataset-items`;

      const apifyRes = await fetch(apifyUrl, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apifyToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(apifyInput),
        cache: "no-store",
        signal: AbortSignal.timeout(55000),
      });

      if (!apifyRes.ok) {
        const errText = await apifyRes.text().catch(() => "");
        console.error("Apify tracking error:", apifyRes.status, errText);
        return NextResponse.json(
          {
            error:
              apifyRes.status === 401 || apifyRes.status === 403
                ? "Tracking service authentication failed. Please check APIFY_TOKEN."
                : "Unable to retrieve live tracking details from the carrier right now. Please try again shortly.",
          },
          { status: 502 }
        );
      }

      const items = await apifyRes.json().catch(() => null);
      const item = Array.isArray(items) ? items[0] : items;

      if (!item || typeof item !== "object") {
        return NextResponse.json(
          { error: "No tracking data was returned for this tracking number." },
          { status: 404 }
        );
      }

      if (item.error && (!Array.isArray(item.events) || item.events.length === 0)) {
        return NextResponse.json(
          { error: String(item.error) },
          { status: 422 }
        );
      }

      const finalCarrier = normalizeCarrierName(item.carrier, resolvedCarrier);
      const { label: carrierLabel, baseUrl } = getCarrierMeta(finalCarrier);
      const officialUrl = `${baseUrl}${encodeURIComponent(trackingNumber)}`;

      const rawEvents: any[] = Array.isArray(item.events) ? item.events : [];
      const history: TrackingEvent[] = rawEvents
        .map((ev) => ({
          timestamp: formatTimestamp(ev?.timestamp || ev?.date || ev?.time),
          location: formatLocationNode(ev?.location) || "Carrier Facility",
          status: String(ev?.status || ev?.event || "Shipment Update").trim(),
          description: String(
            ev?.details || ev?.description || ev?.message || ev?.status || "Scan recorded"
          ).trim(),
        }))
        .sort((a, b) => {
          const ta = Date.parse(a.timestamp);
          const tb = Date.parse(b.timestamp);
          if (!Number.isNaN(ta) && !Number.isNaN(tb)) return tb - ta;
          return 0;
        });

      const lastEventTs = history[0]?.timestamp;
      const estimatedDelivery = formatTimestamp(item.estimatedDeliveryDate) || undefined;
      const actualDeliveryDate = formatTimestamp(item.actualDeliveryDate) || undefined;

      const result: TrackingResult = {
        trackingNumber: String(item.trackingNumber || trackingNumber),
        carrier: finalCarrier,
        carrierLabel,
        officialUrl,
        status: String(item.status || (actualDeliveryDate ? "Delivered" : "In Transit")),
        statusCode: item.statusCode ? String(item.statusCode) : undefined,
        estimatedDelivery,
        actualDeliveryDate,
        origin: formatLocationNode(item.origin),
        destination: formatLocationNode(item.destination),
        lastUpdated:
          lastEventTs ||
          formatTimestamp(new Date().toISOString()),
        isLiveApi: true,
        isDemoMode,
        history,
      };

      return NextResponse.json(result);
    }

    const { label: carrierLabel, baseUrl } = getCarrierMeta(resolvedCarrier);
    const officialUrl = `${baseUrl}${encodeURIComponent(trackingNumber)}`;
    const now = new Date();
    const formatTs = (hoursAgo: number) =>
      new Date(now.getTime() - hoursAgo * 3600 * 1000).toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
      });

    const fallbackDescription =
      resolvedCarrier === "dhl"
        ? `Tracking number ${trackingNumber} matched with ${carrierLabel}. Live API tracking via Apify currently supports USPS, UPS, and FedEx—click "Official ${carrierLabel} Portal" to view real-time DHL scans.`
        : `Tracking number ${trackingNumber} matched with ${carrierLabel}. Configure APIFY_TOKEN on the server to enable live carrier scan retrieval, or click "Official ${carrierLabel} Portal" to track directly.`;

    const result: TrackingResult = {
      trackingNumber,
      carrier: resolvedCarrier,
      carrierLabel,
      officialUrl,
      status: "Carrier Portal Ready",
      lastUpdated: now.toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
      }),
      isLiveApi: false,
      history: [
        {
          timestamp: formatTs(0),
          location: `${carrierLabel} Tracking Gateway`,
          status: "Ready for Live Verification",
          description: fallbackDescription,
        },
      ],
    };

    return NextResponse.json(result);
  } catch (err) {
    console.error("Track API error:", err);
    return NextResponse.json(
      { error: "Unable to process tracking request right now." },
      { status: 500 }
    );
  }
}
