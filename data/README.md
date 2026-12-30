# RxJS knowledge inventory

Start with the question you can answer. If you know the job, look up an intention. If you know an operator, follow its IDs. If you remember a comparison, go straight to the table.

| Start with | Open | Look for |
| --- | --- | --- |
| A question about behavior | [inventory.json](inventory.json) | `startHere` points to the relevant dataset. Read its purpose, key and scope before opening its URL. |
| A particular dataset | [inventory.csv](inventory.csv) | Filter `dataset` to get individual files. Use `raw` for data and `github` for the source page. |
| An operator or a proposed name | [operators.csv](operators.csv) | Follow the name to the correct knowledge unit, strategy, family, specification and intention. |
| A comparison from the [interactive inventory](https://netxpert.ch/rxjs-artifacts/) | [tables.csv](tables.csv) | Search the topic, title or comparison. The final columns link to the interactive display, download and related sections. |

The **30 December 2026** review groups 385 JSON and 4 tab-separated files from 22 public repositories into **50 datasets**. Two additional repositories supply the naming tables. The three CSVs above are generated here. The inventory keeps references to the source data and excludes package metadata, build settings, planning logs and redundant upstream snapshots.

## Essential Statement

> Humans condense knowledge into tables to recognize relationships. Machines condense knowledge into structured data to retrieve and compose relationships.

[Essential Statement 259](https://netxpert.ch/rxjs-cse-glossary/statements.html#statement-259) in the RxJS CSE Glossary.

## Follow a decision

A traveller types **Bern** while the lookup for **Ber** is still running. Only the newest search may update the display.

| Question | Dataset and lookup | What the record tells us |
| --- | --- | --- |
| What should happen on a new request? | `intentions` → `C04` | Compare `switchMap` for queries with `switchAll` for a stream of Branches. |
| What is the proposed teaching name? | [Operator lookup](operators.csv) → `switchMap` | `switchMapAll` names the policy, projection and flattening. Use `switchMap` in RxJS. |
| Which policy applies? | `matrix` → `operator:switchMap` | The policy is `onlyLatest`. The atlas strategy is `concurrency.switch`. |
| What does replacement mean? | `rkus` → `operator.switchMap` and `behavior-facets` under the same key | Disconnect the prior Branch before projecting the next input. Whether outside work stops depends on the producer's teardown and sharing. |
| Where is the evidence? | `specs` → `F22.json` → `P:switchMap`, then `comparisons` → `results["P:switchMap"]` | Read the scoped rules and check which comparisons ran. A model prediction alone gives no runtime evidence. |

The short strategy ID `CON.Latest` and the atlas ID `concurrency.switch` refer to the same strategy through the `graph` dataset. Family IDs are local. For this example, Operator Redesign uses **F17** and Operator Specs uses **F22**.

## Read the files

- **Scope.** RxJS 7.8.2 is the reference. The datasets cover different roles and levels of evidence. Check the declared version, preconditions, configuration and observation boundary before comparing results.
- **Locations.** Single-file dataset URLs resolve to the reviewed content. A multi-file URL opens the corresponding directory. Use the individual CSV rows for exact membership. The Git revision fixes the source. The `blob` identifies identical content across paths. The 389 paths contain 376 distinct blobs because some scenarios reuse the same manifest with a different trace.
- **Records.** `collection` names the top-level field to read. `$` selects the root. `@document` counts one whole document. A key such as `role+name` uses both fields. `@key` means a map key and `@position` means one-based row order. Record counts describe the selected collection in each file. They should not be added across datasets.
- **Operator names.** The 114 pipeable names map to 110 canonical RKUs. For example, `flatMap` and `mergeMap` share `operator.mergeMap`. Match `imports` as well as the spelling to distinguish static and pipeable names. A blank spec or BDD cell means that exact export name is absent from the corresponding catalog. Look up the alias separately.
- **Teaching names.** `teaching_name`, `hint` and `group` come from [Composable Behaviors](https://github.com/hansschenker/rxjs-composable-behaviors/blob/main/operator-names.md). `practical_name` comes from the [earlier Naming Test](https://github.com/hansschenker/rxjs-operator-renaming/blob/main/practical-naming.md#naming-test). A name can have several matches. Use the original export, its role and the specific overload to decide. The JSON records both source revisions.
- **CSV.** Read as UTF-8 with a header and comma separators. `imports` and `intention_ids` are space-separated lists. The `related` column in the table index holds a JSON array of labeled links.

## Look up an operator locally

From the repository root, use Node.js 24. No installation or network connection is needed for lookup. The result contains references to the external sources.

```bash
node tools/inventory.mjs switchMap
node tools/inventory.mjs flatMap
node tools/inventory.mjs CON.Latest
node tools/inventory.mjs 'family policy parameterization'
```

Exact RxJS spellings take precedence over teaching names. You can also search by dataset or table words. Check the committed indexes with `node build.mjs --check` and `node tools/inventory.mjs --check`. Run the lookup tests with `node --test tests/inventory.test.mjs`.

## Refresh the inventory

The [root README](../README.md) supplies the 42 table links. Run `node build.mjs` after editing those rows. The JSON inventory supplies the dataset selection and reviewed revisions. For each repository listed in `revisions`, make its Git objects available under a common directory using the repository name, for example `../sources/rxjs-rag`. The builder reads each pinned commit directly from Git.

Update the reviewed revisions, date and dataset descriptions together. Run the following from the repository root, then review the changes to the generated counts, links and operator mappings.

```bash
node tools/inventory.mjs --sources ../sources
node tools/inventory.mjs --sources ../sources --check
```

The source check parses the selected files and checks record keys, RKU aliases, card provenance, API bindings, strategy mappings, BDD rule coverage and specification IDs. The source projects retain their own runtime tests and authorship.

Curated by Hans Schenker and ChatGPT (OpenAI).
