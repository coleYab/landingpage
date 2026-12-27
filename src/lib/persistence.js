import fs from "fs/promises";
import os from "os";
import path from "path";
import mongoose from "mongoose";
import { dbConnect, isDbConfigured } from "./db";
import { Assessment } from "./models/Assessment";
import { Order } from "./models/Order";
import { Booking } from "./models/Booking";
import { Subscriber } from "./models/Subscriber";
import { Product } from "./models/Product";
import { Course } from "./models/Course";
import { CatalogMeta } from "./models/CatalogMeta";
import { Contact } from "./models/Contact";
import { SHOP_PRODUCTS } from "@/data/shop-data";
import { ACADEMY_COURSES } from "@/data/academy-data";

const IS_READONLY_RUNTIME = Boolean(
  process.env.VERCEL ||
    process.env.VERCEL_ENV ||
    process.env.AWS_LAMBDA_FUNCTION_NAME
);
const REPO_LOCAL_DATA_DIR = path.join(process.cwd(), ".local-data");
const TMP_LOCAL_DATA_DIR = path.join(os.tmpdir(), "axonova-local-data");
let activeLocalDataDir = IS_READONLY_RUNTIME
  ? TMP_LOCAL_DATA_DIR
  : REPO_LOCAL_DATA_DIR;

function isReadOnlyFsError(err) {
  return Boolean(
    err && (err.code === "EROFS" || err.code === "EACCES" || err.code === "EPERM")
  );
}

function serializeValue(val) {
  if (val === null || val === undefined) return val;
  if (val instanceof Date) return val.toISOString();
  if (Array.isArray(val)) return val.map(serializeValue);
  if (typeof val === "object") {
    if (typeof val.toHexString === "function") return val.toHexString();
    const out = {};
    for (const [k, v] of Object.entries(val)) {
      out[k] = serializeValue(v);
    }
    return out;
  }
  return val;
}

export function slugifyText(text) {
  return String(text || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function readLocalJson(name, fallback, validator) {
  const dirs =
    activeLocalDataDir === TMP_LOCAL_DATA_DIR
      ? [TMP_LOCAL_DATA_DIR, REPO_LOCAL_DATA_DIR]
      : [REPO_LOCAL_DATA_DIR];
  for (const dir of dirs) {
    try {
      const file = path.join(dir, `${name}.json`);
      const raw = await fs.readFile(file, "utf-8");
      const parsed = JSON.parse(raw);
      if (validator(parsed)) return parsed;
    } catch {
      // Try next directory or return fallback
    }
  }
  return fallback;
}

async function writeLocalJson(name, payload) {
  const targetDir = activeLocalDataDir;
  try {
    await fs.mkdir(targetDir, { recursive: true });
    await fs.writeFile(
      path.join(targetDir, `${name}.json`),
      JSON.stringify(payload, null, 2),
      "utf-8"
    );
  } catch (err) {
    if (isReadOnlyFsError(err) && targetDir !== TMP_LOCAL_DATA_DIR) {
      activeLocalDataDir = TMP_LOCAL_DATA_DIR;
      await fs.mkdir(TMP_LOCAL_DATA_DIR, { recursive: true });
      await fs.writeFile(
        path.join(TMP_LOCAL_DATA_DIR, `${name}.json`),
        JSON.stringify(payload, null, 2),
        "utf-8"
      );
      return;
    }
    throw err;
  }
}

async function readLocalObject(name, fallback = {}) {
  return readLocalJson(
    name,
    fallback,
    (parsed) => parsed && typeof parsed === "object" && !Array.isArray(parsed)
  );
}

async function writeLocalObject(name, obj) {
  await writeLocalJson(name, obj);
}

async function readLocalCollection(name) {
  return readLocalJson(name, [], (parsed) => Array.isArray(parsed));
}

async function writeLocalCollection(name, records) {
  await writeLocalJson(name, records);
}

function makeLocalId(prefix) {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

// --- CONTACTS ---
export async function saveContactRecord(payload) {
  if (isDbConfigured()) {
    await dbConnect();
    const doc = await Contact.create(payload);
    return { id: doc._id.toString(), storage: "mongodb", record: serializeValue(doc.toObject()) };
  }

  const records = await readLocalCollection("contacts");
  const record = {
    _id: makeLocalId("cnt"),
    ...payload,
    createdAt: new Date().toISOString(),
  };
  records.push(record);
  await writeLocalCollection("contacts", records);
  return { id: record._id, storage: "local", record };
}

export async function updateContactNotificationStatus(id, sent) {
  if (!id) return;
  if (isDbConfigured()) {
    await dbConnect();
    if (mongoose.Types.ObjectId.isValid(id)) {
      await Contact.updateOne({ _id: id }, { $set: { emailNotificationSent: Boolean(sent) } });
    }
    return;
  }
  const records = await readLocalCollection("contacts");
  const idx = records.findIndex((c) => c._id === id);
  if (idx !== -1) {
    records[idx].emailNotificationSent = Boolean(sent);
    await writeLocalCollection("contacts", records);
  }
}

export async function getAllContacts() {
  if (isDbConfigured()) {
    await dbConnect();
    const docs = await Contact.find({}).sort({ createdAt: -1 }).lean();
    return docs.map(serializeValue);
  }
  const records = await readLocalCollection("contacts");
  return records
    .slice()
    .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
    .map(serializeValue);
}

// --- ASSESSMENTS ---
export async function saveAssessmentRecord(payload) {
  if (isDbConfigured()) {
    await dbConnect();
    const doc = await Assessment.create(payload);
    return { id: doc._id.toString(), storage: "mongodb", record: serializeValue(doc.toObject()) };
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
    const doc = await Order.findOne({ stripeSessionId }).lean();
    return doc ? serializeValue(doc) : null;
  }
  const orders = await readLocalCollection("orders");
  const found = orders.find((o) => o.stripeSessionId === stripeSessionId) || null;
  return found ? serializeValue(found) : null;
}

export async function findOrderByDownloadToken(downloadToken) {
  if (isDbConfigured()) {
    await dbConnect();
    const doc = await Order.findOne({ downloadToken }).lean();
    return doc ? serializeValue(doc) : null;
  }
  const orders = await readLocalCollection("orders");
  const found = orders.find((o) => o.downloadToken === downloadToken) || null;
  return found ? serializeValue(found) : null;
}

export async function createOrGetOrderIdempotent(orderPayload) {
  if (isDbConfigured()) {
    await dbConnect();
    const existing = await Order.findOne({
      stripeSessionId: orderPayload.stripeSessionId,
    }).lean();
    if (existing) {
      return { order: serializeValue(existing), created: false };
    }
    const created = await Order.create(orderPayload);
    return { order: serializeValue(created.toObject()), created: true };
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
    return updated ? serializeValue(updated) : null;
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

function normalizeBookingRecord(b) {
  if (!b) return null;
  const serialized = serializeValue(b);
  const pricePence = Number(serialized.pricePence) || 0;
  const priceGbp =
    typeof serialized.priceGbp === "number"
      ? serialized.priceGbp
      : Number((pricePence / 100).toFixed(2));
  const paymentStatus =
    serialized.paymentStatus ||
    (pricePence > 0
      ? serialized.status === "confirmed"
        ? "paid"
        : serialized.status === "cancelled"
        ? "refunded"
        : "pending"
      : "free_confirmed");
  return {
    ...serialized,
    pricePence,
    priceGbp,
    paymentStatus,
  };
}

const PENDING_BOOKING_HOLD_MS = 15 * 60 * 1000;

function makeSlotConflictError() {
  const err = new Error(
    "This time slot has already been booked. Please select another available time."
  );
  err.code = "SLOT_ALREADY_BOOKED";
  err.statusCode = 409;
  return err;
}

function isBookingSlotActive(b, lockCutoff) {
  if (!b) return false;
  if (b.status === "confirmed") return true;
  if (b.status === "pending_payment") {
    const createdAt = b.createdAt ? new Date(b.createdAt) : null;
    return Boolean(createdAt && createdAt > lockCutoff);
  }
  return false;
}

// --- BOOKINGS ---
export async function getBookedSlotsMap({ fromDate } = {}) {
  const lockCutoff = new Date(Date.now() - PENDING_BOOKING_HOLD_MS);
  const map = {};

  const addSlot = (dateStr, timeStr) => {
    if (!dateStr || !timeStr) return;
    if (!map[dateStr]) map[dateStr] = [];
    if (!map[dateStr].includes(timeStr)) {
      map[dateStr].push(timeStr);
    }
  };

  if (isDbConfigured()) {
    await dbConnect();
    const dateFilter = fromDate ? { scheduledDate: { $gte: fromDate } } : {};
    const active = await Booking.find({
      ...dateFilter,
      $or: [
        { status: "confirmed" },
        { status: "pending_payment", createdAt: { $gt: lockCutoff } },
      ],
    })
      .select("scheduledDate scheduledTimeLondon")
      .lean();

    for (const row of active) {
      addSlot(row.scheduledDate, row.scheduledTimeLondon);
    }
    return map;
  }

  const bookings = await readLocalCollection("bookings");
  for (const row of bookings) {
    if (fromDate && row.scheduledDate < fromDate) continue;
    if (isBookingSlotActive(row, lockCutoff)) {
      addSlot(row.scheduledDate, row.scheduledTimeLondon);
    }
  }
  return map;
}

export async function saveBookingRecord(payload) {
  const pricePence = Number(payload?.pricePence) || 0;
  const enriched = {
    ...payload,
    pricePence,
    priceGbp:
      typeof payload?.priceGbp === "number"
        ? payload.priceGbp
        : Number((pricePence / 100).toFixed(2)),
    paymentStatus:
      payload?.paymentStatus ||
      (pricePence > 0
        ? payload?.status === "confirmed"
          ? "paid"
          : "pending"
        : "free_confirmed"),
  };

  const lockCutoff = new Date(Date.now() - PENDING_BOOKING_HOLD_MS);

  if (isDbConfigured()) {
    await dbConnect();
    const existingLock = await Booking.findOne({
      scheduledDate: enriched.scheduledDate,
      scheduledTimeLondon: enriched.scheduledTimeLondon,
      $or: [
        { status: "confirmed" },
        { status: "pending_payment", createdAt: { $gt: lockCutoff } },
      ],
    }).lean();

    if (existingLock) {
      throw makeSlotConflictError();
    }

    try {
      const doc = await Booking.create(enriched);
      return normalizeBookingRecord(doc.toObject());
    } catch (err) {
      if (err?.code === 11000 && /scheduledDate|scheduledTimeLondon/.test(err.message || "")) {
        throw makeSlotConflictError();
      }
      throw err;
    }
  }

  const bookings = await readLocalCollection("bookings");
  const conflict = bookings.some(
    (b) =>
      b.scheduledDate === enriched.scheduledDate &&
      b.scheduledTimeLondon === enriched.scheduledTimeLondon &&
      isBookingSlotActive(b, lockCutoff)
  );
  if (conflict) {
    throw makeSlotConflictError();
  }

  const record = {
    _id: makeLocalId("book"),
    ...enriched,
    createdAt: new Date().toISOString(),
  };
  bookings.push(record);
  await writeLocalCollection("bookings", bookings);
  return normalizeBookingRecord(record);
}

export async function updateBookingByStripeSession(stripeSessionId, patch) {
  if (isDbConfigured()) {
    await dbConnect();
    const updated = await Booking.findOneAndUpdate(
      { stripeSessionId },
      { $set: patch },
      { new: true }
    ).lean();
    return updated ? normalizeBookingRecord(updated) : null;
  }
  const bookings = await readLocalCollection("bookings");
  const idx = bookings.findIndex((b) => b.stripeSessionId === stripeSessionId);
  if (idx === -1) return null;
  bookings[idx] = { ...bookings[idx], ...patch };
  await writeLocalCollection("bookings", bookings);
  return normalizeBookingRecord(bookings[idx]);
}

export async function findBookingByRefOrSession({ bookingRef, stripeSessionId }) {
  if (isDbConfigured()) {
    await dbConnect();
    const query = stripeSessionId ? { stripeSessionId } : { bookingRef };
    const doc = await Booking.findOne(query).lean();
    return doc ? normalizeBookingRecord(doc) : null;
  }
  const bookings = await readLocalCollection("bookings");
  const found =
    bookings.find((b) =>
      stripeSessionId
        ? b.stripeSessionId === stripeSessionId
        : b.bookingRef === bookingRef
    ) || null;
  return found ? normalizeBookingRecord(found) : null;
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
        return { subscriber: serializeValue(existing.toObject()), alreadyConfirmed: true };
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
      return { subscriber: serializeValue(existing.toObject()), alreadyConfirmed: false };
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
    return { subscriber: serializeValue(doc.toObject()), alreadyConfirmed: false };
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
    return doc ? serializeValue(doc) : null;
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
    const doc = await Subscriber.findOneAndUpdate(
      { unsubscribeToken },
      { $set: { status: "unsubscribed", unsubscribedAt: now } },
      { new: true }
    ).lean();
    return doc ? serializeValue(doc) : null;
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

// --- DYNAMIC SHOP PRODUCTS ---
function normalizeProductInput(input, existing = null) {
  const title = String(input?.title ?? existing?.title ?? "").trim();
  const rawSlug = String(input?.slug ?? existing?.slug ?? title);
  const slug = slugifyText(rawSlug) || slugifyText(title) || `product-${Date.now()}`;
  const sku =
    String(input?.sku ?? existing?.sku ?? "").trim() ||
    `AXN-${slug.slice(0, 6).toUpperCase().replace(/[^A-Z0-9]/g, "X")}-${Math.floor(100 + Math.random() * 899)}`;

  const toStringList = (val, fallbackList) => {
    if (Array.isArray(val)) {
      return val.map((x) => String(x).trim()).filter(Boolean);
    }
    if (typeof val === "string") {
      return val
        .split(/\r?\n|,/)
        .map((x) => x.trim())
        .filter(Boolean);
    }
    return fallbackList;
  };

  const toLinesList = (val, fallbackList) => {
    if (Array.isArray(val)) {
      return val.map((x) => String(x).trim()).filter(Boolean);
    }
    if (typeof val === "string") {
      return val
        .split(/\r?\n/)
        .map((x) => x.trim())
        .filter(Boolean);
    }
    return fallbackList;
  };

  return {
    slug,
    sku,
    title,
    shortDescription: String(
      input?.shortDescription ?? existing?.shortDescription ?? ""
    ).trim(),
    format: String(input?.format ?? existing?.format ?? "Prompt Libraries").trim(),
    functionArea: String(input?.functionArea ?? existing?.functionArea ?? "HR").trim(),
    secondaryFunctions: toStringList(
      input?.secondaryFunctions,
      existing?.secondaryFunctions || []
    ),
    badge: String(
      input?.badge ?? existing?.badge ?? `${input?.format || existing?.format || "Digital Resource"} • Instant Download`
    ).trim(),
    individualPriceGbp: Math.max(
      0,
      Number(input?.individualPriceGbp ?? existing?.individualPriceGbp ?? 49) || 0
    ),
    teamPriceGbp: Math.max(
      0,
      Number(input?.teamPriceGbp ?? existing?.teamPriceGbp ?? 199) || 0
    ),
    rating: Math.min(
      5,
      Math.max(0, Number(input?.rating ?? existing?.rating ?? 4.9) || 4.9)
    ),
    reviewCount: Math.max(
      0,
      Math.round(Number(input?.reviewCount ?? existing?.reviewCount ?? 1) || 0)
    ),
    fileFormats: toStringList(
      input?.fileFormats,
      existing?.fileFormats || ["Instant PDF"]
    ),
    storageKey: (() => {
      const rawKey = String(
        input?.storageKey ?? existing?.storageKey ?? "hr-hrbp-ai-prompt-library.pdf"
      ).trim();
      if (/^https?:\/\//i.test(rawKey)) {
        return new URL(rawKey).toString();
      }
      if (/^[a-z][a-z0-9+.-]*:/i.test(rawKey)) {
        throw new Error("Delivery link must use https://, http://, or a local filename.");
      }
      return rawKey;
    })(),
    coverTheme:
      (input?.coverTheme ?? existing?.coverTheme) === "light-teal"
        ? "light-teal"
        : "dark-lime",
    sampleTitle: String(input?.sampleTitle ?? existing?.sampleTitle ?? "").trim(),
    sampleBody: String(input?.sampleBody ?? existing?.sampleBody ?? "").trim(),
    highlights: toLinesList(input?.highlights, existing?.highlights || []),
    active:
      typeof input?.active === "boolean"
        ? input.active
        : existing?.active !== false,
    sortOrder:
      typeof input?.sortOrder === "number"
        ? input.sortOrder
        : existing?.sortOrder ?? 0,
  };
}

function getStaticSeededProducts() {
  return SHOP_PRODUCTS.map((p, idx) =>
    serializeValue({
      _id: `seed_prod_${idx}`,
      ...p,
      active: true,
      sortOrder: idx,
    })
  );
}

async function ensureProductsSeeded() {
  if (isDbConfigured()) {
    await dbConnect();
    const meta = await CatalogMeta.findOne({ key: "products_v1" }).lean();
    if (meta) return;
    const count = await Product.estimatedDocumentCount();
    if (count === 0 && SHOP_PRODUCTS.length > 0) {
      await Product.insertMany(
        SHOP_PRODUCTS.map((p, idx) => ({
          ...p,
          active: true,
          sortOrder: idx,
        })),
        { ordered: false }
      ).catch(() => {});
    }
    await CatalogMeta.updateOne(
      { key: "products_v1" },
      { $setOnInsert: { key: "products_v1", seededAt: new Date() } },
      { upsert: true }
    );
    return;
  }

  const meta = await readLocalObject("catalog-meta", {});
  if (meta.productsSeeded) return;
  const existing = await readLocalCollection("products");
  if (existing.length === 0) {
    const now = new Date().toISOString();
    const seeded = SHOP_PRODUCTS.map((p, idx) => ({
      _id: makeLocalId("prod"),
      ...p,
      active: true,
      sortOrder: idx,
      createdAt: now,
      updatedAt: now,
    }));
    await writeLocalCollection("products", seeded);
  }
  await writeLocalObject("catalog-meta", { ...meta, productsSeeded: true });
}

export async function getAllProducts({ includeInactive = true } = {}) {
  if (isDbConfigured()) {
    try {
      await ensureProductsSeeded();
      await dbConnect();
      const filter = includeInactive ? {} : { active: { $ne: false } };
      const docs = await Product.find(filter)
        .sort({ sortOrder: 1, createdAt: 1 })
        .lean();
      return docs.map(serializeValue);
    } catch (err) {
      console.error("MongoDB getAllProducts failed, using catalog fallback:", err?.message);
      return getStaticSeededProducts();
    }
  }

  try {
    await ensureProductsSeeded();
    const items = await readLocalCollection("products");
    if (items.length > 0) {
      const filtered = includeInactive
        ? items
        : items.filter((p) => p.active !== false);
      return filtered
        .slice()
        .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
        .map(serializeValue);
    }
  } catch (err) {
    console.warn("Local products store unavailable, serving static catalog:", err?.message);
  }
  return getStaticSeededProducts();
}

export async function getPublicProducts() {
  return getAllProducts({ includeInactive: false });
}

export async function getProductBySlug(slug, { includeInactive = false } = {}) {
  if (!slug) return null;
  const normalized = String(slug).trim();

  if (isDbConfigured()) {
    try {
      await ensureProductsSeeded();
      await dbConnect();
      const query = includeInactive
        ? { slug: normalized }
        : { slug: normalized, active: { $ne: false } };
      const doc = await Product.findOne(query).lean();
      return doc ? serializeValue(doc) : null;
    } catch (err) {
      console.error("MongoDB getProductBySlug failed, using catalog fallback:", err?.message);
      return getStaticSeededProducts().find((p) => p.slug === normalized) || null;
    }
  }

  try {
    await ensureProductsSeeded();
    const items = await readLocalCollection("products");
    if (items.length > 0) {
      const found = items.find(
        (p) => p.slug === normalized && (includeInactive || p.active !== false)
      );
      return found ? serializeValue(found) : null;
    }
  } catch (err) {
    console.warn("Local product lookup unavailable, serving static catalog:", err?.message);
  }
  return getStaticSeededProducts().find((p) => p.slug === normalized) || null;
}

export async function createProduct(input) {
  await ensureProductsSeeded();
  const data = normalizeProductInput(input);
  if (!data.title) {
    throw new Error("Product title is required.");
  }

  if (isDbConfigured()) {
    await dbConnect();
    const count = await Product.estimatedDocumentCount();
    const dup = await Product.findOne({
      $or: [{ slug: data.slug }, { sku: data.sku }],
    }).lean();
    if (dup) {
      throw new Error("A product with that slug or SKU already exists.");
    }
    const created = await Product.create({ ...data, sortOrder: count });
    return serializeValue(created.toObject());
  }

  const items = await readLocalCollection("products");
  if (items.some((p) => p.slug === data.slug || p.sku === data.sku)) {
    throw new Error("A product with that slug or SKU already exists.");
  }
  const now = new Date().toISOString();
  const record = {
    _id: makeLocalId("prod"),
    ...data,
    sortOrder: items.length,
    createdAt: now,
    updatedAt: now,
  };
  items.push(record);
  await writeLocalCollection("products", items);
  return serializeValue(record);
}

export async function updateProduct(idOrSlug, patch) {
  await ensureProductsSeeded();
  const key = String(idOrSlug || "").trim();

  if (isDbConfigured()) {
    await dbConnect();
    const query = mongoose.Types.ObjectId.isValid(key)
      ? { $or: [{ _id: key }, { slug: key }] }
      : { slug: key };
    const existing = await Product.findOne(query);
    if (!existing) return null;

    const normalized = normalizeProductInput(patch, existing.toObject());
    const conflict = await Product.findOne({
      _id: { $ne: existing._id },
      $or: [{ slug: normalized.slug }, { sku: normalized.sku }],
    }).lean();
    if (conflict) {
      throw new Error("Another product already uses that slug or SKU.");
    }
    Object.assign(existing, normalized);
    await existing.save();
    return serializeValue(existing.toObject());
  }

  const items = await readLocalCollection("products");
  const idx = items.findIndex((p) => p._id === key || p.slug === key);
  if (idx === -1) return null;

  const existing = items[idx];
  const normalized = normalizeProductInput(patch, existing);
  if (
    items.some(
      (p, i) =>
        i !== idx && (p.slug === normalized.slug || p.sku === normalized.sku)
    )
  ) {
    throw new Error("Another product already uses that slug or SKU.");
  }

  items[idx] = {
    ...existing,
    ...normalized,
    updatedAt: new Date().toISOString(),
  };
  await writeLocalCollection("products", items);
  return serializeValue(items[idx]);
}

export async function deleteProduct(idOrSlug) {
  await ensureProductsSeeded();
  const key = String(idOrSlug || "").trim();

  if (isDbConfigured()) {
    await dbConnect();
    const query = mongoose.Types.ObjectId.isValid(key)
      ? { $or: [{ _id: key }, { slug: key }] }
      : { slug: key };
    const deleted = await Product.findOneAndDelete(query).lean();
    return deleted ? serializeValue(deleted) : null;
  }

  const items = await readLocalCollection("products");
  const idx = items.findIndex((p) => p._id === key || p.slug === key);
  if (idx === -1) return null;
  const [removed] = items.splice(idx, 1);
  await writeLocalCollection("products", items);
  return serializeValue(removed);
}

// --- DYNAMIC ACADEMY COURSES ---
function normalizeCourseInput(input, existing = null) {
  const title = String(input?.title ?? existing?.title ?? "").trim();
  const slug =
    slugifyText(input?.slug ?? existing?.slug ?? title) ||
    slugifyText(title) ||
    `course-${Date.now()}`;
  const id = String(input?.id ?? existing?.id ?? slug).trim() || slug;

  const toList = (val, fallback) => {
    if (Array.isArray(val)) return val.map((x) => String(x).trim()).filter(Boolean);
    if (typeof val === "string") {
      return val
        .split(/\r?\n|,/)
        .map((x) => x.trim())
        .filter(Boolean);
    }
    return fallback;
  };

  const toLines = (val, fallback) => {
    if (Array.isArray(val)) return val.map((x) => String(x).trim()).filter(Boolean);
    if (typeof val === "string") {
      return val
        .split(/\r?\n/)
        .map((x) => x.trim())
        .filter(Boolean);
    }
    return fallback;
  };

  const rawTracks = toList(input?.tracks, existing?.tracks || ["all"]);
  const tracks = rawTracks.includes("all") ? rawTracks : ["all", ...rawTracks];

  let thinkificPath = String(
    input?.thinkificPath ?? existing?.thinkificPath ?? `/courses/${slug}`
  ).trim();
  if (thinkificPath && /^https?:\/\//i.test(thinkificPath)) {
    // Validate external URL cleanly without altering it
    const parsed = new URL(thinkificPath);
    thinkificPath = parsed.toString();
  } else if (thinkificPath && /^[a-z][a-z0-9+.-]*:/i.test(thinkificPath)) {
    throw new Error("Course link must use https://, http://, or a relative /path.");
  } else if (thinkificPath && !thinkificPath.startsWith("/")) {
    thinkificPath = `/${thinkificPath}`;
  }

  return {
    id,
    slug,
    category: String(input?.category ?? existing?.category ?? "all").trim(),
    tracks,
    badge: String(
      input?.badge ?? existing?.badge ?? "Self-Paced • Certificate"
    ).trim(),
    badgeTone:
      (input?.badgeTone ?? existing?.badgeTone) === "accent" ? "accent" : "neutral",
    featured:
      typeof input?.featured === "boolean"
        ? input.featured
        : Boolean(existing?.featured),
    title,
    subtitle: String(input?.subtitle ?? existing?.subtitle ?? "").trim(),
    modulesCount: Math.max(
      1,
      Math.round(Number(input?.modulesCount ?? existing?.modulesCount ?? 4) || 1)
    ),
    duration: String(input?.duration ?? existing?.duration ?? "4 Hours").trim(),
    level: String(
      input?.level ?? existing?.level ?? "All Business Teams"
    ).trim(),
    priceGbp: Math.max(
      0,
      Number(input?.priceGbp ?? existing?.priceGbp ?? 199) || 0
    ),
    priceSuffix: String(input?.priceSuffix ?? existing?.priceSuffix ?? "").trim(),
    thinkificPath,
    outcomes: toLines(input?.outcomes, existing?.outcomes || []),
    active:
      typeof input?.active === "boolean"
        ? input.active
        : existing?.active !== false,
    sortOrder:
      typeof input?.sortOrder === "number"
        ? input.sortOrder
        : existing?.sortOrder ?? 0,
  };
}

function getStaticSeededCourses() {
  return ACADEMY_COURSES.map((c, idx) =>
    serializeValue({
      _id: `seed_crs_${idx}`,
      ...c,
      active: true,
      sortOrder: idx,
    })
  );
}

async function ensureCoursesSeeded() {
  if (isDbConfigured()) {
    await dbConnect();
    const meta = await CatalogMeta.findOne({ key: "courses_v1" }).lean();
    if (meta) return;
    const count = await Course.estimatedDocumentCount();
    if (count === 0 && ACADEMY_COURSES.length > 0) {
      await Course.insertMany(
        ACADEMY_COURSES.map((c, idx) => ({
          ...c,
          active: true,
          sortOrder: idx,
        })),
        { ordered: false }
      ).catch(() => {});
    }
    await CatalogMeta.updateOne(
      { key: "courses_v1" },
      { $setOnInsert: { key: "courses_v1", seededAt: new Date() } },
      { upsert: true }
    );
    return;
  }

  const meta = await readLocalObject("catalog-meta", {});
  if (meta.coursesSeeded) return;
  const existing = await readLocalCollection("courses");
  if (existing.length === 0) {
    const now = new Date().toISOString();
    const seeded = ACADEMY_COURSES.map((c, idx) => ({
      _id: makeLocalId("crs"),
      ...c,
      active: true,
      sortOrder: idx,
      createdAt: now,
      updatedAt: now,
    }));
    await writeLocalCollection("courses", seeded);
  }
  await writeLocalObject("catalog-meta", { ...meta, coursesSeeded: true });
}

export async function getAllCourses({ includeInactive = true } = {}) {
  if (isDbConfigured()) {
    try {
      await ensureCoursesSeeded();
      await dbConnect();
      const filter = includeInactive ? {} : { active: { $ne: false } };
      const docs = await Course.find(filter)
        .sort({ sortOrder: 1, createdAt: 1 })
        .lean();
      return docs.map(serializeValue);
    } catch (err) {
      console.error("MongoDB getAllCourses failed, using catalog fallback:", err?.message);
      return getStaticSeededCourses();
    }
  }

  try {
    await ensureCoursesSeeded();
    const items = await readLocalCollection("courses");
    if (items.length > 0) {
      const filtered = includeInactive
        ? items
        : items.filter((c) => c.active !== false);
      return filtered
        .slice()
        .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
        .map(serializeValue);
    }
  } catch (err) {
    console.warn("Local courses store unavailable, serving static catalog:", err?.message);
  }
  return getStaticSeededCourses();
}

export async function getPublicCourses() {
  return getAllCourses({ includeInactive: false });
}

export async function createCourse(input) {
  await ensureCoursesSeeded();
  const data = normalizeCourseInput(input);
  if (!data.title) {
    throw new Error("Course title is required.");
  }

  if (isDbConfigured()) {
    await dbConnect();
    const count = await Course.estimatedDocumentCount();
    const dup = await Course.findOne({ slug: data.slug }).lean();
    if (dup) {
      throw new Error("A course with that slug already exists.");
    }
    const created = await Course.create({ ...data, sortOrder: count });
    return serializeValue(created.toObject());
  }

  const items = await readLocalCollection("courses");
  if (items.some((c) => c.slug === data.slug || c.id === data.id)) {
    throw new Error("A course with that slug or ID already exists.");
  }
  const now = new Date().toISOString();
  const record = {
    _id: makeLocalId("crs"),
    ...data,
    sortOrder: items.length,
    createdAt: now,
    updatedAt: now,
  };
  items.push(record);
  await writeLocalCollection("courses", items);
  return serializeValue(record);
}

export async function updateCourse(idOrSlug, patch) {
  await ensureCoursesSeeded();
  const key = String(idOrSlug || "").trim();

  if (isDbConfigured()) {
    await dbConnect();
    const query = mongoose.Types.ObjectId.isValid(key)
      ? { $or: [{ _id: key }, { slug: key }, { id: key }] }
      : { $or: [{ slug: key }, { id: key }] };
    const existing = await Course.findOne(query);
    if (!existing) return null;

    const normalized = normalizeCourseInput(patch, existing.toObject());
    const conflict = await Course.findOne({
      _id: { $ne: existing._id },
      slug: normalized.slug,
    }).lean();
    if (conflict) {
      throw new Error("Another course already uses that slug.");
    }
    Object.assign(existing, normalized);
    await existing.save();
    return serializeValue(existing.toObject());
  }

  const items = await readLocalCollection("courses");
  const idx = items.findIndex(
    (c) => c._id === key || c.slug === key || c.id === key
  );
  if (idx === -1) return null;

  const existing = items[idx];
  const normalized = normalizeCourseInput(patch, existing);
  if (items.some((c, i) => i !== idx && c.slug === normalized.slug)) {
    throw new Error("Another course already uses that slug.");
  }

  items[idx] = {
    ...existing,
    ...normalized,
    updatedAt: new Date().toISOString(),
  };
  await writeLocalCollection("courses", items);
  return serializeValue(items[idx]);
}

export async function deleteCourse(idOrSlug) {
  await ensureCoursesSeeded();
  const key = String(idOrSlug || "").trim();

  if (isDbConfigured()) {
    await dbConnect();
    const query = mongoose.Types.ObjectId.isValid(key)
      ? { $or: [{ _id: key }, { slug: key }, { id: key }] }
      : { $or: [{ slug: key }, { id: key }] };
    const deleted = await Course.findOneAndDelete(query).lean();
    return deleted ? serializeValue(deleted) : null;
  }

  const items = await readLocalCollection("courses");
  const idx = items.findIndex(
    (c) => c._id === key || c.slug === key || c.id === key
  );
  if (idx === -1) return null;
  const [removed] = items.splice(idx, 1);
  await writeLocalCollection("courses", items);
  return serializeValue(removed);
}

// --- ADMIN ORDERS, BOOKINGS & ANALYTICS ---
export async function getAllOrders() {
  if (isDbConfigured()) {
    await dbConnect();
    const docs = await Order.find({}).sort({ createdAt: -1 }).lean();
    return docs.map(serializeValue);
  }
  const orders = await readLocalCollection("orders");
  return orders
    .slice()
    .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
    .map(serializeValue);
}

export async function updateOrderStatus(idOrOrderNumber, paymentStatus) {
  const validStatuses = new Set(["pending", "paid", "failed", "refunded"]);
  if (!validStatuses.has(paymentStatus)) {
    throw new Error("Invalid payment status.");
  }

  const key = String(idOrOrderNumber || "").trim();
  if (isDbConfigured()) {
    await dbConnect();
    const query = mongoose.Types.ObjectId.isValid(key)
      ? { $or: [{ _id: key }, { orderNumber: key }] }
      : { orderNumber: key };
    const updated = await Order.findOneAndUpdate(
      query,
      { $set: { paymentStatus } },
      { new: true }
    ).lean();
    return updated ? serializeValue(updated) : null;
  }

  const orders = await readLocalCollection("orders");
  const idx = orders.findIndex(
    (o) => o._id === key || o.orderNumber === key || o.stripeSessionId === key
  );
  if (idx === -1) return null;
  orders[idx] = {
    ...orders[idx],
    paymentStatus,
    updatedAt: new Date().toISOString(),
  };
  await writeLocalCollection("orders", orders);
  return serializeValue(orders[idx]);
}

export async function getAllBookings() {
  if (isDbConfigured()) {
    await dbConnect();
    const docs = await Booking.find({}).sort({ createdAt: -1 }).lean();
    return docs.map(normalizeBookingRecord);
  }
  const bookings = await readLocalCollection("bookings");
  return bookings
    .slice()
    .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
    .map(normalizeBookingRecord);
}

export async function listAvailableProductStorageFiles() {
  try {
    const dir = path.join(process.cwd(), "storage", "products");
    const entries = await fs.readdir(dir);
    return entries.filter((f) => /\.(pdf|docx|xlsx|zip|epub)$/i.test(f)).sort();
  } catch {
    return [];
  }
}

export async function getAdminDashboardStats() {
  const [orders, bookings, products, courses] = await Promise.all([
    getAllOrders(),
    getAllBookings(),
    getAllProducts({ includeInactive: true }),
    getAllCourses({ includeInactive: true }),
  ]);

  let assessmentsCount = 0;
  let subscribersCount = 0;
  let confirmedSubscribersCount = 0;
  let contactsCount = 0;

  if (isDbConfigured()) {
    await dbConnect();
    const [asmtCount, subCount, confSubCount, cntCount] = await Promise.all([
      Assessment.estimatedDocumentCount(),
      Subscriber.estimatedDocumentCount(),
      Subscriber.countDocuments({ status: "confirmed" }),
      Contact.estimatedDocumentCount(),
    ]);
    assessmentsCount = asmtCount;
    subscribersCount = subCount;
    confirmedSubscribersCount = confSubCount;
    contactsCount = cntCount;
  } else {
    const [assessments, subscribers, contacts] = await Promise.all([
      readLocalCollection("assessments"),
      readLocalCollection("subscribers"),
      readLocalCollection("contacts"),
    ]);
    assessmentsCount = assessments.length;
    subscribersCount = subscribers.length;
    confirmedSubscribersCount = subscribers.filter(
      (s) => s.status === "confirmed"
    ).length;
    contactsCount = contacts.length;
  }

  const paidOrders = orders.filter((o) => (o.paymentStatus || "paid") === "paid");
  const paidBookings = bookings.filter((b) => b.paymentStatus === "paid");

  const shopRevenuePence = paidOrders.reduce(
    (sum, o) => sum + (Number(o.totalPence) || 0),
    0
  );
  const bookingRevenuePence = paidBookings.reduce(
    (sum, b) =>
      sum + (Number(b.pricePence) || Math.round((Number(b.priceGbp) || 0) * 100)),
    0
  );
  const totalUnitsSold = paidOrders.reduce(
    (sum, o) =>
      sum +
      (o.items || []).reduce((itemSum, it) => itemSum + (Number(it.quantity) || 1), 0),
    0
  );

  const productSales = {};
  for (const order of paidOrders) {
    for (const item of order.items || []) {
      const key = item.slug;
      if (!productSales[key]) {
        productSales[key] = { unitsSold: 0, revenuePence: 0, orderCount: 0 };
      }
      const qty = Number(item.quantity) || 1;
      productSales[key].unitsSold += qty;
      productSales[key].revenuePence += (Number(item.unitPricePence) || 0) * qty;
      productSales[key].orderCount += 1;
    }
  }

  return {
    shopRevenuePence,
    bookingRevenuePence,
    totalRevenuePence: shopRevenuePence + bookingRevenuePence,
    totalRevenueGbp: Number(
      ((shopRevenuePence + bookingRevenuePence) / 100).toFixed(2)
    ),
    ordersCount: orders.length,
    paidOrdersCount: paidOrders.length,
    totalUnitsSold,
    productSales,
    productsCount: products.length,
    activeProductsCount: products.filter((p) => p.active !== false).length,
    coursesCount: courses.length,
    activeCoursesCount: courses.filter((c) => c.active !== false).length,
    bookingsCount: bookings.length,
    paidBookingsCount: paidBookings.length,
    assessmentsCount,
    subscribersCount,
    confirmedSubscribersCount,
    contactsCount,
  };
}
