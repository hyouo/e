import { makeAtlas } from "../lib/atlas";
import { catalog } from "../lib/catalog";

export function GET() {
  return Response.json(makeAtlas(catalog));
}
