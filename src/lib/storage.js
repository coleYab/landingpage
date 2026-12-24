import path from "path";
import fs from "fs/promises";
import { S3Client, GetObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

const PRIVATE_STORAGE_ROOT = path.join(process.cwd(), "storage", "products");

export function isObjectStorageConfigured() {
  return Boolean(
    process.env.S3_BUCKET &&
      process.env.S3_ACCESS_KEY_ID &&
      process.env.S3_SECRET_ACCESS_KEY
  );
}

function getS3Client() {
  const config = {
    region: process.env.S3_REGION || "auto",
    credentials: {
      accessKeyId: process.env.S3_ACCESS_KEY_ID,
      secretAccessKey: process.env.S3_SECRET_ACCESS_KEY,
    },
  };
  if (process.env.S3_ENDPOINT) {
    config.endpoint = process.env.S3_ENDPOINT;
    config.forcePathStyle = true;
  }
  return new S3Client(config);
}

/**
 * Generates a short-lived signed URL for Cloudflare R2 or AWS S3 when configured.
 * Returns null if object storage is not configured so the route can stream from
 * private local storage under `storage/products/` (never `public/`).
 */
export async function createSignedProductUrl(storageKey, downloadFilename, expiresInSeconds = 120) {
  if (!isObjectStorageConfigured()) {
    return null;
  }

  const client = getS3Client();
  const safeKey = storageKey.replace(/^\/+/, "");
  const command = new GetObjectCommand({
    Bucket: process.env.S3_BUCKET,
    Key: safeKey,
    ResponseContentDisposition: `attachment; filename="${downloadFilename}"`,
  });

  return getSignedUrl(client, command, { expiresIn: expiresInSeconds });
}

/**
 * Resolves and reads a private digital product file from `storage/products/`.
 * Guards strictly against path traversal.
 */
export async function readLocalPrivateProduct(storageKey) {
  const safeRelPath = path.normalize(storageKey).replace(/^(\.\.(\/|\\|$))+/, "");
  const resolvedPath = path.resolve(PRIVATE_STORAGE_ROOT, safeRelPath);

  if (!resolvedPath.startsWith(path.resolve(PRIVATE_STORAGE_ROOT))) {
    throw new Error("Invalid storage key path");
  }

  const buffer = await fs.readFile(resolvedPath);
  return {
    buffer,
    filename: path.basename(resolvedPath),
  };
}
