import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";

const PIXEL_ID = process.env.META_PIXEL_ID!;
const ACCESS_TOKEN = process.env.META_ACCESS_TOKEN!;
const API_VERSION = process.env.META_API_VERSION || "v21.0";

function hashSHA256(value: string): string {
  return crypto.createHash("sha256").update(value.trim().toLowerCase()).digest("hex");
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      event_name,
      event_source_url,
      event_id,
      user_data,
      custom_data,
      test_event_code,
    } = body;

    if (!event_name || !event_source_url) {
      return NextResponse.json(
        { error: "event_name and event_source_url are required" },
        { status: 400 }
      );
    }

    // Build user_data with hashing where required
    const hashedUserData: Record<string, unknown> = {};

    if (user_data?.email) {
      hashedUserData.em = [hashSHA256(user_data.email)];
    }
    if (user_data?.first_name) {
      hashedUserData.fn = [hashSHA256(user_data.first_name)];
    }
    if (user_data?.last_name) {
      hashedUserData.ln = [hashSHA256(user_data.last_name)];
    }
    // Client user agent and client IP - NOT hashed per Meta requirements
    if (user_data?.client_user_agent) {
      hashedUserData.client_user_agent = user_data.client_user_agent;
    }
    if (user_data?.client_ip_address) {
      hashedUserData.client_ip_address = user_data.client_ip_address;
    }

    // Try to get real client IP from headers if not provided
    if (!hashedUserData.client_ip_address) {
      const forwardedFor = request.headers.get("x-forwarded-for");
      const realIp = request.headers.get("x-real-ip");
      const ip = forwardedFor?.split(",")[0]?.trim() || realIp || null;
      if (ip) {
        hashedUserData.client_ip_address = ip;
      }
    }

    // Use client user agent from request headers if not provided
    if (!hashedUserData.client_user_agent) {
      const ua = request.headers.get("user-agent");
      if (ua) {
        hashedUserData.client_user_agent = ua;
      }
    }

    const eventData: Record<string, unknown> = {
      event_name,
      event_time: Math.floor(Date.now() / 1000),
      action_source: "website",
      event_source_url,
      event_id: event_id || `${event_name}_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`,
      user_data: hashedUserData,
    };

    if (custom_data) {
      eventData.custom_data = custom_data;
    }

    const payload: Record<string, unknown> = {
      data: [eventData],
    };

    // Include test_event_code if provided (for testing)
    if (test_event_code) {
      payload.test_event_code = test_event_code;
    }

    const url = `https://graph.facebook.com/${API_VERSION}/${PIXEL_ID}/events?access_token=${ACCESS_TOKEN}`;

    const metaResponse = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const text = await metaResponse.text();
    let result: Record<string, unknown> = {};
    try {
      result = text ? JSON.parse(text) : {};
    } catch {
      console.error("[Meta CAPI] Invalid JSON response:", text);
    }

    if (!metaResponse.ok) {
      console.error("[Meta CAPI] Error:", JSON.stringify(result));
      return NextResponse.json(
        { error: "Failed to send event to Meta", details: result },
        { status: metaResponse.status }
      );
    }

    return NextResponse.json({ success: true, ...result });
  } catch (error) {
    console.error("[Meta CAPI] Exception:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
