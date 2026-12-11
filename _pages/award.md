---
layout: page
title: award
permalink: /award/
description: awards and honors received by the ASIR Group.
nav: true
nav_order: 5
---

<div class="row row-cols-1 row-cols-md-3">
  {% assign award_years = site.awards | sort: "year" | reverse %}
  {% for award_year in award_years %}
    <div class="col mb-4">
      <a href="{{ award_year.url | relative_url }}">
        <div class="card h-100 hoverable">
          <div class="card-body">
            <h2 class="card-title">{{ award_year.title }}</h2>
            <p class="card-text">{{ award_year.description }}</p>
          </div>
        </div>
      </a>
    </div>
  {% endfor %}
</div>
