import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

// Fallback or read from environment
const RESEND_API_KEY = process.env.RESEND_API_KEY;
const OPERATOR_EMAIL = process.env.OPERATOR_EMAIL || "bookings@rosythtaxis.co.uk";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { pickup, destination, date, time, name, phone, notes } = body;

    // Server-side validation
    if (!pickup || !destination || !date || !time || !name || !phone) {
      return NextResponse.json(
        { error: "Missing required fields in booking payload" },
        { status: 400 }
      );
    }

    console.log(`[New Booking Request Received]
    Name: ${name}
    Phone: ${phone}
    Pickup: ${pickup}
    Destination: ${destination}
    Date: ${date}
    Time: ${time}
    Notes: ${notes || "None"}
    `);

    // If Resend API key is not defined, fall back to console logging for development
    if (!RESEND_API_KEY || RESEND_API_KEY === "re_123456789") {
      console.warn("WARNING: RESEND_API_KEY is not configured. Booking logged to console only.");
      return NextResponse.json({
        success: true,
        message: "Booking logged successfully (development mode)",
      });
    }

    const resend = new Resend(RESEND_API_KEY);

    const emailData = await resend.emails.send({
      from: "Rosyth Taxis <bookings@rosythtaxis.co.uk>",
      to: OPERATOR_EMAIL,
      subject: `New Online Booking Request - ${name}`,
      html: `
        <h2>New Taxi Booking Request</h2>
        <table border="1" cellpadding="8" style="border-collapse: collapse; font-family: sans-serif;">
          <tr><td><strong>Customer Name</strong></td><td>${name}</td></tr>
          <tr><td><strong>Phone Number</strong></td><td>${phone}</td></tr>
          <tr><td><strong>Pickup Location</strong></td><td>${pickup}</td></tr>
          <tr><td><strong>Destination</strong></td><td>${destination}</td></tr>
          <tr><td><strong>Date</strong></td><td>${date}</td></tr>
          <tr><td><strong>Time</strong></td><td>${time}</td></tr>
          <tr><td><strong>Notes / Instructions</strong></td><td>${notes || "None"}</td></tr>
        </table>
        <br />
        <p><em>Please call the customer directly to confirm details and dispatch the vehicle.</em></p>
      `,
    });

    if (emailData.error) {
      console.error("Resend API Error:", emailData.error);
      return NextResponse.json(
        { error: "Failed to send email notification" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Booking confirmation sent successfully",
      id: emailData.data?.id,
    });
  } catch (error) {
    console.error("Internal Server Error in /api/book:", error);
    return NextResponse.json(
      { error: "Internal server error occurred" },
      { status: 500 }
    );
  }
}
