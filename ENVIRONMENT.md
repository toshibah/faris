# Environment Variables Documentation

This project uses environment variables to manage configuration and secrets. Below is a description of each variable used in the application.

## Required Variables

### `GEMINI_API_KEY`
- **Description**: The API key required to authenticate with the Google Gemini AI services.
- **Usage**: Used in the frontend to make calls to the Gemini API for features like intelligent logistics suggestions or automated customer support.
- **Security**: This is a sensitive secret. In the AI Studio environment, it is automatically injected from the "Secrets" panel. **Never** hardcode this value in the source code.
- **Example**: `AIzaSy...`

### `APP_URL`
- **Description**: The base URL where the application is hosted.
- **Usage**: Used for generating absolute links, handling OAuth callbacks, and identifying the application's origin for security purposes.
- **Security**: Publicly visible, but should be correctly configured to match the deployment environment.
- **Example**: `https://ais-dev-seyjg5nstomqq5ytyfhkrp-17455732010.europe-west2.run.app`

## Configuration in AI Studio

In the AI Studio environment, these variables are managed through the **Settings** menu:
1. Open the **Settings** menu (gear icon).
2. Navigate to the **Secrets** or **Environment Variables** section.
3. Add or update the values as needed.

## Local Development

For local development, create a `.env` file in the root directory and populate it with the values from `.env.example`:

```bash
cp .env.example .env
```

Then, fill in your actual API keys and configuration values in the `.env` file.
