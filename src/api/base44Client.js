import { createClient } from '@base44/sdk';
// import { getAccessToken } from '@base44/sdk/utils/auth-utils';

// // Create a client with authentication required
// export const base44 = createClient({
//   appId: "68b2d81c78d968c9b5f85aa4", 
//   requiresAuth: false // Ensure authentication is required for all operations
// });

import { customClient } from "../lib/custom-sdk.js";

// Export the custom client as base44 for compatibility
export const base44 = customClient;