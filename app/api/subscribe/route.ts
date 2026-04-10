import { NextResponse } from "next/server";

/**
 * POST /api/subscribe
 *
 * Two-step flow:
 *   1. Create or update the profile  (POST /api/profiles)
 *   2. Add the profile to the list   (POST /api/lists/{id}/relationships/profiles)
 *
 * This bypasses the list's double-opt-in gate so the email lands on the list
 * immediately — appropriate for a coming-soon / founding-500 signup where there
 * is no ongoing marketing cadence yet.
 *
 * Requires:
 *   - KLAVIYO_API_KEY  (private API key, pk_...)
 *   - KLAVIYO_LIST_ID  (target list ID)
 *
 * If either env var is missing, we log the email to the server console and
 * return success so the page still works end-to-end in dev.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const KLAVIYO_REVISION = "2024-10-15";

function klaviyoHeaders(apiKey: string) {
  return {
    accept: "application/vnd.api+json",
    "content-type": "application/vnd.api+json",
    revision: KLAVIYO_REVISION,
    Authorization: `Klaviyo-API-Key ${apiKey}`,
  };
}

export async function POST(request: Request) {
  let body: { email?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const email = typeof body.email === "string" ? body.email.trim() : "";
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Invalid email address." }, { status: 400 });
  }

  const apiKey = process.env.KLAVIYO_API_KEY;
  const listId = process.env.KLAVIYO_LIST_ID;

  // Graceful dev fallback — no Klaviyo configured yet
  if (!apiKey || !listId) {
    console.log(`[subscribe] (dev fallback — Klaviyo not configured) email: ${email}`);
    return NextResponse.json({ ok: true, dev: true });
  }

  try {
    // ── Step 1: Create or update profile ──────────────────────────────────
    const profileRes = await fetch("https://a.klaviyo.com/api/profiles", {
      method: "POST",
      headers: klaviyoHeaders(apiKey),
      body: JSON.stringify({
        data: {
          type: "profile",
          attributes: { email },
        },
      }),
    });

    let profileId: string | null = null;

    if (profileRes.status === 201) {
      // New profile created
      const created = await profileRes.json();
      profileId = created.data?.id;
      console.log(`[subscribe] profile created: ${profileId}`);
    } else if (profileRes.status === 409) {
      // Profile already exists — extract the ID from the duplicate error
      const conflict = await profileRes.json();
      profileId = conflict.errors?.[0]?.meta?.duplicate_profile_id ?? null;
      console.log(`[subscribe] profile already exists: ${profileId}`);
    } else {
      const text = await profileRes.text().catch(() => "");
      console.error("[subscribe] profile create error:", profileRes.status, text);
      return NextResponse.json(
        { error: "Subscription failed. Please try again." },
        { status: 502 }
      );
    }

    if (!profileId) {
      console.error("[subscribe] could not resolve profile ID");
      return NextResponse.json(
        { error: "Subscription failed. Please try again." },
        { status: 502 }
      );
    }

    // ── Step 2: Add profile to the list ───────────────────────────────────
    const listRes = await fetch(
      `https://a.klaviyo.com/api/lists/${listId}/relationships/profiles`,
      {
        method: "POST",
        headers: klaviyoHeaders(apiKey),
        body: JSON.stringify({
          data: [{ type: "profile", id: profileId }],
        }),
      }
    );

    if (!listRes.ok && listRes.status !== 204) {
      const text = await listRes.text().catch(() => "");
      console.error("[subscribe] list-add error:", listRes.status, text);
      return NextResponse.json(
        { error: "Subscription failed. Please try again." },
        { status: 502 }
      );
    }

    console.log(`[subscribe] ✓ ${email} added to list ${listId}`);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[subscribe] Network error:", err);
    return NextResponse.json(
      { error: "Subscription failed. Please try again." },
      { status: 502 }
    );
  }
}
