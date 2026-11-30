# Crown and Morning Star: a DSS 0.6.0 multi-role Showcase

[简体中文](README.md) · [Showcase index](../README.en.md) · [DeepSeek Servant](../../../README.en.md) · [0.6.0 Release](https://github.com/Tests4gptplay/deepseek-servant/releases/tag/v0.6.0)

This Showcase follows the sustained production and delivery of a Godot 4.7 HD-2D JRPG. DSS separated one long-running goal into production and independent verification tracks, advanced several Worker lines in parallel, continued from existing results after environment changes, and delivered three player packages with the complete source project.

## Downloads

| Asset | Purpose | Size |
| --- | --- | ---: |
| [Windows player package](https://github.com/Tests4gptplay/deepseek-servant/releases/download/v0.6.0/Crown-and-Morning-Star-Windows-20261130.zip) | Extract and run on Windows | 120,828,205 bytes |
| [Linux player package](https://github.com/Tests4gptplay/deepseek-servant/releases/download/v0.6.0/Crown-and-Morning-Star-Linux-20261130.zip) | Extract and run on Linux | 111,177,259 bytes |
| [Web player package](https://github.com/Tests4gptplay/deepseek-servant/releases/download/v0.6.0/Crown-and-Morning-Star-Web-20261130.zip) | Extract and serve through local or hosted HTTP | 92,985,756 bytes |
| [Complete source](https://github.com/Tests4gptplay/deepseek-servant/releases/download/v0.6.0/Crown-and-Morning-Star-Source-20261130.zip) | Godot 4.7 project, scripts and runtime assets | See Release asset |
| [SHA-256 checksums](https://github.com/Tests4gptplay/deepseek-servant/releases/download/v0.6.0/SHA256SUMS.txt) | Verify downloaded files | — |

The DSS plugin is available from the same [0.6.0 Release](https://github.com/Tests4gptplay/deepseek-servant/releases/tag/v0.6.0); installation instructions are on the [project homepage](../../../README.en.md#installation--use).

## Gameplay screenshots

### Twilight Lamp Village

![Twilight Lamp Village gameplay](images/01-village.png)

### Windwharf

![Windwharf gameplay](images/02-windwharf.png)

### White Bell Capital

![White Bell Capital gameplay](images/03-capital.png)

## Run results

| Item | Result |
| --- | --- |
| Runtime versions | DSH 0.2.3-alpha.3 + DSS 0.6.0 |
| Elapsed time | 21h 03m 56.735s, including waiting, handoffs and environment recovery |
| Task structure | Game production track plus an independent record/verification track |
| Worker capacity | 8 seats configured per task |
| Peak in-flight work | 4 Worker lines: 3 production and 1 record/verification |
| Source output | 567 files, 129,334,255 bytes |
| Player delivery | Windows, Linux and Web |
| Closure | Production and record tasks completed, Recorder/Cleaner closure completed, and 191 archived references verified |

Eight seats were the available parallel capacity. The measured peak of four is the number of Worker lines that were actually in flight at the same time.

## How DSS advanced the task

1. **Kept one persistent goal:** The same original task retained the game, visual and delivery requirements.
2. **Separated production and verification:** Production covered scenes, scripts, assets and cross-platform builds; the record track independently maintained progress, parallelism data and delivery evidence.
3. **Ran work in parallel:** Several Worker lines handled production, checks and records while the Planner reviewed milestones.
4. **Continued from existing results:** After environment changes, the run reused the completed project state and records and continued from the original task.
5. **Closed one public delivery:** The source project, three player packages, screenshots, checksums and Showcase were assembled and archived together.

## Delivery verification

- The source count matches the final project fingerprint: 567 files and 129,334,255 bytes.
- Linux and Web builds completed runtime checks.
- The Windows build completed export, archive extraction and SHA-256 verification.
- All player packages, the complete source and checksums are in the 0.6.0 Release, so the public entry points stay within this repository.

[0.6.0 release notes](../../releases/0.6.0.en.md) · [Worker lifecycle acceptance](../../testing/0.6.0-worker-lifecycle-acceptance.md)
