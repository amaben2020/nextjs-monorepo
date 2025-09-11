// "exports": {
// "./_": "./src/_.tsx", This will export all files in the src directory.
// ".": "./src/index.ts" This can allow you to import from the root of your package. import { Code, Button, AuthProvider } from '@repo/ui';
// Always use barrel approach as a asenior developer I would prefer to have one file that exports everything instead of having multiple files with different names and paths. No need for deep imports (@repo/ui/auth/AuthProvider) unless you want to.

// },

Generating package
turbo gen react-package
