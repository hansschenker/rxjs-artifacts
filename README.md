# RxJS Artifacts

Find an RxJS table by the question you remember. Each title opens the original table or its closest heading on GitHub. **Interactive** links open companion displays.

**[Search the tables on netxpert.ch](https://netxpert.ch/rxjs-artifacts/)** · [Download the offline index](https://github.com/hansschenker/rxjs-artifacts/raw/refs/heads/main/index.html) · [How to add a table](#adding-a-table)

**[Machine-readable inventory](data/README.md)** · [Datasets](data/inventory.json) · [Source files](data/inventory.csv) · [Operator lookup](data/operators.csv) · [Table links](data/tables.csv)

Try [Family, Policy and Parameterization](https://netxpert.ch/rxjs-artifacts/#q=family+policy+parameterization) or [Composable Behaviors](https://netxpert.ch/rxjs-artifacts/#q=composable+behaviors). The address remembers your search and filters, so you can bookmark a comparison or share it with a reader.

For the offline index, right-click the download link, choose **Save link as** and open `index.html` in a browser. The same method works for the HTML downloads below. Search works offline. The linked tables require a connection.

[Featured tables](#featured-tables) · [Names and behavior](#names-and-behavior) · [Choosing an operator](#choosing-an-operator) · [Dataflow and types](#dataflow-and-types) · [Time and control](#time-and-control) · [Concurrency and sharing](#concurrency-and-sharing) · [Composition and verification](#composition-and-verification)

Use the original RxJS names in code. Teaching names such as `switchMapAll` describe behavior. The linked projects explore different naming proposals and ways of grouping operators.

## Featured tables

| Table on GitHub | What to compare |
| --- | --- |
| [Composable Behaviors](https://github.com/hansschenker/rxjs-composable-behaviors/blob/main/operator-names.md)<br>`rxjs-composable-behaviors` | **Original name → New name → Behavior.** Read the 114 names in either direction. Cover the hint and predict what `switchMapAll` does.<br>[61 value-based](https://github.com/hansschenker/rxjs-composable-behaviors/blob/main/operator-names.md#value-based-operators) · [53 time-based](https://github.com/hansschenker/rxjs-composable-behaviors/blob/main/operator-names.md#time-based-operators) · [10 configurations](https://github.com/hansschenker/rxjs-composable-behaviors/blob/main/operator-names.md#selected-configurations) |
| [Family → Strategy → Parameter](https://github.com/hansschenker/rxjs-vocabulary/blob/main/family-strategy-parameter/RxJS-Family-Strategy-Parameter.md)<br>`rxjs-vocabulary` | Explore 11 families, 55 strategies and 15 parameter categories. Compare what `5` means in `bufferCount(5)` and `take(5)`.<br>[Interactive](https://netxpert.ch/rxjs-vocabulary/) · [Download HTML](https://github.com/hansschenker/rxjs-vocabulary/raw/refs/heads/main/family-strategy-parameter/RxJS-Family-Strategy-Parameter.html) |
| [Family → Policy → Parameterization](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/main/chapters/04-first-principles.md#does-the-family-have-to-come-first)<br>`rxjs-deep-dive-book-gpt` | **Behavior = Family + Policy + Parameterization.** Find “Our first naming experiment” and compare the four Flatten policies. |
| [Responsibility → invariant](https://github.com/hansschenker/rxjs-operator-redesign/blob/main/research/RD-07-RESPONSIBILITY-AREAS.md#five-levels-three-practical-examples)<br>`rxjs-operator-redesign` | RD-07 puts Take, Buffer and Flatten side by side. Follow the five levels to see how a limit of three becomes a testable property. |
| [Reactive Semantic Matrix](https://github.com/hansschenker/rxjs-rsm/blob/main/README.md#3-the-reactive-semantic-matrix)<br>`rxjs-rsm` | Compare topology, sensitivity, family, parameter, policy, type and notation. Expand the implementation key to find the RxJS names.<br>[Flattening](https://github.com/hansschenker/rxjs-rsm/blob/main/README.md#7-flattening) · [Sensitivity](https://github.com/hansschenker/rxjs-rsm/blob/main/README.md#sensitivity--the-two-fundamental-dimensions) |

## Names and behavior

| Table on GitHub | What to compare |
| --- | --- |
| [One table, two directions](https://github.com/hansschenker/rxjs-deep-dive-book-gpt/blob/main/chapters/composable-behaviors.md#one-table-two-directions)<br>`rxjs-deep-dive-book-gpt` | Read from an operator to a prediction, then from a requirement back to an operator. Which input should trigger `withLatestFrom`? |
| [On, When and By](https://github.com/hansschenker/rxjs-composable-behaviors/blob/main/naming-rules.md)<br>`rxjs-composable-behaviors` | Separate the event that triggers a decision, the function that supplies a Control Source and the criterion that guides it. |
| [Map and All](https://github.com/hansschenker/rxjs-composable-behaviors/blob/main/README.md#build-a-name)<br>`rxjs-composable-behaviors` | Read across to add projection, or down to change the concurrency policy. Compare `switchAll` with the proposed `switchMapAll`. |
| [Practical Naming Test](https://github.com/hansschenker/rxjs-operator-renaming/blob/main/practical-naming.md#naming-test)<br>`rxjs-operator-renaming` | Compare 114 RxJS names with an earlier proposal built from roots, modifiers and input forms.<br>[Interactive](https://netxpert.ch/rxjs-operator-renaming/#test) · [Download HTML](https://github.com/hansschenker/rxjs-operator-renaming/raw/refs/heads/main/index.html) |
| [62 behavioral roots](https://github.com/hansschenker/rxjs-operator-renaming/blob/main/naming-lessons.md#behavioral-roots)<br>`rxjs-operator-renaming` | What action does the name describe? Which variation applies? What must the caller supply?<br>[14 modifiers](https://github.com/hansschenker/rxjs-operator-renaming/blob/main/naming-lessons.md#modifiers) · [16 input forms](https://github.com/hansschenker/rxjs-operator-renaming/blob/main/naming-lessons.md#input-forms) |
| [Verb × suffix](https://github.com/hansschenker/rxjs-operator-navigator/blob/main/README.md#name-grammar-verb--suffix)<br>`rxjs-operator-navigator` | Read the verb for the action and the suffix for what controls it. Compare count, clock and signal boundaries in the grid.<br>[Interactive](https://netxpert.ch/rxjs-operator-navigator/) |
| [User-friendly names](https://github.com/hansschenker/rxjs-userfriendly/blob/main/README.md#names)<br>`rxjs-userfriendly` | Compare `firstEvery` and `firstAndLastEvery` to see which `throttleTime` configuration a proposed name describes.<br>[Interactive](https://netxpert.ch/rxjs-userfriendly/) |

## Choosing an operator

| Table on GitHub | What to compare |
| --- | --- |
| [21 teaching themes](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/main/lessons/09-theme-based-teaching.md#21-main-themes)<br>`rxjs-deep-dive-course-gpt` | Start with a question such as “What must be remembered?” Compare `scan`, `reduce`, `pairwise`, `mergeScan` and `switchScan`.<br>[Download practice cards](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/raw/refs/heads/main/labs/09/Theme-Cards.html) |
| [55 strategy decision tables](https://github.com/hansschenker/rxjs-55-strategies/blob/main/STRATEGIES.md)<br>`rxjs-55-strategies` | Start with a decision. Does a Batch close after a count, a duration or a signal? Follow the row to the operator choices.<br>[Family overview](https://github.com/hansschenker/rxjs-55-strategies/blob/main/README.md#strategy-first-teaching) |
| [Primary and participating strategies](https://github.com/hansschenker/rxjs-55-strategies/blob/main/OPERATOR-INDEX.md)<br>`rxjs-55-strategies` | Look up an operator and see which other strategies help explain it. Why can `auditTime` update its pending value without starting another duration?<br>[Reasons](https://github.com/hansschenker/rxjs-55-strategies/blob/main/OPERATOR-INDEX.md#why-participating-strategies-matter) |
| [Operator → behavior → card](https://github.com/hansschenker/rxjs-cse-glossary/blob/main/OPERATORS.md)<br>`rxjs-cse-glossary` | Find a public operator, its strategy, aliases and supporting review. The 114 names lead to 110 teaching cards.<br>[Interactive](https://netxpert.ch/rxjs-cse-glossary/operators.html) |
| [34 candidate families](https://github.com/hansschenker/rxjs-operator-redesign/blob/main/research/RD-04-FUNDAMENTAL-FAMILIES.md#2-design--candidate-family-map)<br>`rxjs-operator-redesign` | Compare proposed family boundaries with the policy choices, parameters and contracts in the full table.<br>[Full table](https://github.com/hansschenker/rxjs-operator-redesign/blob/main/research/family-candidates.tsv) · [Eight responsibility areas](https://github.com/hansschenker/rxjs-operator-redesign/blob/main/research/RD-07-RESPONSIBILITY-AREAS.md#eight-responsibility-areas) |
| [Operator Trees printable tables](https://github.com/hansschenker/rxjs-operators-documentation/blob/main/docs/operator-trees/a4-edition.md#the-fifteen-root-behaviors)<br>`rxjs-operators-documentation` | Compare root behaviors, recurring choices and the effect of an empty source in the A4 reference.<br>[Trigger matrix](https://github.com/hansschenker/rxjs-operators-documentation/blob/main/docs/operator-trees/a4-edition.md#trigger-kind-matrix) · [Interactive explorer](https://netxpert.ch/rxjs-operator-trees/) |

## Dataflow and types

| Table on GitHub | What to compare |
| --- | --- |
| [Five workflow structures](https://github.com/hansschenker/rxjs-cf/blob/main/docs/CF-24.md#five-structures)<br>`rxjs-cf` | Find Line, Branch, Loop, Split and Join in one paginated search. Which part cancels stale work and which shares results? |
| [Ten typed topologies](https://github.com/hansschenker/rxjs-tdt/blob/main/README.md#4-the-pattern-catalogue)<br>`rxjs-tdt` | Compare the number of stream connections with the type of payload. Buffering and windowing both have one input and one outer output. |
| [Static and dynamic combinators](https://github.com/hansschenker/rxjs-visual-grammar/blob/main/README.md#combinator-family--fixed-and-flexible-dataflows)<br>`rxjs-visual-grammar` | Compare `merge` with `mergeMap`. Are the input streams supplied upfront or chosen as outer values arrive? |
| [Operator → topology → policies](https://github.com/hansschenker/rxjs-topology-policy/blob/main/ATLAS.md)<br>`rxjs-topology-policy` | Start with a pipeable name. Read its flow structure and the policies that determine what reaches the observer.<br>[Policy dictionary](https://github.com/hansschenker/rxjs-topology-policy/blob/main/ATLAS.md#policy-dictionary) |
| [Arrays and inner streams](https://github.com/hansschenker/rxjs-type-notation/blob/main/docs/reference/operators.md#arrays-and-inner-streams)<br>`rxjs-type-notation` | `bufferCount` releases an array when a Batch closes. `windowCount` exposes a live Window when it opens.<br>[Flattening signatures](https://github.com/hansschenker/rxjs-type-notation/blob/main/docs/reference/operators.md#flattening-policies) · [Download grouping lab](https://github.com/hansschenker/rxjs-operator-redesign/raw/refs/heads/main/research/rd-06-batches.html) |

## Time and control

| Table on GitHub | What to compare |
| --- | --- |
| [When is a parameter read?](https://github.com/hansschenker/rxjs-minimal/blob/main/docs/MIN-19.md#intuition--when-do-we-read-the-dial)<br>`rxjs-minimal` | Read the same dial at definition, at subscription or for each apple. The three runs accept all apples, none, or just B. |
| [Origins of Control Signals](https://github.com/hansschenker/rxjs-cf/blob/main/docs/CF-19.md#origins-of-control-signals)<br>`rxjs-cf` | Compare six origins. A Branch completing advances a `concatMap` queue. The source completing lets `reduce` publish its result.<br>[More receivers](https://github.com/hansschenker/rxjs-cf/blob/main/docs/CF-19.md#what-can-act-as-a-control-signal) |
| [One control value, six decisions](https://github.com/hansschenker/rxjs-operator-redesign/blob/main/research/RD-06-FAMILY-STRATEGY-PARAMETER-AND-INVARIANTS.md#one-control-value-six-decisions)<br>`rxjs-operator-redesign` | Send `false` twice. Compare when `takeUntil` stops, `skipUntil` opens, `buffer` releases a Batch and `distinct` forgets keys. |
| [Four time policies on one clock](https://github.com/hansschenker/rxjs-operator-redesign/blob/main/research/RD-06-FAMILY-STRATEGY-PARAMETER-AND-INVARIANTS.md#f25--which-event-releases-the-pending-value)<br>`rxjs-operator-redesign` | The source completes at 4 ms. Debounce releases B at 4 ms, audit waits until 6 ms, throttle has sent A and sample completes before its first tick. |
| [Temporal notation](https://github.com/hansschenker/rxjs-rsn/blob/main/README.md#135-temporal-operator-family)<br>`rxjs-rsn` | Compare the same duration across `debounceTime`, `auditTime`, `throttleTime` and `sampleTime`. What event releases the value? |
| [Timing options](https://github.com/hansschenker/rxjs-tof/blob/main/README.md#8-important-parameterization-variants)<br>`rxjs-tof` | Compare all four leading and trailing combinations of `throttleTime`, then distinguish the first and subsequent deadlines in `timeout`.<br>[Clock and scheduler](https://github.com/hansschenker/rxjs-tof/blob/main/README.md#1-explicit-clock-and-scheduler-operators) · [Notifier control](https://github.com/hansschenker/rxjs-tof/blob/main/README.md#2-notifier-controlled-temporal-operators) |

## Concurrency and sharing

| Table on GitHub | What to compare |
| --- | --- |
| [Four flattening policies](https://github.com/hansschenker/rxjs-composable-behaviors/blob/main/README.md#predict-a-run)<br>`rxjs-composable-behaviors` | `Ber` is still running when `Bern` arrives. When do `mergeMap`, `concatMap`, `switchMap` and `exhaustMap` call the projection? Which replies reach the reader? |
| [Queue scope](https://github.com/hansschenker/rxjs-cf/blob/main/docs/CF-31.md#three-experiments)<br>`rxjs-cf` | A global queue and a queue per station finish with the same display. Basel starts at 300 ms in one and 30 ms in the other. |
| [Earthquakes experiment grid](https://github.com/hansschenker/rxjs-deep-dive-course-gpt/blob/main/lessons/earthquakes.md#eight-browser-experiments)<br>`rxjs-deep-dive-course-gpt` | Does `concatAll` queue the work or only the connection? Change when lookups start, then close the reader at 120 ms.<br>[Interactive lab](https://netxpert.ch/rxjs-deep-dive-course-gpt/earthquakes/) |
| [Two inputs, five results](https://github.com/hansschenker/rxjs-rag/blob/main/docs/SRC-04.md#two-inputs-five-results)<br>`rxjs-rag` | Compare `combineLatest`, `forkJoin`, `zip`, `merge` and `concat` on two on-demand sources. Which input triggers delivery? |
| [Two live sensors](https://github.com/hansschenker/rxjs-rku/blob/main/README.md#src-04--static-coordination)<br>`rxjs-rku` | Repeat the five coordination choices with live inputs and no replay. `concat` connects to the second sensor too late to receive X. |
| [Sharing, replay and reset](https://github.com/hansschenker/rxjs-minimal/blob/main/docs/MIN-10.md#specification)<br>`rxjs-minimal` | Track three readers and count sensor connections. After completion, does the next reader restart the sensor or receive the saved value from `shareReplay(1)`? |

## Composition and verification

| Table on GitHub | What to compare |
| --- | --- |
| [Which receiver gets completion?](https://github.com/hansschenker/rxjs-cf/blob/main/docs/CF-20.md#which-receiver-gets-completion)<br>`rxjs-cf` | When the stop signal emits `false`, placing `takeUntil` before `reduce` releases 5. Reversing them completes without a total.<br>[Download timeline](https://github.com/hansschenker/rxjs-cf/raw/refs/heads/main/examples/CF-20.html) |
| [Order and visibility](https://github.com/hansschenker/rxjs-operator-redesign/blob/main/research/RD-08-OPERATOR-COMPOSITION.md#what-can-this-operator-observe)<br>`rxjs-operator-redesign` | Move `filter` across `timeout`. Both pipelines emit zero readings. Only one times out. Then compare Snake and server-side pagination. |
| [Ten configuration interfaces](https://github.com/hansschenker/rxjs-fpm/blob/main/docs/configuration-catalog.md#retryconfig)<br>`rxjs-fpm` | Match native fields to proposed functions. One `retry` delay field can specify a fixed wait or a factory for a retry signal. |
| [Algebra inside RxJS](https://github.com/hansschenker/rxjs-algebra-of-programming/blob/main/chapters/ALG-10.md#1-the-algebra-already-implemented-in-rxjs)<br>`rxjs-algebra-of-programming` | Follow the implementation links from `count`, `min`, `max` and `toArray` to `reduce`. What does each specialization supply? |
| [Ten conditional laws](https://github.com/hansschenker/rxjs-cf/blob/main/docs/CF-28.md#ten-conditional-laws)<br>`rxjs-cf` | When can two `take` limits collapse to the smaller one? Check the assumptions and the observations each replacement preserves. |
| [Twelve families and their invariants](https://github.com/hansschenker/rxjs-operator-redesign/blob/main/research/RD-06-FAMILY-STRATEGY-PARAMETER-AND-INVARIANTS.md#twelve-families)<br>`rxjs-operator-redesign` | Follow each decision to a policy type, a usage example and a property test. Which history makes a value a duplicate? |
| [Operator specifications](https://github.com/hansschenker/rxjs-operator-specs/blob/main/CATALOGUE.md#pipeable-exports)<br>`rxjs-operator-specs` | Look up an export by behavioral intent and follow its family link to the specification. Compare what opens the duration in `audit` and `auditTime`. |

## Essential Statement

> A valuable insight should be as easy to rediscover as it was difficult to discover.

If you remember that Basel started at 30 ms in one run and 300 ms in another, search for [Basel](https://netxpert.ch/rxjs-artifacts/#q=Basel). The **Queue scope** table takes you back to the experiment.

## Adding a table

Edit the relevant section of this README. Give each comparison one row, link to the closest heading on the source branch and describe one prediction the reader can check. Keep related web displays and downloads in the same row.

Run `node build.mjs` to refresh the HTML index and [table links CSV](data/tables.csv) from this README. Run `node build.mjs --check` to check that both agree with the README. No packages are needed.

The [portfolio workflow](https://github.com/hansschenker/hansschenker.github.io/blob/main/.github/workflows/pages.yml) checks and publishes the latest `main` version on each portfolio deployment.

---

Curated by Hans Schenker and [ChatGPT](https://chatgpt.com/) (OpenAI). Each linked project retains its own authorship and credits.
