import fs from "node:fs";
import path from "node:path";
import {confirm, fail, ok} from "./ui.mjs";
import {CONFIG, SCREEN, SECTION_PAGES, editYaml, languages, matchesLanguage, normalizeCode} from "./project.mjs";

function secondary(value) {
  const code = normalizeCode(value);
  if (!code) fail("Supply a valid language code such as pt-br.");
  if (code === languages().primary) fail("The default language cannot be changed with this command.");
  return code;
}

function copy(source, target) {
  if (fs.existsSync(target)) return;
  fs.mkdirSync(path.dirname(target), {recursive:true});
  fs.copyFileSync(source, target);
}

export function addLanguage(value) {
  const code = secondary(value);
  const {codes} = languages();
  const pages = fs.readdirSync("content", {withFileTypes:true})
    .filter((entry) => entry.isFile() && entry.name.endsWith(".md") && matchesLanguage(entry.name, null))
    .map((entry) => path.join("content", entry.name));
  for (const source of new Set([...pages, ...SECTION_PAGES])) {
    if (!fs.existsSync(source)) continue;
    const target = source.replace(/\.md$/, `.${code}.md`);
    copy(source, target);
    const url = /^url:\s*(\/[^\n]+)/m.exec(fs.readFileSync(target, "utf8"));
    if (url && !url[1].startsWith(`/${code}/`)) editYaml(target, [[["url"], `/${code}${url[1]}`]], {front:true});
  }
  for (const name of fs.readdirSync(SCREEN).filter((file) => file.endsWith(".yaml")))
    copy(path.join(SCREEN, name), path.join("data/locales", code, name));
  if (!codes.includes(code))
    editYaml(CONFIG, [[["languages",code],{locale:Intl.getCanonicalLocales(code)[0],label:code,weight:codes.length + 1}]]);
  ok(`Language ${code} is ready. Translate its Markdown and YAML files.`);
}

export async function removeLanguage(value, {yes}) {
  const code = secondary(value);
  const files = fs.readdirSync("content",{recursive:true,withFileTypes:true})
    .filter((file) => file.isFile() && /\.(md|markdown|html)$/.test(file.name) && matchesLanguage(file.name, code))
    .map((file) => path.join(file.parentPath,file.name));
  const locale = path.join("data/locales",code);
  if (fs.existsSync(locale)) files.push(locale);
  console.log(files.join("\n"));
  if (!(await confirm(`Remove language ${code} and the listed files?`, yes))) return;
  const yaml = await import("yaml");
  const config = yaml.parse(fs.readFileSync(CONFIG,"utf8"));
  delete config.languages[code];
  editYaml(CONFIG, [[["languages"],config.languages]]);
  for (const file of files) fs.rmSync(file,{recursive:true,force:true});
  ok(`Removed ${code}.`);
}
