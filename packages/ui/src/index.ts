// packages/ui/src/index.ts
// That means you’re reaching into the src folder of the package, which defeats the purpose of having a package boundary.
// It works, but it’s not clean..

// Always use barrel approach
export { default as AuthProvider } from './auth';

export { Button } from './button';
export { Code } from './code';
