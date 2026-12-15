import React from "react";
import Layout from "@theme/Layout";
import Link from "@docusaurus/Link";
import Translate from "@docusaurus/Translate";

export default function EcosystemHome(): React.ReactElement {
  return (
    <Layout
      title="Ecosystem Documentation"
      description="Public product documentation, domain taxonomy, and package guides for tupynambalucas.dev."
    >
      <main className="container margin-vert--xl">
        <div className="row">
          <div className="col col--8 col--offset-2">
            <p className="badge badge--primary margin-bottom--sm">
              <Translate id="ecosystem.hero.badge">
                tupynambalucas.dev Ecosystem
              </Translate>
            </p>
            <h1>
              <Translate id="ecosystem.hero.title">
                Public Ecosystem Documentation
              </Translate>
            </h1>
            <p className="margin-bottom--lg">
              <Translate id="ecosystem.hero.description">
                Product documentation, domain taxonomy, and package integration
                guides for public solutions across commercial, internal, and
                open-source domains.
              </Translate>
            </p>
            <div className="button-group">
              <Link className="button button--primary button--lg" to="/docs/intro">
                <Translate id="ecosystem.button.docs">
                  Browse Ecosystem Docs
                </Translate>
              </Link>
              <Link
                className="button button--secondary button--lg"
                href="https://docs.tupynambalucas.dev"
              >
                <Translate id="ecosystem.button.core">
                  Core Platform Docs
                </Translate>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
}
