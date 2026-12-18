import { defineCollection } from "astro:content";
import { docsLoader } from "@astrojs/starlight/loaders";
import { docsSchema } from "@astrojs/starlight/schema";
import { changelogsLoader } from "starlight-changelogs/loader";

export const collections = {
  changelogs: defineCollection({
    loader: changelogsLoader([
      {
        provider: "github",
        base: "changelog",
        owner: "myles",
        repo: "myles-garden-utils",
      },
    ]),
  }),
  docs: defineCollection({ loader: docsLoader(), schema: docsSchema() }),
};
