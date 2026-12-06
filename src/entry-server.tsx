import { renderToString } from "react-dom/server";
import { App } from "./App";
import { ROUTES, type RouteId } from "./data/brand";

export { ROUTES };

export function render(url: RouteId) {
  return renderToString(<App initialPath={url} />);
}
