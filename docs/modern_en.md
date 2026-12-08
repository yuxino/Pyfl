# Modern initials entries

[简体中文](modern.md) · English

Starting in `2.1.0`, choose a modern inventory, optional common-phrase rules, and multi-reading candidate search by coverage. The default `import pyfl from "pyfl"` keeps the original table. Modern entries are opt-in.

## Choose an entry

| Entry | Coverage | What it does |
| --- | ---: | --- |
| `pyfl/modern` | 8,105 characters | Same as `common-phrases` |
| `pyfl/modern/common` | 8,105 characters | Single-character initials |
| `pyfl/modern/common-phrases` | 8,105 characters | Conversion plus 36 common-phrase rules |
| `pyfl/modern/full` | 44,435 characters | Single-character initials |
| `pyfl/modern/full-phrases` | 44,435 characters | Conversion plus the same phrase rules |
| `pyfl/modern/common-search` | 8,105 characters | Candidate search across readings |
| `pyfl/modern/full-search` | 44,435 characters | Candidate search across readings |

Each entry is independent. An application does not import phrase or candidate data it does not use. The npm package contains these optional modules; package size is not the size of the entry an application actually loads. Conversion and search both run locally and have no runtime dependencies.

For this release's standalone ESM builds at gzip level 9, `pyfl/modern` is 10,046 B (about 10 KB) and `full-phrases` is 36,390 B. The legacy entry is 12,128 B. The common build is smaller and covers fewer characters. These figures are compressed entry files, not the npm tarball or a final application bundle.

## Conversion and confirmed readings

```js
import modern, { createConverter } from "pyfl/modern";

modern("重庆 / 音乐 / 银行 / 行走"); // "CQ / YY / YH / XZ"

// The caller has confirmed that 朝阳 here means the morning sun.
const convert = createConverter([{ word: "朝阳", initials: "ZY" }]);
convert("朝阳"); // "ZY"
```

All four conversion entries, and `pyfl/modern`, export a default function `(raw: unknown) => string` and `createConverter(overrides?)`. Entries without built-in phrases can still take caller rules. Entries with phrases apply custom rules after the built-in rules and do not modify the default function.

Each rule is `{ word: string, initials: string }`. `word` must be non-empty, `initials` must be uppercase `A–Z`, and there must be one letter per Unicode code point. Otherwise `createConverter` throws `TypeError`. A later rule for the same word replaces an earlier one. Scanning is left to right and takes the longest match at the current position; a consumed match does not overlap the next one. Rules match literally and do not skip omitted spaces or punctuation.

CommonJS:

```js
const { default: modern, createConverter } = require("pyfl/modern");
```

Phrase rules cover the ordinary modern meanings that are listed. For example, 长大 is read as growing up, `ZD`. Historical text, place names, and personal names may need a custom rule. When no phrase matches, the table's default initial is used. Characters that are not in the table pass through unchanged. Non-strings follow template-string conversion, including its errors. Only the empty string or a string of ASCII spaces becomes an empty string; other whitespace is preserved.

## Multi-reading search

```js
import matches from "pyfl/modern/common-search";

matches("重庆", "cq"); // true
matches("重庆", "zq"); // true
matches("音乐", "yy"); // true
matches("音乐", "yl"); // true

// When the application also needs to search the original Chinese text, combine both checks.
const text = "重庆火锅";
const query = "火锅";
const found = text.includes(query) || matches(text, query); // true
```

Search entries default-export `(raw: unknown, query: string) => boolean`. A match is any contiguous run of initials, ignoring ASCII case. Characters outside the inventory are compared as themselves. An empty query returns `false`. A character that is in the inventory is matched by its initials here, not also by the original character. Full pinyin, skipped-character fuzzy match, and tones are not supported.

Candidate search is independent of the phrase rules. It does not disambiguate context and does not enumerate every combination of readings. Candidates include rare or historical readings from the source, which can add false matches. A hit is not a pronunciation decision.

## Coverage and migration

The common table is the 8,105 characters of the *General Standard Chinese Characters* table, 196 of which are on a supplementary plane. The extended table is the 44,435 records of the pinned source, 17,652 of which are on a supplementary plane. Neither covers every Han character.

The extended table still lacks these ten characters from the legacy table: `兙兡嗧桛烪瓧瓰瓱瓼甅`. It also does not include `𠮷`. Those characters pass through unchanged and do not fall back to the legacy table. The common table covers less. Preferred readings in the common table come from `kMandarin_8105.txt`. For every other character, the extended table uses the first reading listed by the source. That order is not a context or frequency guarantee.

Switching entries changes some initials and the coverage. Check the application's vocabulary and name readings, then rebuild existing indexes. Staying on the original `pyfl` entry needs no migration.

## Data source

The modern tables are generated from `pinyin.txt` and `kMandarin_8105.txt` in a [pinned pinyin-data commit](https://github.com/mozillazg/pinyin-data/tree/923b108dc5d45dee061324c011b478fb649f8b73). That snapshot uses Unicode 17 data. Generation strips tone marks, keeps the first letter, and merges duplicate candidates. Phrase rules are maintained in this project; a full phrase dictionary is not bundled.

License texts are in [THIRD_PARTY_NOTICES](../THIRD_PARTY_NOTICES). The source lock, original attribution, and regeneration steps stay in the [data notes](https://github.com/yuxino/pyfl/blob/main/experimental/initials/data/ATTRIBUTION.md). The earlier [prototype measurements](https://github.com/yuxino/pyfl/blob/main/experimental/initials/README.md) are an experimental build and are not the published npm sizes.
