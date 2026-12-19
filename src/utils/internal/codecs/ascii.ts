import type { TextCodec } from "../codec.ts";

function encodeAscii(input: string): Uint8Array {
  const bytes = new Uint8Array(input.length);
  for (let i = 0; i < input.length; i++) {
    const code = input.charCodeAt(i);
    if (code > 0x7f) {
      throw new TypeError(`Non-ASCII character at index ${i}`);
    }
    bytes[i] = code;
  }
  return bytes;
}

function decodeAscii(input: Uint8Array): string {
  let result = "";
  for (let i = 0; i < input.length; i++) {
    result += String.fromCharCode(input[i]! & 0x7f);
  }
  return result;
}

const ascii: TextCodec = { encode: encodeAscii, decode: decodeAscii };

export default ascii;
