# Publishing Guide

## Prerequisites

1. Create an account on [npmjs.com](https://www.npmjs.com/)
2. Install Node.js and npm
3. Login to npm via CLI: `npm login`

## Before Publishing

1. **Update package.json**:
   - Change the package name if `mui-theme-collection` is taken
   - Add your author information
   - Update the repository URL

2. **Test the package locally**:
   ```bash
   # In the example directory
   cd example
   npm install
   npm start
   ```

3. **Verify package contents**:
   ```bash
   npm pack --dry-run
   ```

## Publishing Steps

1. **Ensure you're on the main branch with clean working directory**:
   ```bash
   git status
   ```

2. **Update version** (if needed):
   ```bash
   npm version patch  # for bug fixes
   npm version minor  # for new features
   npm version major  # for breaking changes
   ```

3. **Publish to npm**:
   ```bash
   npm publish
   ```

   Or if publishing a scoped package:
   ```bash
   npm publish --access public
   ```

## After Publishing

1. **Test the published package**:
   ```bash
   npm install your-package-name
   ```

2. **Tag the release on GitHub**:
   ```bash
   git tag v1.0.0
   git push origin v1.0.0
   ```

3. **Update the README** if the package name changed

## Updating the Package

1. Make your changes
2. Update CHANGELOG.md
3. Bump the version: `npm version <patch|minor|major>`
4. Publish: `npm publish`
5. Push changes: `git push && git push --tags`

## Unpublishing (if needed)

```bash
npm unpublish <package-name>@<version>
```

Note: You can only unpublish within 72 hours of publishing.
