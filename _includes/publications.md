<section class="research" id="publications" aria-labelledby="publications-title">
  <div class="section-heading">
    <h2 id="publications-title">Selected <i>publications</i></h2>
    <a class="text-link" href="{{ site.google_scholar }}">Full list <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 13 10-10M4 3h9v9"/></svg></a>
  </div>
  {% assign selected_papers = site.data.publications.main | where: "selected", true %}
  {% capture corresponding_mark %}<span class="corresponding-mark">✉︎</span>{% endcapture %}
  <p class="section-description">* Equal contribution. {{ corresponding_mark }} Corresponding author.</p>
  {% assign years = selected_papers | group_by: "year" %}
  <div class="publication-list">
    {% for year in years %}
    {% assign paper_year = year.name | append: "" %}
    <div class="publication-group">
      <span class="paper-year" id="year-{{ paper_year }}">{{ paper_year }}</span>
      <ol aria-labelledby="year-{{ paper_year }}">
        {% for paper in year.items %}
        <li class="publication" data-year="{{ paper_year }}">
          <div class="paper-image">
            <img src="{{ paper.image | relative_url }}" alt="Research overview for {{ paper.title | escape }}" loading="lazy" width="{{ paper.image_width | default: 640 }}" height="{{ paper.image_height | default: 360 }}">
          </div>
          <div class="paper-copy">
            <p class="paper-venue">{{ paper.conference_short | remove: paper_year | strip | replace: "  ", " " }}</p>
            <h3>{{ paper.title | escape }}</h3>
            <p class="paper-authors">{{ paper.authors | replace: ' ✉️', corresponding_mark }}</p>
            <div class="paper-links">
              {% if paper.pdf %}<a href="{{ paper.pdf }}">Paper</a>{% endif %}
              {% if paper.page %}<a href="{{ paper.page }}">Project Page</a>{% endif %}
              {% if paper.notes %}<span class="paper-note">{{ paper.notes }}</span>{% endif %}
            </div>
          </div>
        </li>
        {% endfor %}
      </ol>
    </div>
    {% endfor %}
  </div>
</section>

<dialog id="gallery" aria-labelledby="gallery-title">
  <div class="gallery-content">
    <div class="gallery-bar">
      <button type="button" data-step="-1" aria-label="Previous figure"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12H3m8-8-8 8 8 8"/></svg></button>
      <span class="gallery-index"></span>
      <button type="button" data-step="1" aria-label="Next figure"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h18m-8-8 8 8-8 8"/></svg></button>
      <button type="button" class="zoom-figure" aria-label="Zoom in" aria-controls="figure-window"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10h6"/><path class="plus" d="M10 7v6"/></svg></button>
      <button type="button" class="close-gallery" autofocus aria-label="Close figure"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M5 19 19 5"/></svg></button>
    </div>
    <div id="figure-window"><img alt=""></div>
    <div class="gallery-caption" aria-live="polite">
      <p class="paper-venue"></p>
      <h3 id="gallery-title"></h3>
      <div class="paper-links"></div>
    </div>
  </div>
</dialog>
