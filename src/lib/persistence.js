import fs from "fs/promises";
import path from "path";
import { dbConnect, isDbConfigured } from "./db";
import { Assessment } from "./models/Assessment";
import { Order } from "./models/Order";
import { Booking } from "./models/Booking";
import { Subscriber } from "./models/Subscriber";

const LOCAL_DATA_DIR = path.join(process.cwd(), ".local-data");

async function readLocalCollection(name) {
  try {
    const file = path.join(LOCAL_DATA_DIR, `${name}.json`);
    const raw = await fs.readFile(file, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeLocalCollection(name, records) {
  await fs.mkdir(LOCAL_DATA_DIR, { recursive: true });
  const file = path.join(LOCAL_DATA_DIR, `${name}.json`);
  await fs.writeFile(file, JSON.stringify(records, null, 2), "utf-8");
}

function makeLocalId(prefix) {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

// --- ASSESSMENTS ---
export async function saveAssessmentRecord(payload) {
  if (isDbConfigured()) {
    await dbConnect();
    const doc = await Assessment.create(payload);
    return { id: doc._id.toString(), storage: "mongodb", record: doc.toObject() };
  }

  const records = await readLocalCollection("assessments");
  const record = {
    _id: makeLocalId("asmt"),
    ...payload,
    createdAt: new Date().toISOString(),
  };
  records.push(record);
  await writeLocalCollection("assessments", records);
  return { id: record._id, storage: "local", record };
}

// --- ORDERS ---
export async function findOrderBySessionId(stripeSessionId) {
  if (isDbConfigured()) {
    await dbConnect();
    return Order.findOne({ stripeSessionId }).lean();
  }
  const orders = await readLocalCollection("orders");
  return orders.find((o) => o.stripeSessionId === stripeSessionId) || null;
}

export async function findOrderByDownloadToken(downloadToken) {
  if (isDbConfigured()) {
    await dbConnect();
    return Order.findOne({ downloadToken }).lean();
  }
  const orders = await readLocalCollection("orders");
  return orders.find((o) => o.downloadToken === downloadToken) || null;
}

export async function createOrGetOrderIdempotent(orderPayload) {
  if (isDbConfigured()) {
    await dbConnect();
    const existing = await Order.findOne({
      stripeSessionId: orderPayload.stripeSessionId,
    }).lean();
    if (existing) {
      return { order: existing, created: false };
    }
    const created = await Order.create(orderPayload);
    return { order: created.toObject(), created: true };
  }

  const orders = await readLocalCollection("orders");
  const existing = orders.find(
    (o) => o.stripeSessionId === orderPayload.stripeSessionId
  );
  if (existing) {
    return { order: existing, created: false };
  }
  const record = {
    _id: makeLocalId("ord"),
    ...orderPayload,
    createdAt: new Date().toISOString(),
  };
  orders.push(record);
  await writeLocalCollection("orders", orders);
  return { order: record, created: true };
}

export async function incrementOrderDownloadCount(downloadToken) {
  if (isDbConfigured()) {
    await dbConnect();
    const updated = await Order.findOneAndUpdate(
      {
        downloadToken,
        tokenExpiresAt: { $gt: new Date() },
        $expr: { $lt: ["$downloadCount", "$maxDownloads"] },
      },
      { $inc: { downloadCount: 1 } },
      { new: true }
    ).lean();
    return updated;
  }

  const orders = await readLocalCollection("orders");
  const idx = orders.findIndex((o) => o.downloadToken === downloadToken);
  if (idx === -1) return null;
  const order = orders[idx];
  if (new Date(order.tokenExpiresAt) <= new Date()) return null;
  if ((order.downloadCount || 0) >= (order.maxDownloads || 5)) return null;
  order.downloadCount = (order.downloadCount || 0) + 1;
  orders[idx] = order;
  await writeLocalCollection("orders", orders);
  return order;
}

// --- BOOKINGS ---
export async function saveBookingRecord(payload) {
  if (isDbConfigured()) {
    await dbConnect();
    const doc = await Booking.create(payload);
    return doc.toObject();
  }
  const bookings = await readLocalCollection("bookings");
  const record = {
    _id: makeLocalId("book"),
    ...payload,
    createdAt: new Date().toISOString(),
  };
  bookings.push(record);
  await writeLocalCollection("bookings", bookings);
  return record;
}

export async function updateBookingByStripeSession(stripeSessionId, patch) {
  if (isDbConfigured()) {
    await dbConnect();
    return Booking.findOneAndUpdate(
      { stripeSessionId },
      { $set: patch },
      { new: true }
    ).lean();
  }
  const bookings = await readLocalCollection("bookings");
  const idx = bookings.findIndex((b) => b.stripeSessionId === stripeSessionId);
  if (idx === -1) return null;
  bookings[idx] = { ...bookings[idx], ...patch };
  await writeLocalCollection("bookings", bookings);
  return bookings[idx];
}

export async function findBookingByRefOrSession({ bookingRef, stripeSessionId }) {
  if (isDbConfigured()) {
    await dbConnect();
    const query = stripeSessionId ? { stripeSessionId } : { bookingRef };
    return Booking.findOne(query).lean();
  }
  const bookings = await readLocalCollection("bookings");
  return (
    bookings.find((b) =>
      stripeSessionId
        ? b.stripeSessionId === stripeSessionId
        : b.bookingRef === bookingRef
    ) || null
  );
}

// --- SUBSCRIBERS (DOUBLE OPT-IN) ---
export async function upsertPendingSubscriber({
  email,
  name,
  source,
  leadMagnet,
  consentText,
  confirmTokenHash,
  confirmTokenExpiresAt,
  unsubscribeToken,
}) {
  const normalizedEmail = email.trim().toLowerCase();
  const now = new Date();

  if (isDbConfigured()) {
    await dbConnect();
    const existing = await Subscriber.findOne({ email: normalizedEmail });
    if (existing) {
      if (existing.status === "confirmed") {
        return { subscriber: existing.toObject(), alreadyConfirmed: true };
      }
      existing.name = name || existing.name;
      existing.source = source || existing.source;
      existing.leadMagnet = leadMagnet || existing.leadMagnet;
      existing.consentGiven = true;
      existing.consentText = consentText;
      existing.consentTimestamp = now;
      existing.status = "pending";
      existing.confirmTokenHash = confirmTokenHash;
      existing.confirmTokenExpiresAt = confirmTokenExpiresAt;
      if (!existing.unsubscribeToken) existing.unsubscribeToken = unsubscribeToken;
      await existing.save();
      return { subscriber: existing.toObject(), alreadyConfirmed: false };
    }

    const doc = await Subscriber.create({
      email: normalizedEmail,
      name: name || "",
      source: source || "website",
      leadMagnet: leadMagnet || "hr-starter-prompt-pack",
      consentGiven: true,
      consentText,
      consentTimestamp: now,
      status: "pending",
      confirmTokenHash,
      confirmTokenExpiresAt,
      unsubscribeToken,
    });
    return { subscriber: doc.toObject(), alreadyConfirmed: false };
  }

  const list = await readLocalCollection("subscribers");
  const idx = list.findIndex((s) => s.email === normalizedEmail);
  if (idx !== -1) {
    if (list[idx].status === "confirmed") {
      return { subscriber: list[idx], alreadyConfirmed: true };
    }
    list[idx] = {
      ...list[idx],
      name: name || list[idx].name,
      source: source || list[idx].source,
      leadMagnet: leadMagnet || list[idx].leadMagnet,
      consentGiven: true,
      consentText,
      consentTimestamp: now.toISOString(),
      status: "pending",
      confirmTokenHash,
      confirmTokenExpiresAt: confirmTokenExpiresAt.toISOString(),
    };
    await writeLocalCollection("subscribers", list);
    return { subscriber: list[idx], alreadyConfirmed: false };
  }

  const record = {
    _id: makeLocalId("sub"),
    email: normalizedEmail,
    name: name || "",
    source: source || "website",
    leadMagnet: leadMagnet || "hr-starter-prompt-pack",
    consentGiven: true,
    consentText,
    consentTimestamp: now.toISOString(),
    status: "pending",
    confirmTokenHash,
    confirmTokenExpiresAt: confirmTokenExpiresAt.toISOString(),
    unsubscribeToken,
    espSyncedProviders: [],
    createdAt: now.toISOString(),
  };
  list.push(record);
  await writeLocalCollection("subscribers", list);
  return { subscriber: record, alreadyConfirmed: false };
}

export async function confirmSubscriberAtomically(confirmTokenHash) {
  const now = new Date();
  if (isDbConfigured()) {
    await dbConnect();
    const doc = await Subscriber.findOneAndUpdate(
      {
        confirmTokenHash,
        confirmTokenExpiresAt: { $gt: now },
      },
      {
        $set: {
          status: "confirmed",
          confirmedAt: now,
          confirmTokenHash: null,
          confirmTokenExpiresAt: null,
        },
      },
      { new: true }
    ).lean();
    return doc;
  }

  const list = await readLocalCollection("subscribers");
  const idx = list.findIndex(
    (s) =>
      s.confirmTokenHash === confirmTokenHash &&
      s.confirmTokenExpiresAt &&
      new Date(s.confirmTokenExpiresAt) > now
  );
  if (idx === -1) return null;
  list[idx] = {
    ...list[idx],
    status: "confirmed",
    confirmedAt: now.toISOString(),
    confirmTokenHash: null,
    confirmTokenExpiresAt: null,
  };
  await writeLocalCollection("subscribers", list);
  return list[idx];
}

export async function updateSubscriberProviders(email, providers) {
  if (!providers?.length) return;
  if (isDbConfigured()) {
    await dbConnect();
    await Subscriber.updateOne(
      { email: email.toLowerCase() },
      { $addToSet: { espSyncedProviders: { $each: providers } } }
    );
    return;
  }
  const list = await readLocalCollection("subscribers");
  const idx = list.findIndex((s) => s.email === email.toLowerCase());
  if (idx !== -1) {
    const merged = new Set([...(list[idx].espSyncedProviders || []), ...providers]);
    list[idx].espSyncedProviders = [...merged];
    await writeLocalCollection("subscribers", list);
  }
}

export async function unsubscribeByToken(unsubscribeToken) {
  const now = new Date();
  if (isDbConfigured()) {
    await dbConnect();
    return Subscriber.findOneAndUpdate(
      { unsubscribeToken },
      { $set: { status: "unsubscribed", unsubscribedAt: now } },
      { new: true }
    ).lean();
  }
  const list = await readLocalCollection("subscribers");
  const idx = list.findIndex((s) => s.unsubscribeToken === unsubscribeToken);
  if (idx === -1) return null;
  list[idx] = {
    ...list[idx],
    status: "unsubscribed",
    unsubscribedAt: now.toISOString(),
  };
  await writeLocalCollection("subscribers", list);
  return list[idx];
}
