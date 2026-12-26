import fs from "node:fs";
import { build } from "esbuild";
let assets = {
  notices: fs
    .readdirSync("licenses")
    .filter((x) => !x.includes("llama"))
    .map((x) => x + "\n" + fs.readFileSync("licenses/" + x, "utf8"))
    .join("\n\n"),
};
for (let file of fs.readdirSync("assets"))
  assets[file.split(".")[0]] =
    "data:" +
    (file.endsWith("mp3") ? "audio/mpeg" : "image/webp") +
    ";base64," +
    fs.readFileSync("assets/" + file).toString("base64");
let css = fs.readFileSync("style.css", "utf8");
for (let [name, w, s = "normal"] of [
  ["cinzel", 500],
  ["cinzel", 600],
  ["manrope", 500],
  ["manrope", 700],
  ["ibm-plex-mono", 400],
  ["cormorant-garamond", 500, "italic"],
]) {
  let data = fs
    .readFileSync(
      "node_modules/@fontsource/" +
        name +
        "/files/" +
        name +
        "-latin-" +
        w +
        "-" +
        s +
        ".woff2",
    )
    .toString("base64");
  css +=
    "@font-face{font-family:" +
    name +
    ";font-weight:" +
    w +
    ";font-style:" +
    s +
    ";src:url(data:font/woff2;base64," +
    data +
    ")}";
}
let js = (
  await build({
    entryPoints: ["app.tsx"],
    bundle: true,
    minify: true,
    write: false,
    jsx: "automatic",
    define: { "process.env.NODE_ENV": '"production"' },
  })
).outputFiles[0].text;
fs.mkdirSync("dist", { recursive: true });
fs.writeFileSync(
  "dist/index.html",
  '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#080e12"><meta name="apple-mobile-web-app-capable" content="yes"><title>Psychic · Greyhaven Detective Office</title><style>' +
    css +
    '</style></head><body><div id="root"></div><script>const art=' +
    JSON.stringify(assets) +
    ";" +
    js.replaceAll("</script", "<\\/script") +
    "</script></body></html>",
);
