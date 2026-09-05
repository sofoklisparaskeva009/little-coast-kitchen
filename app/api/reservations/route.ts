import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    let body: any = {};
    try {
      body = await request.json();
    } catch (e) {
      console.warn("[Server /api/reservations] Unable to parse JSON body, reading text:", e);
      const text = await request.text();
      try {
        body = JSON.parse(text);
      } catch (err) {
        console.error("[Server /api/reservations] Raw text body could not be parsed as JSON:", text);
      }
    }

    // Support flat body, nested body.formData, body.data, or body.reservation
    const src = body.formData || body.data || body.reservation || body || {};

    const name = String(src.name || src.fullName || src.full_name || src.customer_name || src.Name || "").trim();
    const email = String(src.email || src.customer_email || src.email_address || src.Email || "").trim();
    const phone = String(src.phone || src.phoneNumber || src.phone_number || src.contact_phone || src.Phone || "").trim();
    const date = String(src.date || src.reservationDate || src.reservation_date || src.booking_date || src.Date || "").trim();
    const time = String(src.time || src.reservationTime || src.reservation_time || src.booking_time || src.Time || "").trim();
    const rawGuests = src.guests ?? src.guestCount ?? src.guest_count ?? src.people ?? src.Guests ?? "2";
    const guestsStr = String(rawGuests).trim();
    const guestsNum = parseInt(guestsStr, 10) || 2;
    const notes = String(src.notes || src.specialRequests || src.special_requests || src.comments || src.message || src.Notes || "").trim();
    const createdAt = src.createdAt || src.timestamp || new Date().toISOString();

    // Comprehensive payload sent to Make Webhook containing all common key aliases so Make scenario mappings always match
    const payload = {
      // Standard / Flat keys
      name,
      email,
      phone,
      date,
      time,
      guests: guestsStr,
      notes,
      createdAt,

      // Make / Integromat Common Aliases
      full_name: name,
      fullName: name,
      customer_name: name,
      client_name: name,
      Name: name,

      email_address: email,
      customer_email: email,
      Email: email,

      phone_number: phone,
      contact_phone: phone,
      mobile: phone,
      Phone: phone,

      reservation_date: date,
      booking_date: date,
      Date: date,

      reservation_time: time,
      booking_time: time,
      Time: time,

      guest_count: guestsNum,
      guests_count: guestsNum,
      number_of_guests: guestsNum,
      party_size: guestsNum,
      people: guestsNum,
      Guests: guestsStr,

      special_requests: notes,
      comments: notes,
      message: notes,
      Notes: notes,

      // Nested structures for scenarios expecting nested objects
      formData: {
        name,
        email,
        phone,
        date,
        time,
        guests: guestsStr,
        notes,
        createdAt,
      },
      data: {
        name,
        email,
        phone,
        date,
        time,
        guests: guestsStr,
        notes,
        createdAt,
      }
    };

    const baseUrl =
      process.env.MAKE_WEBHOOK_URL ||
      process.env.NEXT_PUBLIC_MAKE_WEBHOOK_URL ||
      "https://hook.eu1.make.com/uw5q1agadaopagss2dg4g1y8ll5ngkdn";

    // Build URL search params so parameters are delivered in BOTH the URL query string AND the POST body
    const queryParams = new URLSearchParams({
      name,
      email,
      phone,
      date,
      time,
      guests: guestsStr,
      notes,
      createdAt,
      full_name: name,
      fullName: name,
      customer_name: name,
      email_address: email,
      phone_number: phone,
      reservation_date: date,
      reservation_time: time,
      guest_count: String(guestsNum),
      special_requests: notes,
    });

    const targetUrl = `${baseUrl}${baseUrl.includes("?") ? "&" : "?"}${queryParams.toString()}`;

    console.log("[Server /api/reservations] Sending reservation payload to Make Webhook URL:", targetUrl);
    console.log("[Server /api/reservations] Body Payload:", payload);

    const makeResponse = await fetch(targetUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const responseText = await makeResponse.text();
    console.log("[Server /api/reservations] Make Webhook Response Status:", makeResponse.status);
    console.log("[Server /api/reservations] Make Webhook Response Body:", responseText);

    if (!makeResponse.ok) {
      console.error("[Server /api/reservations] Make Webhook non-OK response:", makeResponse.status, responseText);
      return NextResponse.json(
        { success: false, error: responseText || `Make Webhook failed with status ${makeResponse.status}` },
        { status: makeResponse.status }
      );
    }

    return NextResponse.json({
      success: true,
      message: responseText || "Data sent to Make successfully",
      payload,
    });
  } catch (error: any) {
    console.error("[Server /api/reservations] Exception sending data to Make:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}
