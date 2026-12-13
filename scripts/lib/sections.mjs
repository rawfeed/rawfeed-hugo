import {ok} from "./ui.mjs";
import {CONFIG, editState, editYaml} from "./project.mjs";
import YAML from "yaml";
import fs from "node:fs";

export function home(layout) {
  editState((params) => { params.home_blog = layout !== "home"; });
  ok("Home page updated.");
}

export function toggle(section, enabled) {
  const config = YAML.parse(fs.readFileSync(CONFIG, "utf8"));
  const paths = section === "blog" ? ["/blog", "/blog/**", "/tags", "/tags/**", "/categories", "/categories/**"] : ["/pixels", "/pixels/**"];
  const cascade = (config.cascade || []).filter((entry) =>
    !paths.includes(entry.target?.path) || !entry.params?.rawfeed_section_disabled);
  if (!enabled) {
    for (const path of paths) cascade.push({target:{path}, build:{list:"never",render:"never"}, params:{rawfeed_section_disabled:true}});
  }
  editYaml(CONFIG, [[["cascade"],cascade]]);
  editState((params) => { params[section + "_enabled"] = enabled; });
  ok(`${section} ${enabled ? "enabled" : "disabled"}.`);
}
