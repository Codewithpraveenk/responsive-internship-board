# Responsive Internship Board

A framework-free internship listing demo with keyword search, domain filtering, and keyboard-accessible controls. The grid adapts from one column on phones to two on tablets and three on desktops.

## Live preview

[Open the Internship Board](https://codewithpraveenk.github.io/responsive-internship-board/).

## Run locally

From the project directory, run `python -m http.server 8000` and open [localhost:8000](http://localhost:8000/). The board loads fictional records from `internships.json`.

Search matches all entered words across the listing fields. Use the domain selector to narrow the results, or clear both filters with **Clear filters**. The board announces the result count and shows a recovery option if the listings fail to load.

## Screenshots

![Desktop showing three columns of internship listings](desktop.png)

<img src="mobile.png" width="390" alt="Mobile showing stacked filters and a single column of internship listings">


