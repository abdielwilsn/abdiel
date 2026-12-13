---
id: 8a2d4c6e-1b3f-4a5d-9e7c-6f1b2d3e4a5b
title: Skiff: A Tiny Self-Hosted Deploy Panel Written in Go
date: Sun Dec 13 2026
duration: 7 min
categories: devops, laravel, go
---

Hi reader. Every Laravel developer eventually meets the same question: how do I get this app onto a server without SSHing in and running the same ten commands every time? Laravel Forge answers it beautifully, but it's a monthly subscription, and on top of that you pay for the server itself. I wanted something I could own, that would run on the smallest VPS I could buy. So I built **Skiff**.

Skiff is a self-hosted server panel in the spirit of Forge. You install it on a fresh Ubuntu server, connect GitHub, pick a repository, and Skiff clones it, installs its dependencies and serves it. It started with Laravel and now handles JavaScript, Python, Rust and Go apps too.

### Small on purpose

- **One static binary**, about 15 MB, with no runtime dependencies. It idles at around 16 MB of RAM.
- **SQLite** holds its state, so there's no database server to run for the panel itself.
- **The UI is server-rendered and embedded in the binary**: no Node, no build step.
- **Built for small servers**: PHP-FPM runs `ondemand` workers, jobs run one at a time, and provisioning adds swap on machines with less than 2 GB of RAM.

Installing it is one command:

```bash
curl -fsSL https://raw.githubusercontent.com/abdielwilsn/skiff/main/scripts/install.sh | sudo bash
```

The installer downloads the release for your CPU, checks its SHA-256 checksum, sets Skiff up as a systemd service and prints a one-time setup link. Running the same command again updates it and keeps your data.

### Deploys that can't break your live site

This is the part I care about most. Every deploy goes into its own release folder:

```
/home/skiff/<domain>/
  current -> releases/20261122141530   what Nginx serves
  releases/<id>/                        one checkout per deploy (last 5 kept)
  shared/.env  shared/storage/  shared/database/database.sqlite
```

A deploy:

1. Fetches the newest commit into a fresh `releases/<id>/` folder.
2. Links the shared `.env`, `storage/` and SQLite database into it.
3. Runs the site's deploy script: `composer install`, `npm ci && npm run build`, migrations, caching, whatever the site needs.
4. **Only if all of that succeeded**, switches `current` to the new release with an atomic rename and reloads Nginx and PHP-FPM.

If anything fails, the unfinished release is deleted and the live site never notices. Skiff keeps the last five releases, so rolling back is one click and happens instantly. For Node apps it goes a step further: after switching, it waits for the app to answer on its port, and if it doesn't start, the previous release is put back automatically.

### Push to deploy

Turn on push to deploy for a site and Skiff adds a webhook to the GitHub repository. Every push to that branch queues a deploy. Each site has its own secret, deliveries without a valid signature are rejected, and pushes that arrive while a deploy is already waiting are folded into it.

### Staging environments

A site can have staging, preview or dev environments: same repository and setup, different branch, different domain. Each one gets its own `.env`, its own releases and, if Skiff manages the database, its own database, so staging migrations never touch production data. When staging looks good, **Promote to production** deploys that exact commit through production's normal deploy, with a backup and health check first.

### Laravel queue workers and the scheduler

For Laravel sites, Skiff runs `queue:work` as systemd services, from zero to ten workers, and restarts them after every deploy, rollback and `.env` change so they always run the current code. The scheduler runs `schedule:run` every minute through a systemd timer. Both show their output on the site's Logs page.

### Security choices

- Sites run as an unprivileged `skiff` user, not root.
- Git runs as root with the GitHub token only in its environment, so no site, dependency or deploy script can read the token.
- The panel supports two-factor login, and one click turns on a firewall, fail2ban and automatic security updates.

### Why Go?

I wanted a single file I could `curl` onto a server, with nothing else to install. Go compiles to exactly that, cross-compiles for x86 and ARM, and its standard library already covers HTTP, TLS and templates.

### Try it

Skiff is free and open source. The [docs](https://skiff-website-blush.vercel.app/docs) walk through installation step by step, and the code is on [GitHub](https://github.com/abdielwilsn/skiff). If you deploy something with it, I'd love to hear how it went.
