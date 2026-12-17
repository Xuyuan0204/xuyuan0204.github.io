# xuyuan0204.github.io

Academic homepage of Xuyuan Liu, built with Jekyll on the
[academic-homepage](https://github.com/luost26/academic-homepage) template (MIT, see `LICENSE`).

## Where to edit

| What | File |
| --- | --- |
| Name, bio, links, education | `_data/profile.yml` |
| Research Direction cards | `_data/research.yml` |
| News (one file per item) | `_news/*.md` |
| Publications (`selected: true` puts a paper on the homepage) | `_publications/<year>/*.md` |
| Which homepage sections are shown | `_data/display.yml` |
| Navbar links | `_data/navigation.yml` |
| Co-author links | `_data/authors.yml` |
| Colours, fonts and styles | `assets/css/global.css` (variables at the top) |
| Paper project pages (plain HTML, copied as-is) | e.g. `LoGIST/` |

A publication's `research_tag` should match a direction's `tag` in `_data/research.yml`;
the paper's label then takes that direction's colour. Papers show no blurb; an optional
`abstract` field would print one under the title. The page shares its palette and fonts with
the paper project pages.

## Local preview

```sh
./run_server.sh
```

Then open <http://127.0.0.1:4000>. The page rebuilds on save; restart after editing `_config.yml`.
