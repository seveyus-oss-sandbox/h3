import * as encoders from "./encoders.ts";
import { validateBinaryLike } from "./encoding.ts";

type BinaryEncoder = (data: Uint8Array) => string;

/** Encodes binary-like data with one of the encoders in `./encoders.ts`, chosen by name. */
export function encodeAs(format: string, data: ArrayBuffer | Uint8Array | string): string {
  const encoder = (encoders as Record<string, BinaryEncoder | undefined>)[format];
  if (!encoder) {
    throw new TypeError(`Unknown encoding: ${format}`);
  }
  return encoder(validateBinaryLike(data));
}

export interface TextCodec {
  encode: (input: string) => Uint8Array;
  decode: (input: Uint8Array) => string;
}

/** Loads a text codec from `./codecs/<name>.ts` on first use. */
export async function loadCodec(name: string): Promise<TextCodec> {
  const mod = (await import(`./codecs/${name}.ts`)) as { default: TextCodec };
  return mod.default;
}
