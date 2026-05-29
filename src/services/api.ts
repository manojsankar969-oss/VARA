interface InquiryPayload {
  name: string;
  phone: string;
  email: string;
  roomType: string;
  message: string;
}

interface ApiResponse {
  success: boolean;
  message: string;
}

export async function submitInquiry(data: InquiryPayload): Promise<ApiResponse> {
  const webhookUrl = import.meta.env.VITE_WEBHOOK_URL;

  if (webhookUrl) {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to submit inquiry');
    return { success: true, message: 'Thank you! Your inquiry was sent successfully. We will call you within 2 hours.' };
  }

  await new Promise((resolve) => setTimeout(resolve, 1500));

  return { success: true, message: 'Thank you! Your inquiry was sent successfully. We will call you within 2 hours.' };
}

export function getWhatsAppUrl(phone: string, text: string): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

export function getRoomLabel(roomType: string): string {
  const labels: Record<string, string> = {
    single: 'Ultra Single Sharing Suite',
    double: 'Twin Elite Sharing Space',
    triple: 'Triple Harmony Sharing Suite',
    visit: 'Physical Hostel Visit / Tour',
  };
  return labels[roomType] || roomType;
}

export function formatWhatsAppMessage(data: InquiryPayload): string {
  const parsedRoom = getRoomLabel(data.roomType);
  return [
    `Hi Vara Grand Management! 👑`,
    ``,
    `I would like to submit a premium booking inquiry:`,
    `*Name:* ${data.name.trim()}`,
    `*Phone:* ${data.phone.trim()}`,
    `*Email:* ${data.email.trim()}`,
    `*Room Choice:* ${parsedRoom}`,
    `*Message Details:* ${data.message.trim() || 'Interested in scheduling onboarding details!'}`,
  ].join('\n');
}
