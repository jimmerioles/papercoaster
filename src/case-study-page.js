import { mountCaseStudy } from './case-study.js';

const root = document.querySelector('#case-study');
mountCaseStudy(root);

requestAnimationFrame(() => {
  root.querySelector('#case-study-main')?.focus({ preventScroll: true });
});
