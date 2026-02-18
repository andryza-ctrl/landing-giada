/**
 * Meta tracking utility
 * Fires both the browser Pixel (fbq) and the server-side Conversions API
 * with the same event_id so Meta can deduplicate automatically.
 */

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

function generateEventId(eventName: string): string {
  return `${eventName}_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

interface UserData {
  email?: string;
  first_name?: string;
  last_name?: string;
}

interface MetaEventParams {
  event_name: string;
  event_source_url: string;
  event_id: string;
  user_data?: UserData;
  test_event_code?: string;
}

async function sendMetaEvent(params: MetaEventParams): Promise<void> {
  try {
    const response = await fetch("/api/meta-event", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(params),
    });

    if (!response.ok) {
      const text = await response.text();
      try {
        const err = JSON.parse(text);
        console.error("[Meta CAPI] Failed:", err);
      } catch {
        console.error("[Meta CAPI] Failed:", response.status, text);
      }
    }
  } catch (error) {
    console.error("[Meta CAPI] Error:", error);
  }
}

/**
 * Fire a pixel event via fbq with the same eventID for deduplication.
 */
function firePixelEvent(eventName: string, eventId: string): void {
  if (typeof window !== "undefined" && window.fbq) {
    window.fbq("track", eventName, {}, { eventID: eventId });
  }
}

/**
 * Track a Contact event (form submission).
 * Fires both Pixel + CAPI with the same event_id for deduplication.
 */
export function trackContact(userData: {
  email: string;
  firstName: string;
  lastName: string;
}): void {
  const eventId = generateEventId("Contact");

  // Browser pixel
  firePixelEvent("Contact", eventId);

  // Server-side CAPI
  sendMetaEvent({
    event_name: "Contact",
    event_source_url: window.location.href,
    event_id: eventId,
    user_data: {
      email: userData.email,
      first_name: userData.firstName,
      last_name: userData.lastName,
    },
  });
}

/**
 * Track a ViewContent event (page view).
 * Fires both Pixel + CAPI with the same event_id for deduplication.
 */
export function trackViewContent(): void {
  const eventId = generateEventId("ViewContent");

  // Browser pixel
  firePixelEvent("ViewContent", eventId);

  // Server-side CAPI
  sendMetaEvent({
    event_name: "ViewContent",
    event_source_url: window.location.href,
    event_id: eventId,
  });
}
