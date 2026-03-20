# Gemini Wrapper API

Production-ready Node.js API wrapper for Google Gemini.

## Endpoint

`GET /ask?prompt=Hello`

Header required:

- `x-api-key: YOUR_GEMINI_API_KEY`

Returns plain text only.

## Local Run

```bash
npm install
npm start
```

Server starts on `http://localhost:3000`.

## Render Deployment

### Option A: Blueprint (recommended)

1. Push this repository to GitHub (including `render.yaml`).
2. In Render, click **New +** → **Blueprint**.
3. Select your GitHub repository.
4. Render reads `render.yaml` and provisions the service automatically.

### Option B: Manual Web Service

1. Push this repository to GitHub.
2. Go to https://render.com and create a new **Web Service**.
3. Connect your GitHub repository.
4. Use:
   - Build Command: `npm install`
   - Start Command: `npm start`
5. Deploy.

Your endpoint will be:

`https://your-app.onrender.com/ask?prompt=Hello`

## Java Usage (Online Compiler Ready)

```java
System.out.println(
    java.net.http.HttpClient.newHttpClient()
        .send(
            java.net.http.HttpRequest.newBuilder(
                java.net.URI.create("https://your-app.onrender.com/ask?prompt=Hello"))
                .header("x-api-key", "YOUR_GEMINI_API_KEY")
                .build(),
            java.net.http.HttpResponse.BodyHandlers.ofString()
        ).body()
);
```

## Security Rules

- Never pass API keys in query parameters.
- Always pass API keys in the `x-api-key` header.
- Use HTTPS in production.
- Do not log API keys.
