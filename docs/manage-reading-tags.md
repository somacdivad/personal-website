# Manage tags

Add tags to the frontmatter of a reading work, blog post, or story. Tags link to topic pages in their own section automatically. Capitalization and spaces versus hyphens do not distinguish topics: `creative-writing` and `Creative Writing` are the same topic.

Tag labels use title case. To preserve an acronym in labels, add it in uppercase to `tagAcronyms` in [src/lib/tags.ts](../src/lib/tags.ts). For example, adding `SQL` makes `sql-design` display as “SQL Design”. Remove an acronym from that list when it should no longer be capitalized. To customize a complete label, add its lowercase, space-separated identity and display text to `tagNames` in the same file.

Topic URLs use lowercase ASCII and hyphens. Accented Latin letters are converted where possible; `+`, `#`, `&`, `@`, `%`, and `=` become `plus`, `sharp`, `and`, `at`, `percent`, and `equals`. Other punctuation is removed. If a tag cannot be converted, produces an empty URL, or conflicts with another tag's URL within the same section, the build reports the tags involved; rename one of them.

Run `node --test scripts/tags.test.ts` after changing the tag rules or their configured names.
