# Store Referral App

A web app for store referrals. Customers get coupons at a store or through a friend's referral code, use them at the store, and the referrer earns a reward coupon.

- `client/`: React + Vite + Tailwind (JavaScript), deployed to GitHub Pages.
- `server/`: FastAPI + SQLite (Python, managed with [uv](https://docs.astral.sh/uv/)), run locally and exposed with ngrok.

## How it works

```mermaid
flowchart TD
    Visit["Customer visits a store"] --> Welcome["Gets a welcome coupon"]
    Welcome -->|"uses it at the store"| Partner["Unlocks a referral code"]
    Partner -->|"shares it"| Friend["Friend claims a referral coupon"]
    Friend -->|"uses it at the store"| Redeemed["Coupon redeemed"]
    Redeemed --> Reward["Referrer gets a reward coupon"]
    Redeemed -->|"friend can now refer others"| Partner
```

## Architecture

```mermaid
flowchart LR
    Menu["LINE menu link"] --> Phone["Phone browser"]
    Phone -->|"1. loads the app"| Pages["GitHub Pages<br/>frontend from client/"]
    Phone -->|"2. API requests"| Ngrok["ngrok<br/>public HTTPS URL"]
    Ngrok -->|forwards| API["FastAPI server<br/>server/, on the MacBook"]
    API --> DB[("SQLite<br/>data.db")]
    Push["git push to main<br/>with changes in client/"] -->|"GitHub Actions builds"| Pages
```

The frontend is static files on GitHub Pages and stays online. The server and database run on the MacBook, and ngrok gives them a public HTTPS address while they are running. Pushing changes in `client/` to `main` rebuilds the live frontend; server changes take effect when the server restarts.

## Run locally

```bash
cd server
uv sync
uv run python -m app.cli create-store TEST "Test Store" --charity "Test Charity" --password test123
uv run uvicorn app.main:app --port 8000
```

```bash
cd client
npm install
npm run dev        # http://localhost:5173
```

The client calls `http://localhost:8000` unless `VITE_API_URL` is set (see `client/.env.example`).

## Deploy

1. Expose the server with ngrok, allowing the Pages origin:

   ```bash
   CLIENT_ORIGINS=https://<github-user>.github.io uv run uvicorn app.main:app --port 8000
   ngrok http 8000 --url https://<your-domain>.ngrok-free.dev
   ```

   `./run.sh` does both in one terminal.

2. In the GitHub repo, set *Settings → Pages → Source* to **GitHub Actions** and add the Actions variable `API_URL` with the ngrok URL. Pushes to `main` that touch `client/` deploy it.

3. Link pages from elsewhere (e.g. a LINE official account menu) with hash routes: `#/claim`, `#/wallet`, `#/referral`, `#/charity`, `#/about`, `#/join`, `#/store`.

## Stores

```bash
cd server
uv run python -m app.cli create-store CODE "Store Name" --charity "Charity Name"   # prints a one-time setup code
uv run python -m app.cli list-stores
uv run python -m app.cli reset-store CODE                                          # new setup code, signs the store out
```

The store owner enters the setup code on the store page (`#/store`) and chooses a password. `--password` skips this step and is for test stores only.

The server does not migrate existing tables; after a schema change, delete `server/data.db` and recreate the stores.

## Checks

```bash
cd server && uv run pytest && uv run ruff check .
cd client && npm run lint && npm run build
```

Manual test steps are in [docs/manual-tests.md](docs/manual-tests.md).
