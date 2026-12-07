import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const customer_name = String(body.customer_name ?? "").trim();
    const phone = String(body.phone ?? "").trim();
    const email = String(body.email ?? "").trim();
    const subject = String(body.subject ?? "").trim();
    const message = String(body.message ?? "").trim();
    const car_id = body.car_id ? String(body.car_id) : null;

    if (customer_name.length < 2) {
      return NextResponse.json(
        { error: "Please provide a valid full name." },
        { status: 400 }
      );
    }
    if (phone.replace(/[^\d+]/g, "").length < 7) {
      return NextResponse.json(
        { error: "Please provide a valid phone number." },
        { status: 400 }
      );
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }
    if (subject.length < 3 || message.length < 10) {
      return NextResponse.json(
        { error: "Please provide a subject and detailed message." },
        { status: 400 }
      );
    }

    if (!isSupabaseConfigured()) {
      return NextResponse.json({
        success: true,
        storedInDb: false,
        message: "Demo mode: inquiry validated locally; use WhatsApp to connect directly.",
      });
    }

    const supabase = await createServerSupabaseClient();
    if (!supabase) {
      return NextResponse.json({
        success: true,
        storedInDb: false,
      });
    }

    const { error } = await supabase.from("contact_inquiries").insert({
      customer_name,
      phone,
      email,
      subject,
      message,
      car_id,
    });

    if (error) {
      return NextResponse.json(
        { error: error.message || "Failed to save contact inquiry." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      storedInDb: true,
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
