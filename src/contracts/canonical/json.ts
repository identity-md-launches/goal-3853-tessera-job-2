import { decodeContractJson } from "../index.js";

/** Throw if any object in this syntactically valid JSON text repeats a name. */
function rejectDuplicateNames(text: string): void {
  const open: Set<string>[] = [];
  for (let at = 0; at < text.length; at++) {
    const char = text[at];
    // Arrays push too, so that every closing bracket pops its own level.
    if (char === "{" || char === "[") open.push(new Set());
    else if (char === "}" || char === "]") open.pop();
    else if (char === '"') {
      const start = at++;
      while (text[at] !== '"') at += text[at] === "\\" ? 2 : 1;
      let next = at + 1;
      while (next < text.length && " \t\r\n".includes(text[next])) next++;
      if (text[next] !== ":") continue;
      // Compare decoded names: "a" and "\u0061" are the same property.
      const name = JSON.parse(text.slice(start, at + 1)) as string;
      const names = open[open.length - 1];
      if (names.has(name)) throw new SyntaxError(`duplicate property name ${JSON.stringify(name)}`);
      names.add(name);
    }
  }
}

/**
 * Decode JSON text for the record validators. In addition to Job 1's exact
 * byteLength check, a repeated property name throws SyntaxError at any depth;
 * JSON.parse alone would silently keep the last value.
 */
export function decodeRecordJson(text: string): unknown {
  if (typeof text !== "string") throw new TypeError("JSON text must be a string");
  const value = decodeContractJson(text);
  rejectDuplicateNames(text);
  return value;
}
