---
permalink: /
title: "About me"
layout: home-profile
author_profile: true
profile_role: "Vice President, Data Science"
profile_affiliation: "Fidelity Investments"
redirect_from: 
  - /about/
  - /about.html
---

I’m a Vice President in AI and Data Science at Fidelity Investments. Previously, I was a research scientist at Philips Research North America. I earned my PhD in Computer Science and Engineering from the University of Connecticut.

I work at the intersection of machine learning, data mining, and optimization. In recommender systems, I use Bayesian deep learning to estimate uncertainty and combine active learning with optimization to decide which items to explore when interaction data are sparse. My healthcare research has focused on learning from conflicting biomedical annotations, analyzing medical images, and detecting coding errors in structured medical reports.

I co-developed [Seq2Pat](https://github.com/fidelity/seq2pat), an open-source library for finding frequent patterns in event sequences subject to user-defined constraints. I’ve used these patterns to predict intent from clickstream data.

<div class="profile-home__details" markdown="1">
<section markdown="1">

## Activity and Services

- PC Member of AAAI and IAAI
- Reviewer of KDD and IJCAI

</section>
<section markdown="1">

## Experience

- **Fidelity Investments** · Present<br>
  2023-Present, Vice President, Data Science<br>
  2020-2022, Principal Data Scientist<br>
  2018-2019, Senior Data Scientist
- **Philips Research North America** · 2016–2018<br>
  Research Scientist
- **University of Connecticut** · 2011–2016<br>
  Ph.D. in Computer Science & Engineering

</section>
</div>

## Skiing

I unlocked badges for skiing milestones in a single day.

<div id="ski-badges" style="display: flex; flex-wrap: wrap; align-items: center; gap: 1rem;">
  {% assign ski_everest = '/images/ski_everest.png' | relative_url %}
  {% assign ski_marathon = '/images/ski_marathon.png' | relative_url %}
  <a href="{{ ski_everest }}">
    <img src="{{ ski_everest }}" alt="View full-size Ski Everest badge" width="150" height="150" style="width: 150px; height: 150px; object-fit: contain;">
  </a>
  <a href="{{ ski_marathon }}">
    <img src="{{ ski_marathon }}" alt="View full-size Ski Marathon badge" width="150" height="150" style="width: 150px; height: 150px; object-fit: contain;">
  </a>
</div>

<dialog id="ski-badge-preview" aria-label="Enlarged skiing badge" style="max-width: 90vw;">
  <form method="dialog" style="text-align: right; margin-bottom: 0.5rem;">
    <button type="submit" autofocus>Close</button>
  </form>
  <img alt="" style="display: block; max-width: 100%; width: auto; max-height: 75vh; object-fit: contain;">
</dialog>

<script>
  (() => {
    const dialog = document.getElementById('ski-badge-preview');
    if (typeof dialog.showModal !== 'function') return;

    const preview = dialog.querySelector('img');
    document.querySelectorAll('#ski-badges a').forEach((badge) => {
      badge.addEventListener('click', (event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        preview.src = badge.href;
        preview.alt = badge.querySelector('img').alt.replace('View full-size ', '');
        dialog.showModal();
      });
    });
  })();
</script>
