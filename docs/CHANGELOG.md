# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.0.0] - 2025-11-12

### Added
- `id` attribute to all theme objects (lowercase kebab-case identifier)
- `category` attribute to all theme objects (currently 'standard')
- Enhanced `tags` arrays with more descriptive tags
- Support for multiple reference URLs via `referenceUrls` array

### Changed
- Renamed `referenceUrl` to `referenceUrls` (now an array)
- Updated theme data structure to include metadata wrapper
- **Breaking**: Theme objects now require accessing `.theme` property for MUI options

### Removed
- Direct export of MUI theme options; now wrapped in metadata object

## [1.0.0] - 2024-11-11

### Added
- Initial release
- Dracula theme preset
- Solarized Dark theme preset
- Solarized Light theme preset
- Nord theme preset
- Monokai theme preset
- GitHub Dark theme preset
- TypeScript definitions
- Comprehensive documentation
- Example application
