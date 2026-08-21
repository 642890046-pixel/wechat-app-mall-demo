# WeChat App Mall Demo

A WeChat mini-program mall with a local Node.js/Express/MongoDB server.

## Structure

- `wechat-app-mall/`: WeChat mini-program frontend
- `wechat-app-mall-server/`: Express API server

## Run the server

1. Make sure MongoDB is running on `127.0.0.1:27017`.
2. Install server dependencies and start the API:

```powershell
cd wechat-app-mall-server
npm install
npm run dev
```

The API listens on `http://localhost:8082`.

## Run the mini-program

Open `wechat-app-mall/` in WeChat Developer Tools. The frontend is configured to use the local API at `http://localhost:8082/api/`.

For local development, disable legal-domain checking in WeChat Developer Tools.

## Authentication

The demo uses username/password registration and login:

- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
