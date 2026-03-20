# Gemini Wrapper API

Production-ready Node.js API wrapper for Google Gemini.

## Endpoint

`GET /ask?prompt=Hello`

Header required:

- `x-api-key: YOUR_GEMINI_API_KEY`

Returns plain text only.

## Online Compiler Compatibility Mode

Some online Java compilers block custom headers and/or key-like strings in source code.
Use this endpoint instead (no client API key required):

`GET /ask-online?prompt=Hello`

### Render setup for compatibility mode

Add environment variable in Render service:

- `GEMINI_API_KEY=YOUR_GEMINI_API_KEY`

After adding it, redeploy once.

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

## Java Usage (Local JDK Required)

Browser-based online compilers block network calls for security. Use local Java instead:

**Save as `Main.java` and run locally:**

```java
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;

class Main {
    public static void main(String[] args) throws Exception {
        String prompt = "what is capital of india ?";
        String encodedPrompt = URLEncoder.encode(prompt, StandardCharsets.UTF_8).replace("+", "%20");
        String url = "https://gemini-wrapper-rn5t.onrender.com/ask?prompt=" + encodedPrompt;

        String response = java.net.http.HttpClient.newHttpClient()
            .send(
                java.net.http.HttpRequest.newBuilder(java.net.URI.create(url))
                    .header("x-api-key", "YOUR_GEMINI_API_KEY")
                    .build(),
                java.net.http.HttpResponse.BodyHandlers.ofString()
            ).body();
        
        System.out.println(response);
    }
}
```

**Compile & Run:**

```bash
javac Main.java
java Main
```

## Java Usage (Online Compiler, same window)

Paste this code and put your prompt in the custom input box.

```java
import java.net.URLEncoder;
import java.util.Scanner;

class Main {
    public static void main(String[] args) throws Exception {
        Scanner sc = new Scanner(System.in);
        String prompt = sc.hasNextLine() ? sc.nextLine() : "hello";

        String encodedPrompt = URLEncoder.encode(prompt, "UTF-8").replace("+", "%20");
        String url = "https://gemini-wrapper-rn5t.onrender.com/ask-online?prompt=" + encodedPrompt;

        String response = java.net.http.HttpClient.newHttpClient()
            .send(
                java.net.http.HttpRequest.newBuilder(java.net.URI.create(url)).build(),
                java.net.http.HttpResponse.BodyHandlers.ofString()
            ).body();

        System.out.println(response);
    }
}
```

Custom input example:

```text
what is capital of india?
```

## Alternative Testing Methods

If you don't have Java installed, use one of these instead:

1. **Postman / Insomnia** – GUI HTTP client
2. **cURL:**

```bash
curl -G "https://gemini-wrapper-rn5t.onrender.com/ask" \
  --data-urlencode "prompt=what is capital of india ?" \
  -H "x-api-key: YOUR_GEMINI_API_KEY"
```

## Security Rules

- Never pass API keys in query parameters.
- Always pass API keys in the `x-api-key` header.
- Use HTTPS in production.
- Do not log API keys.
