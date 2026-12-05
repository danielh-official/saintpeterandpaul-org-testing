# Saints Peter and Paul Testing

## Test environment

As of Dec 5, 2026, the baseline is Chrome on macOS 27.2.1. Browser and rendering behavior can differ on Windows, Linux, iOS, and Android, so those platforms may reveal additional issues.

Firefox and Webkit (Safari) automated testing is set up but may not cover all scenarios. Results on these browsers should be considered supplementary to the primary Chrome baseline.

Majority of manual testing is being done on the baseline (Chrome on macOS 27.2.1).

## Documentation

The documentation for this testing setup includes the following key files:

- `REMEDIATION.md`: Lists known issues and their remediation status.
- `REPORTED.md`: Contains issues that have been reported to Orthodox Web Solutions.
- `ALTERNATIVES.md`: Discusses potential alternatives or additions to the current testing approach involving this repository.

### Local

- `LOCAL.md`: Lists unresolved issues from remediation and reported, separated by Fixed and Not Fixed. The local instance can be activated via the "preview:local" command (e.g., `pnpm preview local`).
    - Fixed: Issues that have been resolved in the local instance.
    - Not Fixed: Issues that remain unresolved in the local instance.
