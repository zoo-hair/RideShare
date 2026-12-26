export type Credential = { salt: Uint8Array; hash: Uint8Array };

async function derive(password: string, salt: Uint8Array): Promise<Uint8Array> {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt: new Uint8Array(salt), iterations: 210_000, hash: "SHA-256" }, key, 256,
  );
  return new Uint8Array(bits);
}

export async function createCredential(password: string): Promise<Credential> {
  if (!globalThis.crypto?.subtle) throw new Error("Demo login requires HTTPS or localhost.");
  const salt = crypto.getRandomValues(new Uint8Array(16));
  return { salt, hash: await derive(password, salt) };
}

export async function verifyCredential(password: string, credential: Credential): Promise<boolean> {
  const hash = await derive(password, credential.salt);
  let difference = hash.length ^ credential.hash.length;
  for (let i = 0; i < hash.length; i++) difference |= hash[i] ^ credential.hash[i];
  return difference === 0;
}
