# Whalebone North: A Four-Day DSS Long-Running Task Test

[简体中文](README.md) · [DSS home](../../../../README.en.md)

What happens to work already in progress when a cloud execution environment rolls back? We used the production and testing of a browser adventure game, *Whalebone North*, to see whether DeepSeek Servant (DSS) could resume the **same tasks** and deliver a working build.

The run took **94 hours, 35 minutes, and 31 seconds** from native task acceptance to archiving. In an earlier observation, the same host had run for **about 29 hours and 30 minutes without a restart**, and the original tasks were still producing results. After later cloud rollbacks, the production and verification tracks continued on their existing tasks. The run ended with a playable build, source code, four example saves, and all three original tasks closed and archived.

![Whitecliff Harbor in a desktop browser](images/01-whitecliff-harbor.png)

## Reading the measurements

The run used **DSS 0.5.2-test.2**. The production track built and tested the game; a separate track checked artifacts and recorded evidence.

| Measure | Result | Scope |
| --- | --- | --- |
| Total elapsed time | **94h 35m 31s** | Wall-clock time through archiving, including waiting and recovery |
| Same host without restart | **About 29h 30m** | Observed at 13:53 UTC on November 27, while the original tasks were still producing results |
| Estimated progress time after the update | **About 24h 40m** | Cumulative estimate at the same checkpoint, excluding known and estimated pauses |

The host figure is an observed span, not a limit. The three figures measure different things and should not be added together.

## Resuming the same work

A cloud rollback on November 27 interrupted the execution environment. Once external supervision restored it from verified backups, the production track ran the harbor route on desktop and narrow-screen browsers under two tide conditions. The verification track checked **103 recovered files**. The original owners read both sets of new results; the tasks did not have to be resubmitted.

On November 29, another external execution disconnection left the original work directory unavailable in the replacement environment. The original tasks resumed at about 05:42 UTC on the recovered host. Production and verification continued through normal closeout, with archiving completed at 14:16 UTC. Restoring the environment and resuming the work were distinct steps: the latter was confirmed by new artifacts and their acceptance on the original tasks.

## The game and the delivery

*Whalebone North* is a browser adventure set around a cold northern sea. Exploration, dialogue, combat, and evacuation create different kinds of work to build and verify. The checks included ensuring that a rejected overload did not count as transport, confirming that arrival did not replace a manual headcount, and comparing a second-phase combat interrupt under touch and keyboard input. The two combat runs produced identical health totals and exported save bytes.

![Whitecliff Harbor market on desktop](images/03-whitecliff-market.png)

![Narrow-screen combat with three lanes and an attack preview](images/02-shoal-combat-mobile.png)

The extracted build was started on a local static server and tested with real save imports and exports. The four sample saves cover winter-shore checks, arrival, the first ending, and the dock handover. The showcase documents the tested routes, operation, and continuity; full-game artistic quality and play depth are separate evaluation areas.
