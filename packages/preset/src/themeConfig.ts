import { themes as prismThemes } from "prism-react-renderer";
import type { ThemeConfig } from "./options";

export interface BaseThemeConfigOptions {
  portalTitle?: string;
  showCommunity?: boolean;
  showBlog?: boolean;
  ecosystemUrl?: string;
  coreDocsUrl?: string;
  isEcosystemPortal?: boolean;
}

export function getBaseThemeConfig(
  projectConfig: Record<string, string>,
  options: BaseThemeConfigOptions = {},
): ThemeConfig {
  const {
    portalTitle = `${projectConfig.PROJECT_NAME} Docs`,
    showCommunity = true,
    showBlog = true,
    ecosystemUrl = "https://docs-ecosystem.tupynambalucas.dev",
    coreDocsUrl = "https://docs.tupynambalucas.dev",
    isEcosystemPortal = false,
  } = options;

  const navbarItems: NonNullable<ThemeConfig["navbar"]>["items"] = [
    {
      type: "docSidebar",
      sidebarId: "defaultSidebar",
      position: "left",
      label: "Documentation",
    },
  ];

  if (showCommunity) {
    navbarItems.push({
      to: "/community/support",
      label: "Community",
      position: "left",
      activeBaseRegex: "/community/",
    });
  }

  if (showBlog) {
    navbarItems.push({
      to: "/blog",
      label: "Blog",
      position: "left",
    });
  }

  navbarItems.push(
    isEcosystemPortal
      ? {
          href: coreDocsUrl,
          label: "Core Platform",
          position: "left",
        }
      : {
          href: ecosystemUrl,
          label: "Ecosystem",
          position: "left",
        },
    {
      type: "localeDropdown",
      position: "right",
    },
    {
      href: `https://github.com/${projectConfig.GITHUB_ORG}/${projectConfig.REPOSITORY_NAME}`,
      position: "right",
      className: "header-github-link",
      "aria-label": "GitHub repository",
    },
  );

  const footerLinks = isEcosystemPortal
    ? [
        {
          title: "Ecosystem Documentation",
          items: [
            {
              label: "Overview",
              to: "/docs/intro",
            },
            {
              label: "Domain Taxonomy",
              to: "/docs/explanation/domain-taxonomy",
            },
            {
              label: "Projects Catalog",
              to: "/docs/projects/overview",
            },
            {
              label: "Consuming Shared Packages",
              to: "/docs/guides/consuming-org-shared-packages",
            },
          ],
        },
        {
          title: "Organization Portals",
          items: [
            {
              label: "Core Platform Docs",
              href: coreDocsUrl,
            },
            {
              label: "Identity Portal",
              href: "https://identity-portal.tupynambalucas.dev",
            },
            {
              label: "GitHub Organization",
              href: `https://github.com/${projectConfig.GITHUB_ORG}`,
              className: "footer-social-link icon-github",
            },
          ],
        },
      ]
    : [
        {
          title: "Core Organization",
          items: [
            {
              label: "Introduction",
              to: "/docs/intro",
            },
            {
              label: "Org-Core Repositories",
              to: "/docs/org-core/overview",
            },
            {
              label: "Architecture Overview",
              to: "/docs/explanation/architecture-overview",
            },
            {
              label: "Zero Trust Private Docs",
              to: "/docs/guides/per-project-zero-trust-docs",
            },
          ],
        },
        {
          title: "Core Bounded Contexts",
          items: [
            {
              label: "Communications",
              to: "/docs/workspaces/communications/overview",
            },
            {
              label: "Shared Kernel",
              to: "/docs/workspaces/shared/overview",
            },
            {
              label: "Foundation & Identity",
              to: "/docs/workspaces/foundation/overview",
            },
            {
              label: "Ecosystem Portal",
              href: ecosystemUrl,
            },
          ],
        },
        {
          title: "Governance & Community",
          items: [
            {
              label: "Principles (DDD / SSOT)",
              to: "/docs/explanation/principles/ddd-fsd",
            },
            {
              label: "Roadmap",
              to: "/community/roadmap",
            },
            {
              label: "Support & Community",
              to: "/community/support",
            },
            {
              label: "GitHub Organization",
              href: `https://github.com/${projectConfig.GITHUB_ORG}`,
              className: "footer-social-link icon-github",
            },
          ],
        },
      ];

  return {
    image: "brand/logos/logo-mark-negative.svg",
    colorMode: {
      defaultMode: "light",
      disableSwitch: true,
      respectPrefersColorScheme: false,
    },
    navbar: {
      title: portalTitle,
      logo: {
        alt: `${projectConfig.PROJECT_NAME} Logo`,
        src: "brand/logos/logo-mark-positive.svg",
      },
      items: navbarItems,
    },
    footer: {
      links: footerLinks,
      copyright: `
        <div class="footer__banner-container">
          <img src="/brand/logos/logo-horizontal-positive.svg" alt="${projectConfig.PROJECT_DOMAIN}" class="footer__banner" />
        </div>
        <p>Copyright © ${new Date().getFullYear()} ${projectConfig.PROJECT_DOMAIN}. High-end, production-grade software engineering. Built with Docusaurus.</p>
      `,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
    mermaid: {
      theme: { light: "neutral", dark: "forest" },
    },
  };
}
