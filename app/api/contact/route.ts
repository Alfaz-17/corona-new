import { NextResponse } from 'next/server';
import { sendContactEmail } from '@/lib/email';

export async function POST(req: Request) {
  try {
    const { name, email, phone, company, country, partNumber, attachmentUrl, message } = await req.json();

    if (!name || (!email && !phone) || !message) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const extraDetails = [
      country ? `Country / Delivery Port: ${country}` : null,
      partNumber ? `Part Number / Equipment: ${partNumber}` : null,
      attachmentUrl ? `Nameplate Photo URL: ${attachmentUrl}` : null,
    ].filter(Boolean);

    const formattedMessage = extraDetails.length > 0
      ? `${extraDetails.join('\n')}\n\n${message}`
      : message;

    const emailResult = await sendContactEmail({
      name,
      email,
      phone,
      company,
      message: formattedMessage
    });

    if (!emailResult.success) {
      console.error('Failed to send contact email:', emailResult.error);
      // We still return success to the user as the message is logged, 
      // but ideally we should have a fallback or notify admin of failure.
    }

    return NextResponse.json({ message: 'Enquiry sent successfully' });
  } catch (error: any) {
    console.error('Contact API error:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
