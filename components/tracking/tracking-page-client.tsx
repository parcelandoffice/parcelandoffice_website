"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  ChevronRight,
  Clock,
  ExternalLink,
  Home,
  Loader2,
  MapPin,
  PackageCheck,
  Search,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import {
  DHLLogo,
  FedExLogo,
  UPSLogo,
  USPSLogo,
  CarrierLogo,
} from "@components/common/carrier-logos";
import type { SupportedCarrier, TrackingResult } from "@/app/api/track/route";

type CarrierOption = "auto" | SupportedCarrier;

export default function TrackingPageClient() {
  const searchParams = useSearchParams();
  const initialNumber = searchParams.get("number") || "";
  const initialCarrierParam = (searchParams.get("carrier") || "auto").toLowerCase();
  const initialCarrier: CarrierOption =
    initialCarrierParam === "dhl" ||
    initialCarrierParam === "fedex" ||
    initialCarrierParam === "ups" ||
    initialCarrierParam === "usps"
      ? initialCarrierParam
      : "auto";

  const [trackingNumber, setTrackingNumber] = useState(initialNumber);
  const [carrier, setCarrier] = useState<CarrierOption>(initialCarrier);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<TrackingResult | null>(null);

  const performTrack = useCallback(
    async (num: string, selectedCarrier: CarrierOption) => {
      const trimmed = num.trim();
      if (trimmed.length < 6) {
        setError("Please enter a valid tracking number (at least 6 characters).");
        setResult(null);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const res = await fetch("/api/track", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            trackingNumber: trimmed,
            carrier: selectedCarrier,
          }),
        });

        const data = await res.json();
        if (!res.ok) {
          throw new Error(data?.error || "Could not retrieve tracking information.");
        }

        setResult(data as TrackingResult);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to retrieve tracking information."
        );
        setResult(null);
      } finally {
        setLoading(false);
      }
    },
    []
  );

  // Sync URL params & auto-track if user came from Home Page with a tracking number
  useEffect(() => {
    const num = searchParams.get("number") || "";
    const carParam = (searchParams.get("carrier") || "auto").toLowerCase();
    const validCarrier: CarrierOption =
      carParam === "dhl" ||
      carParam === "fedex" ||
      carParam === "ups" ||
      carParam === "usps"
        ? carParam
        : "auto";

    setTrackingNumber(num);
    setCarrier(validCarrier);

    if (num.trim().length >= 6) {
      performTrack(num, validCarrier);
    }
  }, [searchParams, performTrack]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    performTrack(trackingNumber, carrier);
  };

  return (
    <div className="min-h-[75vh] bg-surface text-foreground">
      {/* Header Banner */}
      <section className="border-b border-border bg-gradient-to-b from-surface-muted via-surface-muted/60 to-surface py-10 sm:py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-5 flex justify-center">
            <ol className="flex items-center gap-1.5 text-xs text-muted">
              <li>
                <Link href="/" className="inline-flex items-center gap-1 hover:text-primary transition-colors">
                  <Home className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Home</span>
                </Link>
              </li>
              <li>
                <ChevronRight className="h-3.5 w-3.5 text-muted-light/60" aria-hidden="true" />
              </li>
              <li>
                <span className="font-bold text-primary" aria-current="page">
                  Tracking
                </span>
              </li>
            </ol>
          </nav>

          <h1 className="font-display text-3xl font-black tracking-tight text-accent sm:text-4xl lg:text-[42px]">
            Track Your Shipment
          </h1>
          <p className="mt-3 text-sm sm:text-base text-muted font-medium max-w-xl mx-auto">
            Enter a tracking number below to track packages for DHL, FedEx, UPS, and USPS.
          </p>

          {/* 4 Carrier Badges */}
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 items-center max-w-3xl mx-auto">
            <button
              type="button"
              onClick={() => setCarrier("dhl")}
              className={`flex flex-col items-center justify-center rounded-2xl border bg-surface p-4 transition-all duration-200 cursor-pointer ${
                carrier === "dhl"
                  ? "border-accent ring-2 ring-accent/25 shadow-md"
                  : "border-border hover:border-primary/40 hover:shadow-xs"
              }`}
            >
              <DHLLogo className="h-8 w-auto" />
              <span className="mt-1.5 text-[11px] font-bold text-muted">DHL Express</span>
            </button>

            <button
              type="button"
              onClick={() => setCarrier("fedex")}
              className={`flex flex-col items-center justify-center rounded-2xl border bg-surface p-4 transition-all duration-200 cursor-pointer ${
                carrier === "fedex"
                  ? "border-accent ring-2 ring-accent/25 shadow-md"
                  : "border-border hover:border-primary/40 hover:shadow-xs"
              }`}
            >
              <FedExLogo className="h-8 w-auto" />
              <span className="mt-1.5 text-[11px] font-bold text-muted">Authorized ShipCenter</span>
            </button>

            <button
              type="button"
              onClick={() => setCarrier("ups")}
              className={`flex flex-col items-center justify-center rounded-2xl border bg-surface p-4 transition-all duration-200 cursor-pointer ${
                carrier === "ups"
                  ? "border-accent ring-2 ring-accent/25 shadow-md"
                  : "border-border hover:border-primary/40 hover:shadow-xs"
              }`}
            >
              <UPSLogo className="h-8 w-auto" />
              <span className="mt-1.5 text-[11px] font-bold text-muted">Authorized Shipping Outlet</span>
            </button>

            <button
              type="button"
              onClick={() => setCarrier("usps")}
              className={`flex flex-col items-center justify-center rounded-2xl border bg-surface p-4 transition-all duration-200 cursor-pointer ${
                carrier === "usps"
                  ? "border-accent ring-2 ring-accent/25 shadow-md"
                  : "border-border hover:border-primary/40 hover:shadow-xs"
              }`}
            >
              <USPSLogo className="h-8 w-auto" />
              <span className="mt-1.5 text-[11px] font-bold text-muted">Approved Postal Provider</span>
            </button>
          </div>
        </div>
      </section>

      {/* Tracking Form & Results */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-border bg-surface p-6 sm:p-8 shadow-[var(--shadow-card)] space-y-5"
          >
            <div>
              <label
                htmlFor="tracking-number-input"
                className="block text-xs font-extrabold uppercase tracking-wider text-primary mb-2"
              >
                Tracking Number
              </label>
              <div className="flex items-center gap-3 rounded-xl border border-border bg-surface px-4 py-3 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 transition-all">
                <Search className="h-5 w-5 text-muted shrink-0" aria-hidden="true" />
                <input
                  id="tracking-number-input"
                  type="text"
                  value={trackingNumber}
                  onChange={(e) => setTrackingNumber(e.target.value)}
                  placeholder="Enter Tracking Number"
                  className="w-full bg-transparent text-sm sm:text-base font-medium text-foreground placeholder:text-muted outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="carrier-select"
                className="block text-xs font-extrabold uppercase tracking-wider text-primary mb-2"
              >
                Courier Service Provider
              </label>
              <select
                id="carrier-select"
                value={carrier}
                onChange={(e) => setCarrier(e.target.value as CarrierOption)}
                className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm sm:text-base font-semibold text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all cursor-pointer"
              >
                <option value="auto">Auto-Detect Carrier</option>
                <option value="dhl">DHL Express</option>
                <option value="fedex">FedEx</option>
                <option value="ups">UPS</option>
                <option value="usps">USPS</option>
              </select>
            </div>

            {error && (
              <div
                role="alert"
                className="flex items-center gap-2 rounded-xl border border-accent/30 bg-accent/10 px-4 py-3 text-sm font-semibold text-accent-dark"
              >
                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{error}</span>
              </div>
            )}

            <div className="pt-1 flex flex-col items-center gap-2.5">
              <button
                type="submit"
                disabled={loading}
                className="inline-flex min-w-[180px] items-center justify-center gap-2 rounded-xl bg-primary hover:bg-primary-dark px-8 py-3.5 text-sm font-extrabold uppercase tracking-wider text-white shadow-sm transition-all duration-200 hover:shadow-md active:scale-95 disabled:opacity-60 cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Tracking...</span>
                  </>
                ) : (
                  <span>TRACK</span>
                )}
              </button>
              {loading && (
                <p className="text-xs font-medium text-muted text-center">
                  Fetching live carrier tracking details... This may take a few seconds.
                </p>
              )}
            </div>
          </form>

          {/* Tracking Information & History */}
          {result && (
            <div className="mt-8 rounded-3xl border border-border bg-surface p-6 sm:p-8 shadow-[var(--shadow-card)] space-y-6">
              {/* Summary Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-5">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-16 items-center justify-center rounded-xl border border-border bg-surface-muted p-2">
                    <CarrierLogo carrier={result.carrier} className="h-7 w-auto" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-muted">
                        {result.carrierLabel}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold border ${
                          /delivered/i.test(result.status)
                            ? "bg-success/10 text-success border-success/20"
                            : /exception|fail|return|delay/i.test(result.status)
                              ? "bg-accent/10 text-accent-dark border-accent/30"
                              : "bg-primary/10 text-primary border-primary/20"
                        }`}
                      >
                        <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                        {result.status}
                      </span>
                      {result.isDemoMode && (
                        <span className="inline-flex items-center rounded-full bg-surface-muted px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-muted border border-border">
                          Demo Data
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 font-mono text-base sm:text-lg font-extrabold text-primary-dark break-all">
                      {result.trackingNumber}
                    </p>
                  </div>
                </div>

                <a
                  href={result.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent hover:bg-accent-dark px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white shadow-xs transition-all"
                >
                  <span>Official {result.carrierLabel} Portal</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              {/* Meta Info */}
              <div className="grid gap-3 sm:grid-cols-2 text-xs">
                <div className="flex items-center gap-2.5 rounded-xl bg-surface-muted/60 px-4 py-3">
                  <Clock className="h-4 w-4 text-accent shrink-0" aria-hidden="true" />
                  <div>
                    <span className="block text-muted font-medium">Last Updated</span>
                    <span className="font-bold text-primary-dark">{result.lastUpdated}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 rounded-xl bg-surface-muted/60 px-4 py-3">
                  <PackageCheck className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                  <div>
                    <span className="block text-muted font-medium">
                      {result.actualDeliveryDate
                        ? "Delivered On"
                        : result.estimatedDelivery
                          ? "Estimated Delivery"
                          : "Tracking Source"}
                    </span>
                    <span className="font-bold text-primary-dark">
                      {result.actualDeliveryDate ||
                        result.estimatedDelivery ||
                        (result.isLiveApi
                          ? `${result.carrierLabel} Live Tracking`
                          : `${result.carrierLabel} Official Tracking`)}
                    </span>
                  </div>
                </div>
                {result.origin && (
                  <div className="flex items-center gap-2.5 rounded-xl bg-surface-muted/60 px-4 py-3">
                    <MapPin className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                    <div>
                      <span className="block text-muted font-medium">Origin</span>
                      <span className="font-bold text-primary-dark">{result.origin}</span>
                    </div>
                  </div>
                )}
                {result.destination && (
                  <div className="flex items-center gap-2.5 rounded-xl bg-surface-muted/60 px-4 py-3">
                    <MapPin className="h-4 w-4 text-accent shrink-0" aria-hidden="true" />
                    <div>
                      <span className="block text-muted font-medium">Destination</span>
                      <span className="font-bold text-primary-dark">{result.destination}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Tracking History Timeline */}
              <div>
                <h2 className="font-display text-base font-extrabold text-primary-dark mb-4">
                  Tracking History
                </h2>
                {result.history.length > 0 ? (
                  <ol className="relative space-y-5 border-l-2 border-primary/20 pl-6 ml-2">
                    {result.history.map((event, idx) => (
                      <li key={idx} className="relative">
                        <span
                          className={`absolute -left-[31px] top-1 flex h-4 w-4 items-center justify-center rounded-full ring-4 ring-surface ${
                            idx === 0 ? "bg-accent" : "bg-primary/40"
                          }`}
                          aria-hidden="true"
                        />
                        <div className="rounded-xl border border-border/80 bg-surface-muted/30 p-4">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-sm font-extrabold text-primary-dark">
                              {event.status}
                            </span>
                            {event.timestamp && (
                              <span className="text-xs font-semibold text-muted">
                                {event.timestamp}
                              </span>
                            )}
                          </div>
                          <p className="mt-1 text-xs sm:text-sm text-foreground/80 leading-relaxed">
                            {event.description}
                          </p>
                          {event.location && (
                            <p className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-muted">
                              <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                              <span>{event.location}</span>
                            </p>
                          )}
                        </div>
                      </li>
                    ))}
                  </ol>
                ) : (
                  <p className="rounded-xl border border-border/80 bg-surface-muted/30 p-4 text-sm text-muted">
                    No scan events have been posted by the carrier yet.
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

