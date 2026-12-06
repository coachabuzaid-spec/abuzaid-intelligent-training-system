# Abuzaid Intelligent Training System (AITS)
**Experimental public alpha · 0.1.0-alpha.2 · Not production-ready**

Origin: Coach Abuzaid, Master Coaching Philosophy v1.0.
Author attribution: Mahmoud Abu Zaid (Coach Abuzaid).
Core: maximum productive stimulus, maximum sustainable adaptation, minimum unnecessary fatigue.

This independent project explores structured, human-supervised AI-assisted training-program design. It is not an autonomous coach or medical device. A passing structural validation result does not establish safety, scientific validity, or suitability for an individual.

## Quick start
Requires Node.js 20 or later. No external runtime dependencies.
- `npm test` — run deterministic unit tests.
- `npm run example` — inspect a synthetic example.

## Components
- `docs/coaching-standard-draft.md`: draft public adaptation of the owner's philosophy, public alpha adaptation.
- `skills/aits-coaching/SKILL.md`: experimental agent skill instructions.
- `src/validate.mjs`: structural validator; flags missing inputs and unsafe assumptions.
- `test/validate.test.mjs`: initial tests.
- `examples/`: synthetic data only.

## Release gates
further review of the public philosophy; sports science reference review; independent professional review; expanded schemas and workload accounting; adversarial AI evaluations; accessibility/documentation; license and trademark approval; clean history and secrets scan; CI verification. No stable release or package registry publication before further review.

## Release status
This repository is an early open-source preview by Coach Abuzaid Open Source Labs. The current functionality is deliberately limited to the documented scope. Passing unit tests is not evidence of clinical safety, security certification, browser compatibility or production readiness. No package has been published to npm. No guarantees are made.

## License and attribution
Source code is licensed under Apache-2.0; see LICENSE and NOTICE. The Coach Abuzaid name and branding are not licensed for implying endorsement. Project website: https://coachabuzaid.uk.
The public coaching-standard adaptation in docs/coaching-standard-draft.md is separately licensed under CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/), attributed to Mahmoud Abu Zaid (Coach Abuzaid). No license is granted to unpublished commercial systems or original private material. This is not a clinically validated coaching engine. Qualified professional review is required for individual programs. Scientific citation review and empirical evaluation remain outstanding.

## Interactive lab and evidence map
Explore the [browser-based preview](https://coachabuzaid-spec.github.io/abuzaid-intelligent-training-system/) and the [initial evidence map](docs/evidence-map.md). The lab uses pinned public source snapshots and synthetic examples; no medical claims or data collection. See [source manifest](docs/lab-sources.json).

## Alpha.3 changes
- Structural validation rejects sparse arrays and unsafe integer set counts.
- TypeScript declarations describe the validation result; input remains unknown until checked.
- npm package preparation includes the coaching document referenced by the agent skill.
- Structural validity does not indicate medical clearance, optimal workload, or training efficacy.

### Installation (after this version is published)
`npm install abuzaid-intelligent-training-system@0.1.0-alpha.3`

Use `validatePlan(unknownInput)` to review required fields. Inspect `issues` and always arrange qualified human review. For the agent skill, use `skills/aits-coaching/SKILL.md` with the included `docs/coaching-standard-draft.md`. This skill does not retrain a model.
