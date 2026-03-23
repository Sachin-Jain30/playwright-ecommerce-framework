
// utils/env.ts
import * as dotenv from 'dotenv';

// Load .env once at test start
dotenv.config();

export const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY ?? '';
if (!ANTHROPIC_API_KEY) {
  console.warn(
    '[warn] ANTHROPIC_API_KEY is not set. Claude calls will fail. ' +
    'Create a .env file and add ANTHROPIC_API_KEY=...'
  );
}
