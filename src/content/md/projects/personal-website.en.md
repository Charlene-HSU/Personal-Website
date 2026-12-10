## What it does

- Separate pages for About, Skills, Experience, Projects, Blog, Friends and Contact, in English and Traditional Chinese.
- All copy lives in YAML and Markdown, checked by Vitest before every build.
- Every page is prerendered to static HTML, so it reads fine before JavaScript loads.

## How it ships

A push to `main` runs the checks, builds an nginx image and updates a GitOps repository. Argo CD rolls it out to my k3s cluster, and Cloudflare Tunnel puts it online.
