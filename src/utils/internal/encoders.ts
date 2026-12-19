const hexChars = "0123456789abcdef";

export function hex(data: Uint8Array): string {
  let result = "";
  for (let i = 0; i < data.length; i++) {
    result += hexChars[data[i]! >> 4]! + hexChars[data[i]! & 0x0f]!;
  }
  return result;
}

export function base64url(data: Uint8Array): string {
  return globalThis.Buffer.from(data).toString("base64url");
}
