# Abuzaid Intelligent Training System (AITS)
**v1.0.0 — stable structural validator API; experimental coaching methodology and agent skill**

Origin: Coach Abuzaid, Master Coaching Philosophy v1.0.
Author attribution: Mahmoud Abu Zaid (Coach Abuzaid).
Core: maximum productive stimulus, maximum sustainable adaptation, minimum unnecessary fatigue.

AITS is the flagship product of Coach Abuzaid Open Source Labs. This independent project explores structured, human-supervised AI-assisted training-program design. It is not an autonomous coach or medical device. A passing structural validation result does not establish safety, scientific validity, or suitability for an individual.

## Quick start
Requires Node.js 20 or later. No external runtime dependencies.
- `npm test` — run deterministic unit tests.
- `npm run example` — inspect a synthetic example.

## Components
- `docs/coaching-standard-draft.md`: draft public adaptation of the owner's philosophy, public alpha adaptation.
- `skills/aits-coaching/SKILL.md`: experimental agent skill instructions.
- `src/validate.mjs`: structural validator; flags missing inputs and structural inconsistencies, not medical safety.
- `test/validate.test.mjs`: initial tests.
- `examples/`: synthetic data only.

## Research and validation gates
Independent professional review, empirical evaluation, expanded schemas and adversarial AI evaluations remain necessary for the experimental coaching methodology and agent skill. The structural validator API is versioned separately in scope.

## Release status

Stable structural-validation API for JSON-compatible draft training-plan objects only. The coaching philosophy adaptation and agent skill remain experimental, human-reviewed research artifacts. No medical screening, automatic clearance, workload prescription, proof of efficacy or independent scientific validation. A passing result only checks documented structural fields.

Scope: stable public functions for the narrow documented API, not a certification of a complete application or independent security or clinical validation. Source logic unchanged from qualified alpha.3. Tested on Windows, Linux and macOS with Node 20, 22 and 24; Node 20 is a legacy compatibility test, use a currently supported runtime. Browser checks on Chrome, Edge, Firefox and WebKit; no claim of native device or email-client support.

Qualification: https://github.com/coachabuzaid-spec/abuzaid-intelligent-training-system/actions/runs/47681002368

Local source screening, artifact integrity and targeted adversarial checks passed. Future changes will follow semantic versioning for the documented API. No production guarantees. Use bounded inputs; callers own security boundaries and integration testing.

Installation from this GitHub release: npm install https://github.com/coachabuzaid-spec/abuzaid-intelligent-training-system/releases/download/v1.0.0/abuzaid-intelligent-training-system-1.0.0.tgz
The v1.0.0 npm registry package is published (verification recorded separately).


## License and attribution
Source code is licensed under Apache-2.0; see LICENSE and NOTICE. The Coach Abuzaid name and branding are not licensed for implying endorsement. Project website: https://coachabuzaid.uk.
The public coaching-standard adaptation in docs/coaching-standard-draft.md is separately licensed under CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/), attributed to Mahmoud Abu Zaid (Coach Abuzaid). No license is granted to unpublished commercial systems or original private material. This is not a clinically validated coaching engine. Qualified professional review is required for individual programs. Independent scientific review and empirical evaluation remain outstanding.

## Interactive lab and evidence map
Explore the [browser-based preview](https://coachabuzaid-spec.github.io/abuzaid-intelligent-training-system/) and the [initial evidence map](docs/evidence-map.md). The lab uses pinned public source snapshots and synthetic examples; no medical claims or data collection. See [source manifest](docs/lab-sources.json).

## Alpha.3 changes
- Structural validation rejects sparse arrays and unsafe integer set counts.
- TypeScript declarations describe the validation result; input remains unknown until checked.
- npm package preparation includes the coaching document referenced by the agent skill.
- Structural validity does not indicate medical clearance, optimal workload, or training efficacy.

### Installation
`npm install https://github.com/coachabuzaid-spec/abuzaid-intelligent-training-system/releases/download/v1.0.0/abuzaid-intelligent-training-system-1.0.0.tgz`

Registry publication is separate.

Use `validatePlan(unknownInput)` to review required fields. Inspect `issues` and always arrange qualified human review. For the agent skill, use `skills/aits-coaching/SKILL.md` with the included `docs/coaching-standard-draft.md`. This skill does not retrain a model.

## Flagship product workspace

Try the [interactive AITS review workspace](https://coachabuzaid-spec.github.io/abuzaid-intelligent-training-system/#review) with synthetic drafts. Read the [product roadmap](docs/product-roadmap.md) and participate in [public discussions](https://github.com/coachabuzaid-spec/abuzaid-intelligent-training-system/discussions). Supporting libraries have independent release scopes. A paid coach workspace is a proposal, not an available product.

## Technology & founder profile

[Corporate technology profile and portfolio](https://coachabuzaid-spec.github.io/abuzaid-intelligent-training-system/technology.html). Independent initiative; no legal incorporation or commercial AITS launch asserted.

## 1.1.0-beta.1: summarizePlanStructure. Report documented training days, sessions and planned sets only after structural validation. No effective-set, adaptation, fatigue or clinical inference. Requires human review; invalid drafts receive no summary.
