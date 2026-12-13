# 💼 Portfolio

Personal portfolio built with React, TypeScript, and Vite. The site is served through CloudFront from a private S3 bucket; AWS CloudFormation manages the infrastructure.

## 🛠️ Local development

Install dependencies and start the Vite development server:

```bash
npm ci
npm run dev
```

Run `npm run lint` then `npm test` and `npm run validate:seo` before opening a pull request. The test command runs the production build, including TypeScript checks, and tests the generated pages.

The production build prerenders English at `/` and Slovak at `/sk/` with localized metadata. Run `npm run preview` after building to test the static HTML and React hydration locally.

## 🗂️ Repository structure

| Path                             | What lives there                                    |
| -------------------------------- | --------------------------------------------------- |
| `src/`                           | React app, styles, and prerender entry point        |
| `scripts/`                       | Static page generation and production tests         |
| `src/components/`, `src/layout/` | Page sections and shared layout                     |
| `src/i18n/`                      | English and Slovak content                          |
| `src/assets/`, `public/`         | Images and static files                             |
| `cloud_infrastructure/`          | CloudFormation template shared by both environments |
| `.github/workflows/`             | Code checks and deployment workflows                |

## 🚀 Environments and deployment

| Branch | GitHub environment | Site                                                      |
| ------ | ------------------ | --------------------------------------------------------- |
| `dev`  | `dev`              | Public development site with `noindex, nofollow` |
| `main` | `prod`             | [🌐 Production site](https://ivobubenko.com/)  |

Both environments use the same app code and CloudFormation template. Configure separate AWS roles, stack names, domains, and certificates in their GitHub environments.

On a push to `dev` or `main`, `main.yaml` checks what changed. It calls `infrastructure.yaml` to deploy the CloudFormation stack when infrastructure changes, then calls `website.yaml` to build the site, sync it to the stack's S3 bucket, and invalidate CloudFront. Site changes alone deploy only the website; infrastructure changes also redeploy the website after the stack succeeds.

Each GitHub environment needs `INFRA_ROLE_ARN`, `S3CF_ROLE_ARN`, `CFN_ROLE`, `STACK_NAME`, and `DOMAIN_NAME` as variables, plus `ACM_ARN` as a secret. Deployments use AWS OIDC authentication in `eu-central-1`.

See the [deployment checklist](docs/seo.md#deployment-checklist) for environment checks and DNS ownership. The existing Google verification TXT record is managed separately from the portfolio stack.
