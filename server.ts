import dotenv from 'dotenv';
import express from 'express';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';
import {createServer as createViteServer} from 'vite';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const WHATSAPP_NUMBER = process.env.WHATSAPP_RECIPIENT_NUMBER || '2347071473105';

interface RoomRateInfo {
  id: string;
  name: string;
  pricePerNight: number;
}

const ROOM_RATES: Record<string, RoomRateInfo> = {
  'executive-suite': {
    id: 'executive-suite',
    name: 'Executive Suite',
    pricePerNight: 95000,
  },
  'premium-suite': {
    id: 'premium-suite',
    name: 'Premium Suite',
    pricePerNight: 75000,
  },
  deluxe: {
    id: 'deluxe',
    name: 'Deluxe',
    pricePerNight: 39000,
  },
  standard: {
    id: 'standard',
    name: 'Standard',
    pricePerNight: 35000,
  },
};

interface ReservationRecord {
  reference: string;
  checkInDate: string;
  checkOutDate: string;
  nights: number;
  roomId: string;
  roomName: string;
  pricePerNight: number;
  totalAmount: number;
  fullName: string;
  email: string;
  phone: string;
  createdAt: string;
  whatsappDelivered: boolean;
}

const reservationsStore = new Map<string, ReservationRecord>();

function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString('en-NG')}`;
}

function addDaysToIsoDate(isoDate: string, days: number): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

async function sendViaWhatsAppCloudApi(text: string): Promise<boolean> {
  const token = process.env.WHATSAPP_ACCESS_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  if (!token || !phoneNumberId) {
    return false;
  }

  try {
    const response = await fetch(
      `https://graph.facebook.com/v21.0/${encodeURIComponent(phoneNumberId)}/messages`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messaging_product: 'whatsapp',
          to: WHATSAPP_NUMBER,
          type: 'text',
          text: {body: text},
        }),
      },
    );
    return response.ok;
  } catch (error) {
    console.error('WhatsApp Cloud API dispatch error:', error);
    return false;
  }
}

function buildConciergeReply(rawMessage: string): string {
  const text = rawMessage.toLowerCase();

  if (
    text.includes('price') ||
    text.includes('rate') ||
    text.includes('cost') ||
    text.includes('how much') ||
    text.includes('room') ||
    text.includes('suite')
  ) {
    return (
      'Our nightly rates at Cavan Hotels are: Executive Suite at ₦95,000, Premium Suite at ₦75,000, Deluxe at ₦39,000, and Standard at ₦35,000. All stays include 24/7 electricity, high-speed WiFi, and 24/7 security.'
    );
  }

  if (text.includes('check-in') || text.includes('check in') || text.includes('check out') || text.includes('time')) {
    return 'Check-in and check-out at Cavan Hotels are both at 12:00 PM. Let us know your arrival window if you need luggage hold at reception.';
  }

  if (
    text.includes('address') ||
    text.includes('location') ||
    text.includes('where') ||
    text.includes('direction') ||
    text.includes('benin')
  ) {
    return 'You will find us at 1, Osemwengie Street, Off Ogunmwenyi Road, Irhirhi (32 Ogunmwenyi Rd, Oka, Benin City 300102, Edo, Nigeria). Call +234 707 147 3105 if your driver needs gate directions.';
  }

  if (
    text.includes('food') ||
    text.includes('restaurant') ||
    text.includes('bar') ||
    text.includes('drink') ||
    text.includes('dining') ||
    text.includes('wifi') ||
    text.includes('power') ||
    text.includes('light') ||
    text.includes('electricity')
  ) {
    return 'Guests enjoy uninterrupted 24/7 electricity, high-speed WiFi throughout the property, our in-house restaurant, twilight outdoor bar, premium room service, and 24/7 security.';
  }

  if (text.includes('book') || text.includes('reserve') || text.includes('available') || text.includes('availability')) {
    return 'We would be delighted to host you. Please share your check-in date, number of nights, preferred room type, full name, email, and telephone—or tap "Send to WhatsApp" below to confirm directly with our front desk on +234 707 147 3105.';
  }

  return 'Thank you for messaging Cavan Hotels Front Desk. Your note is ready for our concierge team on +234 707 147 3105—tap "Continue in WhatsApp" anytime for instant two-way WhatsApp messaging, or ask about room rates, 12 PM check-in, dining, or directions.';
}

async function startServer() {
  const app = express();
  app.use(express.json({limit: '256kb'}));

  let cachedHotelLocation: {
    lat: number;
    lng: number;
    formattedAddress: string;
    placeId?: string;
  } | null = null;

  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      whatsappCloudConfigured: Boolean(process.env.WHATSAPP_ACCESS_TOKEN && process.env.WHATSAPP_PHONE_NUMBER_ID),
    });
  });

  app.get('/api/hotel-location', async (_req, res) => {
    if (cachedHotelLocation) {
      res.json(cachedHotelLocation);
      return;
    }

    const mapsApiKey = process.env.VITE_GOOGLE_MAPS_API_KEY;
    if (!mapsApiKey) {
      res.status(503).json({error: 'Google Maps API key not configured.'});
      return;
    }

    const addressQuery = encodeURIComponent(
      '32 Ogunmwenyi Rd, Oka, Benin City 300102, Edo, Nigeria',
    );

    try {
      const response = await fetch(
        `https://geocode.googleapis.com/v4/geocode/address/${addressQuery}?regionCode=ng`,
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'X-Goog-Api-Key': mapsApiKey,
            'X-Goog-FieldMask': 'results.placeId,results.location,results.formattedAddress',
            'X-Goog-Maps-Solution-ID': 'gmp_mcp_codeassist_v1_aistudio',
          },
        },
      );

      const data = await response.json();
      if (response.status === 429 || data?.error?.status === 'RESOURCE_EXHAUSTED') {
        res.status(429).json({error: 'RESOURCE_EXHAUSTED'});
        return;
      }

      const first = data?.results?.[0];
      if (
        response.ok &&
        first?.location &&
        typeof first.location.latitude === 'number' &&
        typeof first.location.longitude === 'number'
      ) {
        cachedHotelLocation = {
          lat: first.location.latitude,
          lng: first.location.longitude,
          formattedAddress:
            first.formattedAddress || '32 Ogunmwenyi Rd, Oka, Benin City 300102, Edo, Nigeria',
          placeId: first.placeId,
        };
        res.json(cachedHotelLocation);
        return;
      }

      res.status(404).json({error: 'Location could not be geocoded.'});
    } catch (err) {
      console.error('Geocoding v4 error:', err);
      res.status(502).json({error: 'Unable to reach geocoding service.'});
    }
  });

  app.post('/api/reservations', async (req, res) => {
    const {checkInDate, nights, roomId, fullName, email, phone} = req.body ?? {};

    if (
      typeof checkInDate !== 'string' ||
      !/^\d{4}-\d{2}-\d{2}$/.test(checkInDate) ||
      typeof fullName !== 'string' ||
      fullName.trim().length < 2 ||
      typeof email !== 'string' ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      typeof phone !== 'string' ||
      phone.replace(/\D/g, '').length < 7
    ) {
      res.status(400).json({error: 'Please complete all required guest and stay fields accurately.'});
      return;
    }

    const parsedNights = Number(nights);
    if (!Number.isInteger(parsedNights) || parsedNights < 1 || parsedNights > 30) {
      res.status(400).json({error: 'Number of nights must be between 1 and 30.'});
      return;
    }

    const room = typeof roomId === 'string' ? ROOM_RATES[roomId] : undefined;
    if (!room) {
      res.status(400).json({error: 'Please select a valid room category.'});
      return;
    }

    const checkOutDate = addDaysToIsoDate(checkInDate, parsedNights);
    const totalAmount = room.pricePerNight * parsedNights;
    const reference = `CAV-${Math.random().toString(36).slice(2, 6).toUpperCase()}${Date.now().toString().slice(-3)}`;

    const summaryText = [
      `Hello Cavan Hotels, I would like to confirm a reservation (${reference}):`,
      `• Room Type: ${room.name} (${formatNaira(room.pricePerNight)}/night)`,
      `• Check-in: ${checkInDate} (12:00 PM)`,
      `• Check-out: ${checkOutDate} (12:00 PM)`,
      `• Number of Nights: ${parsedNights}`,
      `• Estimated Total: ${formatNaira(totalAmount)}`,
      `• Full Name: ${fullName.trim()}`,
      `• Email: ${email.trim()}`,
      `• Telephone: ${phone.trim()}`,
    ].join('\n');

    const whatsappDelivered = await sendViaWhatsAppCloudApi(summaryText);

    const record: ReservationRecord = {
      reference,
      checkInDate,
      checkOutDate,
      nights: parsedNights,
      roomId: room.id,
      roomName: room.name,
      pricePerNight: room.pricePerNight,
      totalAmount,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      createdAt: new Date().toISOString(),
      whatsappDelivered,
    };

    reservationsStore.set(reference, record);

    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(summaryText)}`;
    const mailtoSubject = encodeURIComponent(`Reservation Request ${reference} — ${room.name}`);
    const mailtoBody = encodeURIComponent(summaryText);
    const mailtoUrl = `mailto:cavanbrics@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;

    res.status(201).json({
      reservation: record,
      waUrl,
      mailtoUrl,
    });
  });

  app.post('/api/whatsapp/send', async (req, res) => {
    const {guestName, message} = req.body ?? {};
    if (typeof message !== 'string' || message.trim().length === 0) {
      res.status(400).json({error: 'Message cannot be empty.'});
      return;
    }

    const cleanMessage = message.trim().slice(0, 1000);
    const senderLabel = typeof guestName === 'string' && guestName.trim() ? guestName.trim() : 'Website Guest';
    const outboundPayload = `[Cavan Hotels Live Chat — ${senderLabel}]: ${cleanMessage}`;

    const deliveredViaCloudApi = await sendViaWhatsAppCloudApi(outboundPayload);
    const reply = buildConciergeReply(cleanMessage);
    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(cleanMessage)}`;

    res.json({
      deliveredViaCloudApi,
      reply,
      waUrl,
      timestamp: new Date().toISOString(),
    });
  });

  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Cavan Hotels server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start Cavan Hotels server:', err);
  process.exit(1);
});
