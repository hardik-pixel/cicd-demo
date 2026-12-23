# From commit to Pages

Use Node.js 24 from the project root. No package installation is needed.

## Local preview

Open [site/index.html](site/index.html) directly in a browser. Edit the file and refresh to see changes. All styles are inline.

## Test and build

Run these commands in order from the folder containing this README.

    node --test
    node build.mjs

The tests check page markup and run an isolated build with stale output.
The build replaces the entire generated dist directory. Open [dist/index.html](dist/index.html) to preview the result.

## GitHub Pages setup

1. Use the contents of cicd-demo as the root of a GitHub repository with a main branch. Include .github/workflows/pages.yml at the repository root. GitHub will not discover the workflow if it stays nested under cicd-demo.
2. In the repository, enable Actions and select **Settings → Pages → Build and deployment → Source → GitHub Actions**.
3. Under **Settings → Environments**, create or select **github-pages** and restrict deployment branches to main.
4. A push to main runs the workflow. Check **Actions** for the deployment URL. No custom secrets are required.

Every push and pull request runs the tests and build with read-only access to repository contents. Successful builds upload the github-pages artifact, available on the workflow run page. Only pushes to main can start the deployment job, which receives Pages write and OIDC token permissions and publishes the same artifact.

To try the review flow, change the heading on a branch and open a pull request. Check that the artifact is available and deployment is skipped.
