# Tahrin Hossain Tasnuva — Digital Portfolio

A responsive portfolio about the use of AI and cybersecurity in UK retail banking. It includes a fraud dashboard, an AI safeguards section, a deepfake case study, a responsible-AI strategy roadmap, a complete reflection section with an editable five-stage infographic and source notes.

## Project structure

- The HTML is indented by page section, and each section has a stable `id` used by the navigation.
- CSS is formatted one rule per block and grouped with section comments. The responsive breakpoints are labelled.
- JavaScript separates the five charts, each with a short comment and its own dataset.

## Project files

- `index.html` — page content, navigation, image links and source citations.
- `IMG_1316.heic` — personal portrait used in the hero and reflection sections.
- `styles.css` — layout, responsive rules and the deep navy theme.
- `charts.js` — chart colours, labels and datasets.

## Quick edits

### Change the theme

Edit the **Semantic palette** block at the top of `styles.css`. Change `--page-bg`, `--section-bg`, `--surface`, `--accent-blue` and `--accent-teal` to adjust the main look. Text and border tokens are beside them. The labelled deep-theme block applies those values across page components.

### Replace photographs

The personal portrait is stored in the project folder as `IMG_1316.heic` and referenced by `src="./IMG_1316.heic"` in the hero and reflection sections. Keep the image beside `index.html` or update both paths. The other section photographs use `img src="..."` URLs; their credits are beside the relevant captions.

### Update chart data

In `charts.js`, each chart has a heading comment. Edit the values in its `data` array and keep the corresponding source note in `index.html` accurate. The chart palette is near the top of `charts.js`.

### Update page text

Each major page area is a `<section>` in `index.html`, with an `id` that matches the navigation links. The three portfolio entries remain prompts for Tahrin to complete. The reflection section contains her supplied draft, arranged in five themes with a matching infographic.

## External resources

Bootstrap, Chart.js, Google Fonts and Unsplash photographs load from the internet. The section photographs are illustrative stock images. The personal portrait is included as a local HEIC image.

## Data scope

- IBM/Ponemon 2025: UK financial-services breach cost average £5.74m; 63% of surveyed UK organisations said they did not have AI access controls. UK organisations with extensive security AI reported mean times of 148 days to identify and 42 days to contain, compared with 168 and 64 days without extensive use. These comparisons are observational, cross-industry and not bank-only or causal.
- UK Finance 2026: member-reported APP losses for 2025, including £576.4m total; channel shares; £221.5m investment losses and £118.1m purchase losses. Remaining APP loss is calculated by subtraction.
- HKCERT’s 2024 case alert records a deepfake video-conference payment fraud at a multinational company, not a bank. The portfolio prompts ask you to evaluate whether its lessons transfer to banking.
