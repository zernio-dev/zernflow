/**
 * Zernio API client.
 *
 * Thin wrapper around the official @zernio/node SDK.
 * All endpoints are auto-generated from the OpenAPI spec.
 */

import Zernio from "@zernio/node";
import pkg from "../package.json";

export type { Zernio };

export function createZernioClient(apiKey: string): Zernio {
  return new Zernio({ apiKey, defaultHeaders: { "User-Agent": `zernflow/${pkg.version}` } });
}

export function commentIdOf({
  accountId,
  postId,
  commentId,
}: {
  accountId: string;
  postId: string;
  commentId: string;
}): string {
  return [accountId, postId, commentId].map(encodeURIComponent).join(":");
}

export async function listAllAccounts(zernio: Zernio) {
  const accounts = [];
  for await (const account of zernio.v2.accounts.listAccountsAll()) accounts.push(account);
  return accounts;
}
