# Maintainer handoff for Hashrate Pilot on StartOS

**Status on 2026-11-28.** Hashrate Pilot 2.0.0 is ready for x86_64 sideload testing over Hashrate Autopilot `1.18.4:3`. The next step is an operator-run upgrade and a read-only Braiins ID check on StartOS. Registry submission is on hold.

## Project direction

Remco Douma ended Hashrate Autopilot at v1.18.4 and welcomed a community port ahead of Braiins’ planned v1 shutdown at the end of 2026. Maintain the dual v1/v2 application in `mdubore/hashrate-pilot` and credit the original author under the MIT license. **Hashrate Pilot 2.0.0** identifies the first release line maintained by the fork. [Upstream announcement](https://github.com/rdouma/hashrate-autopilot/discussions/406)

Keep the application and StartOS wrapper in separate Git histories. The wrapper pins the application commit. It connects Bitcoin Core, Knots (pre-RDTS) or Roots, and offers Electrs or Fulcrum for payout tracking. The application handles a DATUM `/umbrel-api` HTTP 404 by reading the gateway’s status page. [DATUM and Electrum configuration](setup-datum-api.md#startos)

## Identify the tested package

| Item | Reference |
| --- | --- |
| Last Community build of Hashrate Autopilot | [`1.18.4:2`](https://github.com/Start9-Community/hashrate-autopilot-startos/releases/tag/v1.18.4_2). The later `1.18.4:3` Fulcrum sideload still used the original v1 application. |
| Hashrate Pilot sideload | Display name **Hashrate Pilot**, package ID `hashrate-autopilot`, StartOS version `2.0.0:0`. The existing ID and `main` and `startos` volumes support an in-place update. |
| Application source | [`ebbdb944`, build 842](https://github.com/mdubore/hashrate-pilot/commit/ebbdb9445d1854142f7c6bce51072e29b8bdbaa7) |
| Packaging source | Local worktree `hashrate-pilot-startos-v2`, branch `feat/hashrate-pilot-v2`, commit `1bb8fa47a380d55566c43f544feca08491144b5c`. The older `Hashrate9` checkout is archived. |
| File in the packaging worktree | `sideload/2.0.0-0/hashrate-autopilot_x86_64.s9pk` |
| SHA-256 | `032a194982d1b73fa1a3915dafc061100b710a22e4c1129bd2207a9642fafa12` |

## Verification and next steps

All 980 application tests passed across two runs, along with 16 browser migration checks and 13 wrapper tests. Tests using the packaged files preserved synthetic settings, an encrypted v1 token, the dashboard password, bid history and a payout. Physical-device validation, a real Viewer-key check and arm64 testing remain open.

1. On the existing `1.18.4:3` installation, select **DRY-RUN**, let pending bid changes settle and back up the service. Existing bids can continue spending. Keep this backup for rollback.
2. Sideload the file as an update. Confirm settings, history, the selected Electrum server and DATUM readings. The upgrade keeps the existing v1 credentials.
3. Open **Config → Pool & Payout → Security & credentials → Migrate to Braiins ID**. Enter the same Braiins account ID, a **Viewer** key and the current dashboard password. Select **Verify and save**, then restart. The first successful v2 startup binds the database to that account. In DRY-RUN, compare the balance and owned bids with Braiins. Record the date, platform, installed versions and results here. Keep credentials private. [Migration guide](configuration.md#braiins-hashpower-api-version)
4. After the operator completes testing and authorizes submission, open a wrapper PR from the [contributor fork](https://github.com/mdubore/hashrate-autopilot-community-startos) to the existing Community package. Propose **Hashrate Pilot** as its display name. Explain the upstream change, attribution and tested upgrade path. A separate `hashrate-pilot` ID would start with separate data. The Community maintainers review the proposal and their automation handles publication. [Package repository](https://github.com/Start9-Community/hashrate-autopilot-startos) · [Start9 package identity](https://docs.start9.com/start-os/faq.html)
