import {createServer} from "node:http";
import {createReadStream, existsSync, statSync, realpathSync} from "node:fs";
import path from "node:path";
import {parseArgs} from "node:util";
import {loadConfig} from "./lib/project.mjs";

const {values} = parseArgs({options: {
  host: {type: "string", default: "127.0.0.1"},
  port: {type: "string", short: "p", default: "4321"},
  destination: {type: "string", short: "d"},
  baseURL: {type: "string", short: "b"},
  help: {type: "boolean", short: "h"},
}});
if (values.help) {
  console.log("preview [--host 127.0.0.1] [--port 4321] [--destination public] [--baseURL URL]");
  process.exit(0);
}
const config = loadConfig();
const root = realpathSync(values.destination || config.publishDir);
const base = values.baseURL
  ? new URL(values.baseURL, "https://rawfeed.invalid").pathname.replace(/\/$/, "")
  : config.siteConfig.base;
const media = {".html":"text/html", ".css":"text/css", ".js":"text/javascript", ".txt":"text/plain",
  ".json":"application/json", ".xml":"application/xml", ".svg":"image/svg+xml", ".png":"image/png",
  ".jpg":"image/jpeg", ".avif":"image/avif", ".webp":"image/webp", ".woff2":"font/woff2"};
createServer((request, response) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
    if (base && !pathname.startsWith(base + "/")) { response.writeHead(404).end(); return; }
    let file = path.resolve(root, "." + pathname.slice(base.length));
    if (!(file === root || file.startsWith(root + path.sep))) { response.writeHead(404).end(); return; }
    if (existsSync(file) && statSync(file).isDirectory()) {
      if (!pathname.endsWith("/")) { response.writeHead(301, {Location: pathname + "/"}).end(); return; }
      file = path.join(file, "index.html");
    }
    const found = existsSync(file);
    if (!found) file = path.join(root, "404.html");
    if (!existsSync(file) || !realpathSync(file).startsWith(root + path.sep)) { response.writeHead(404).end(); return; }
    response.writeHead(found ? 200 : 404, {"Content-Type":media[path.extname(file)] || "application/octet-stream"});
    if (request.method === "HEAD") response.end();
    else createReadStream(file).pipe(response);
  } catch {
    response.writeHead(400).end();
  }
}).listen(Number(values.port), values.host, () => console.log(`Preview at http://${values.host}:${values.port}${base}/`));
