import { createRequire } from "node:module";
import type {
  Preset,
  LoadContext,
  PluginConfig,
  PluginOptions,
} from "@docusaurus/types";
import type { MonorepoPresetOptions, ThemeConfig } from "./options";

import { createDocsInstances } from "./plugins/content-docs/instances";
import { createBlogInstance } from "./plugins/content-blog/instances";
import { createPagesInstance } from "./plugins/content-pages/instances";
import pluginStudioAssets from "./plugins/webpack-loaders/studio-assets";
import path from "node:path";
import pluginLocalesSync, {
  type LocalesSyncOptions,
  type CollectionMapping,
} from "./plugins/locales-sync/index";

const require = createRequire(import.meta.url);

function makePluginConfig(
  source: string,
  options?: PluginOptions,
): string | [string, PluginOptions] {
  if (options !== undefined) {
    return [require.resolve(source), options];
  }
  return require.resolve(source);
}

export default function monorepoPreset(
  context: LoadContext,
  opts: MonorepoPresetOptions = {},
): Preset {
  const { siteConfig } = context;
  const { themeConfig } = siteConfig;
  const { algolia } = themeConfig as Partial<ThemeConfig>;
  const isProd = process.env.NODE_ENV === "production";
  const {
    debug,
    collectionsRoot: customCollectionsRoot,
    messagesCollection = "messages-portal",
    docs,
    blog,
    sitemap,
    svgr,
    theme = {
      customCss: [
        require.resolve("@tupynambalucas-dev/corporate-theme/src/css/custom.css"),
      ],
    },
    liveCodeblock,
    gtag,
    googleTagManager,
    ...rest
  } = opts;

  const themes: PluginConfig[] = [];

  // BASE THEME
  themes.push(makePluginConfig("@docusaurus/theme-classic", theme));

  // ADD-ON THEMES
  themes.push(
    makePluginConfig("@docusaurus/theme-live-codeblock", liveCodeblock ?? {}),
  );
  themes.push(require.resolve("@docusaurus/theme-mermaid"));

  // ALGOLIA SEARCH
  if (algolia !== undefined) {
    themes.push(require.resolve("@docusaurus/theme-search-algolia"));
  }

  // LOCAL OVERRIDE LAYER
  themes.push(
    makePluginConfig(
      require.resolve("@tupynambalucas-dev/corporate-theme"),
      {},
    ),
  );

  if ("gtag" in themeConfig) {
    throw new Error(
      'The "gtag" field in themeConfig should now be specified as option for plugin-google-gtag.',
    );
  }

  const plugins: PluginConfig[] = [];

  // Enable CSS cascade layers if opt-in flag is enabled in siteConfig
  if (siteConfig.future?.v4?.useCssCascadeLayers === true) {
    plugins.push(makePluginConfig("@docusaurus/plugin-css-cascade-layers"));
  }

  const resolveCollectionsRoot = (): string | undefined => {
    if (customCollectionsRoot !== undefined) {
      return path.resolve(context.siteDir, customCollectionsRoot);
    }
    try {
      const collectionsPkg = require.resolve(
        "@tupynambalucas-dev/corporate-collections/package.json",
      );
      return path.dirname(collectionsPkg);
    } catch {
      return undefined;
    }
  };

  const collectionsRoot = resolveCollectionsRoot();
  const mappings: CollectionMapping[] = [];

  const processCollection = (
    opt: Record<string, unknown>,
    pluginType: "docs" | "blog",
  ) => {
    if (typeof opt.collection === "string") {
      if (collectionsRoot === undefined) {
        throw new Error(
          `Cannot resolve collection "${opt.collection}": provide "collectionsRoot" in preset options or install @tupynambalucas-dev/corporate-collections.`,
        );
      }

      let resolvedPath: string;
      let collectionName: string;
      let contentName: string;

      if (opt.collection.includes("/")) {
        resolvedPath = path.join(collectionsRoot, opt.collection);
        const parts = opt.collection.split("/");
        collectionName = parts[0] ?? "";
        contentName = parts.slice(1).join("/");
      } else {
        const subDir = pluginType === "docs" ? "docs" : "blogs";
        resolvedPath = path.join(collectionsRoot, subDir, opt.collection);
        collectionName = subDir;
        contentName = opt.collection;
      }

      opt.path = resolvedPath;
      mappings.push({
        pluginType,
        pluginId: (opt.id as string | undefined) ?? "default",
        collectionName,
        contentName,
      });
      delete opt.collection;
    }
  };

  if (Array.isArray(docs)) {
    docs.forEach((d) =>
      processCollection(d as Record<string, unknown>, "docs"),
    );
  } else if (docs !== false && docs !== undefined) {
    processCollection(docs as Record<string, unknown>, "docs");
  }

  if (Array.isArray(blog)) {
    blog.forEach((b) =>
      processCollection(b as Record<string, unknown>, "blog"),
    );
  } else if (blog !== false && blog !== undefined) {
    processCollection(blog as Record<string, unknown>, "blog");
  }

  // Inject Domain Wrapper Instances after collection path resolution
  plugins.push(...createDocsInstances(opts));
  plugins.push(...createBlogInstance(opts));
  plugins.push(...createPagesInstance(opts));

  if (debug === true || (debug === undefined && isProd === false)) {
    plugins.push(require.resolve("@docusaurus/plugin-debug"));
  }
  if (gtag !== undefined) {
    plugins.push(makePluginConfig("@docusaurus/plugin-google-gtag", gtag));
  }
  if (googleTagManager !== undefined) {
    plugins.push(
      makePluginConfig(
        "@docusaurus/plugin-google-tag-manager",
        googleTagManager,
      ),
    );
  }
  if (sitemap !== false && (isProd === true || debug === true)) {
    plugins.push(makePluginConfig("@docusaurus/plugin-sitemap", sitemap));
  }
  if (svgr !== false) {
    plugins.push(makePluginConfig("@docusaurus/plugin-svgr", svgr));
  }

  // Push local assets handler directly
  // eslint-disable-next-line @typescript-eslint/no-unsafe-argument, @typescript-eslint/no-explicit-any
  plugins.push(pluginStudioAssets as any);

  if (mappings.length > 0 && collectionsRoot !== undefined) {
    const localesSyncOpts: LocalesSyncOptions = {
      mappings,
      collectionsRoot,
      messagesCollection,
    };
    plugins.push([pluginLocalesSync, localesSyncOpts] as PluginConfig);
  }

  if (Object.keys(rest).length > 0) {
    throw new Error(
      `Unrecognized keys ${Object.keys(rest).join(", ")} found in preset configuration.`,
    );
  }

  return { themes, plugins };
}

export type { MonorepoPresetOptions, ThemeConfig };

export {
  createProjectVariablesParseFrontMatter,
  replaceProjectVariables,
} from "./plugins/ast-transformers/remark-project-variables";
