# Futurebits LP on Hostinger VPS

Production target: Hostinger KVM 4 `srv1671795` (`72.61.226.237`), not Shared/Premium (no Node.js) and not Cloud (would require a new paid plan).

## Runtime

- Path: `/var/www/futurebits-lp`
- Process: PM2 `futurebits-lp` → `npm start -- -H 127.0.0.1 -p 3020`
- Nginx: `/etc/nginx/sites-available/futurebits.tech.conf` (apex + www → `:3020`; long-cache `/_next/static/` and `/images/`)
- Source of truth for deploys: `origin/main`
- After nginx conf changes: copy `deploy/hostinger/futurebits.tech.nginx.conf` to `/etc/nginx/sites-available/futurebits.tech.conf`, `nginx -t`, then `systemctl reload nginx`. That file must keep the `:443` SSL server block (certs under `/etc/letsencrypt/live/futurebits.tech/`).

## CI deploy (GitHub Actions)

Workflow: `.github/workflows/deploy.yml`

- **Trigger:** every `push` to `main` (PR merges and direct pushes) plus manual `workflow_dispatch`
- **Flow:** checkout → rsync to `/var/www/futurebits-lp` (keeps `.env*`, `node_modules`, `.next`) → `scripts/deploy-hostinger.sh` (`npm ci`, production build, `pm2 restart futurebits-lp`) → HTTPS smoke on `https://futurebits.tech/`
- **Does not** wipe env files or reconfigure nginx

### Required Actions secrets

| Secret | Example | Purpose |
|--------|---------|---------|
| `VPS_HOST` | `72.61.226.237` | SSH host |
| `VPS_USER` | `root` | SSH user |
| `VPS_SSH_KEY` | ed25519 private key | Key whose public half is in the VPS `authorized_keys` |

If any secret is missing, the workflow fails in the first step and does not SSH.

Set secrets (from a machine that has the private key file):

```bash
gh secret set VPS_HOST -b '72.61.226.237'
gh secret set VPS_USER -b 'root'
gh secret set VPS_SSH_KEY < /path/to/gha_deploy_private_key
```

On the VPS, append the matching public key to `/root/.ssh/authorized_keys`. Never commit private keys.

## Manual deploy

From a clean tree of `main`:

```bash
git archive --format=tar origin/main | tar -x -C /tmp/futurebits-lp-stage
rsync -az --delete --exclude node_modules --exclude .next --exclude .git \
  --exclude .env --exclude .env.* \
  /tmp/futurebits-lp-stage/ tgimc-hostinger:/var/www/futurebits-lp/
ssh tgimc-hostinger 'export APP_DIR=/var/www/futurebits-lp; bash /var/www/futurebits-lp/scripts/deploy-hostinger.sh'
```

Verify before DNS (HTTP until cert exists):

```bash
curl -sS --resolve futurebits.tech:80:72.61.226.237 -o /dev/null -w "%{http_code}\n" http://futurebits.tech/
curl -sS --resolve futurebits.tech:80:72.61.226.237 -o /dev/null -w "%{http_code} %{content_type}\n" "http://futurebits.tech/og?title=Test"
```

## DNS (Namecheap)

NS stay at `dns1/dns2.registrar-servers.com`. Keep MX (`smtp.google.com`) and existing verification TXT.

Change only web records:

| Host | Type | Value |
|------|------|-------|
| `@` | A | `72.61.226.237` |
| `www` | A | `72.61.226.237` (or CNAME → `futurebits.tech`) |

Remove Vercel A/ALIAS/CNAME pointing apex/`www` at `*.vercel-dns-*.com` / `216.198.79.*`.

After public DNS hits the VPS:

```bash
ssh tgimc-hostinger 'certbot --nginx -d futurebits.tech -d www.futurebits.tech --redirect --non-interactive --agree-tos -m admin@futurebits.tech || true'
```

## Env

No required runtime secrets for the marketing site today (no `process.env` usage in app code for core pages). Dynamic `/og` runs in-process via Next.

## Vercel

Disconnect the project domain after Hostinger HTTPS verifies. Do not delete the Vercel project until TTL has flushed.
