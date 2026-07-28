# Slow Site Diagnosis

## Task

Diagnose a publicly accessible website that performs poorly
on mobile devices.

## Objectives

1. Identify performance bottlenecks.
2. Determine the root cause of each bottleneck.
3. Prioritize fixes based on impact and implementation cost.
4. Rebuild one section of the page.
5. Demonstrate before and after performance metrics.
6. Prepare a client-facing summary.

## Technology

- HTML5
- CSS3
- JavaScript
- Chrome DevTools
- Lighthouse
- Google PageSpeed Insights

## Project Structure

slow-site-diagnosis/

├── index.html
├── diagnosis.html
├── fixes.html
├── demo.html
├── summary.html
│
├── css/
│   └── style.css
│
├── js/
│   └── script.js
│
└── README.md

## Testing

Performance was tested using:

- Google PageSpeed Insights
- Chrome Lighthouse
- Chrome DevTools
- Mobile viewport
- Mobile network throttling

## Important Metrics

LCP:
Largest Contentful Paint

INP:
Interaction to Next Paint

CLS:
Cumulative Layout Shift

TBT:
Total Blocking Time

## Recommended Improvements

- Optimize hero image
- Reduce JavaScript
- Lazy-load below-fold images
- Reserve image dimensions
- Optimize fonts
- Reduce unnecessary third-party resources