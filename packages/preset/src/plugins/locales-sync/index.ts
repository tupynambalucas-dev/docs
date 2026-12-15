import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import type { LoadContext, Plugin } from "@docusaurus/types";

const require = createRequire(import.meta.url);

export type CollectionMapping = {
  pluginType: "docs" | "blog";
  pluginId: string;
  collectionName: string;
  contentName: string;
};

export type LocalesSyncOptions = {
  mappings: CollectionMapping[];
  collectionsRoot?: string;
  messagesCollection?: string;
};

function syncFilesOptimized(src: string, dest: string): void {
  if (!fs.existsSync(src)) return;
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest, { recursive: true });
  }

  const entries = fs.readdirSync(src, { withFileTypes: true });

  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);

    if (entry.isDirectory()) {
      syncFilesOptimized(srcPath, destPath);
    } else {
      let shouldWrite = true;
      if (fs.existsSync(destPath)) {
        const srcContent = fs.readFileSync(srcPath);
        const destContent = fs.readFileSync(destPath);
        if (srcContent.equals(destContent)) {
          shouldWrite = false;
        }
      }

      if (shouldWrite) {
        fs.copyFileSync(srcPath, destPath);
      }
    }
  }
}

function resolvePluginI18nDest(
  destI18nRoot: string,
  locale: string,
  mapping: CollectionMapping,
): string {
  const idSuffix = mapping.pluginId === "default" ? "" : `-${mapping.pluginId}`;
  if (mapping.pluginType === "docs") {
    return path.join(
      destI18nRoot,
      locale,
      `docusaurus-plugin-content-docs${idSuffix}`,
      "current",
    );
  }
  return path.join(
    destI18nRoot,
    locale,
    `docusaurus-plugin-content-blog${idSuffix}`,
  );
}

export default function pluginLocalesSync(
  context: LoadContext,
  options: LocalesSyncOptions,
): Plugin {
  return {
    name: "docusaurus-plugin-locales-sync",
    loadContent() {
      const destI18nRoot = path.resolve(context.siteDir, "i18n");
      const messagesCollection =
        options.messagesCollection ?? "messages-portal";

      let collectionsRoot = options.collectionsRoot;
      if (collectionsRoot === undefined) {
        try {
          const collectionsPkg = require.resolve(
            "@tupynambalucas-dev/corporate-collections/package.json",
          );
          collectionsRoot = path.dirname(collectionsPkg);
        } catch {
          return;
        }
      }

      const localesRoot = path.join(collectionsRoot, "locales");
      if (!fs.existsSync(localesRoot)) {
        return;
      }

      // 1. Sync base UI messages collection (e.g. messages-portal or messages-ecosystem)
      const baseMessagesSrc = path.join(localesRoot, messagesCollection);
      if (fs.existsSync(baseMessagesSrc)) {
        const ptBrDest = path.join(destI18nRoot, "pt-BR");
        syncFilesOptimized(baseMessagesSrc, ptBrDest);
      }

      // 2. Sync Crowdin-translated locale directories into Docusaurus v3 i18n paths
      const entries = fs.readdirSync(localesRoot, { withFileTypes: true });
      for (const entry of entries) {
        if (!entry.isDirectory() || entry.name.startsWith("messages-")) {
          continue;
        }

        const locale = entry.name;
        const localeSrcRoot = path.join(localesRoot, locale);

        // 2a. Localized UI messages (e.g. locales/pt-BR/messages-portal/*.json)
        const localizedMessagesSrc = path.join(
          localeSrcRoot,
          messagesCollection,
        );
        if (fs.existsSync(localizedMessagesSrc)) {
          syncFilesOptimized(
            localizedMessagesSrc,
            path.join(destI18nRoot, locale),
          );
        }

        // 2b. Localized docs and blog collections mapped to exact Docusaurus v3 plugin dirs
        for (const mapping of options.mappings) {
          const mappedSrc = path.join(
            localeSrcRoot,
            mapping.collectionName,
            mapping.contentName,
          );
          if (fs.existsSync(mappedSrc)) {
            const mappedDest = resolvePluginI18nDest(
              destI18nRoot,
              locale,
              mapping,
            );
            syncFilesOptimized(mappedSrc, mappedDest);
          }
        }
      }
    },
  };
}
