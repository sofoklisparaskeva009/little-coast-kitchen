import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Explicitly structure all 8 reservation fields
    const payload = {
      name: body.name || "",
      email: body.email || "",
      phone: body.phone || "",
      date: body.date || "",
      time: body.time || "",
      guests: body.guests ?? "",
      notes: body.notes || "",
      createdAt: body.createdAt || new Date().toISOString(),
    };

    const makeWebhookUrl =
      process.env.MAKE_WEBHOOK_URL ||
      process.env.NEXT_PUBLIC_MAKE_WEBHOOK_URL ||
      "https://hook.eu1.make.com/uw5q1agadaopagss2dg4g1y8ll5ngkdn";

    console.log("[Server /api/reservations] Sending payload to Make Webhook:", payload);

    const makeResponse = await fetch(makeWebhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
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



