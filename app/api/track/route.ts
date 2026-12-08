import { NextResponse } from "next/server";
import { TRACKING_CARRIERS } from "@/lib/site-data";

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
  estimatedDelivery?: string;
  lastUpdated: string;
  isLiveApi: boolean;
  history: TrackingEvent[];
};

function detectCarrier(trackingNumber: string): SupportedCarrier {
  const clean = trackingNumber.trim().toUpperCase();

  // UPS: starts with 1Z (18 chars), or T + 10 digits, or 9/12/26 digit UPS Mail Innovations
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

  // Default fallback
  return "fedex";
}

function getCarrierMeta(carrier: SupportedCarrier) {
  const found = TRACKING_CARRIERS.find((c) => c.id === carrier);
  return {
    label: found?.label || carrier.toUpperCase(),
    baseUrl: found?.url || "https://www.fedex.com/fedextrack/?trknbr=",
  };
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

    const { label: carrierLabel, baseUrl } = getCarrierMeta(resolvedCarrier);
    const officialUrl = `${baseUrl}${encodeURIComponent(trackingNumber)}`;

    // Optional live tracking via AfterShip if configured in environment
    const aftershipKey = process.env.AFTERSHIP_API_KEY;
    if (aftershipKey) {
      const slugMap: Record<SupportedCarrier, string> = {
        fedex: "fedex",
        ups: "ups",
        dhl: "dhl",
        usps: "usps",
      };
      try {
        const res = await fetch(
          `https://api.aftership.com/v4/trackings/${slugMap[resolvedCarrier]}/${encodeURIComponent(trackingNumber)}`,
          {
            headers: {
              "aftership-api-key": aftershipKey,
              "Content-Type": "application/json",
            },
            cache: "no-store",
          }
        );

        if (res.ok) {
          const json = await res.json();
          const t = json?.data?.tracking;
          if (t) {
            const checkpoints = Array.isArray(t.checkpoints) ? t.checkpoints : [];
            const history: TrackingEvent[] = checkpoints
              .slice()
              .reverse()
              .map((cp: any) => ({
                timestamp: cp.checkpoint_time || "",
                location: [cp.city, cp.state, cp.country_iso3]
                  .filter(Boolean)
                  .join(", ") || "Carrier Facility",
                status: cp.tag || cp.subtag_message || "Update",
                description: cp.message || "Shipment scan recorded",
              }));

            return NextResponse.json({
              trackingNumber,
              carrier: resolvedCarrier,
              carrierLabel,
              officialUrl,
              status: t.tag || "In Transit",
              estimatedDelivery: t.expected_delivery || undefined,
              lastUpdated: t.updated_at || new Date().toISOString(),
              isLiveApi: true,
              history,
            } satisfies TrackingResult);
          }
        }
      } catch {
        // Fall through to official portal summary below
      }
    }

    const now = new Date();
    const formatTs = (hoursAgo: number) =>
      new Date(now.getTime() - hoursAgo * 3600 * 1000).toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
      });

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
          description: `Tracking number ${trackingNumber} matched with ${carrierLabel}. Click "View Official ${carrierLabel} Tracking" to see real-time carrier scan events.`,
        },
        {
          timestamp: formatTs(4),
          location: "Odenton, MD 21113",
          status: "Carrier Dispatch",
          description: `Eligible for daily scheduled ${carrierLabel} pickup at Parcel & Office Solutions.`,
        },
      ],
    };

    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      { error: "Unable to process tracking request right now." },
      { status: 500 }
    );
  }
}

