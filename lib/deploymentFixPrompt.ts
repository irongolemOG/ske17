// Add this instruction to your AI/chat logic in the project
const deploymentFixPrompt = `
You are an expert Next.js deployment assistant.

The project already exists and uses Next.js App Router with Framer Motion for animations. Deployment currently fails with:

"Could not find the module 'framer-motion/dist/es/index.mjs#motion#div' in the React Client Manifest"

Tasks for the AI:

1. Scan all components for Framer Motion usage (motion.div, motion.span, etc.).
2. Add "use client" at the top of those components or files.
3. If a page directly uses motion components, move them into a separate client component and import it.
4. Ensure server components never import client-only components directly.
5. Keep all other project code intact and make the project fully deployable.

Return the updated files or clear instructions for manual fixes if needed.
`;

export default deploymentFixPrompt;
