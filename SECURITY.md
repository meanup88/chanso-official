# Security

Please report a suspected site vulnerability privately to [CHANSO](mailto:meanup88@gmail.com). Include the affected page and a brief description. Keep personal information, access tokens and credentials out of the report.

This is a static website. The enquiry form prepares an email draft on the visitor’s device. GitHub Pages hosts the site and the visitor’s chosen email application handles delivery.

## Transport and browser protections

GitHub Pages provisions and manages TLS. The repository's Pages settings control HTTPS redirects for the custom domain.

Production pages deliver a Content Security Policy through an early HTML meta element. The policy limits scripts, styles, images, fonts, and connections to the site's origin. A build-generated hash permits the inline theme initializer. The policy blocks plugin content, overrides of the document base URL, and native form submissions. Visitors can still prepare and open an email draft.

GitHub Pages manages HTTP response headers. This repository cannot set custom HSTS, X-Frame-Options, Permissions-Policy, or CSP response headers. CSP delivered through HTML cannot enforce `frame-ancestors` or provide Report-Only reporting.

Run `npm audit` for the full dependency tree and `npm audit --omit=dev` for production dependencies. The production build checks that each page contains the CSP and that the theme initializer matches its hash.
