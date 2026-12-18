---
layout: homepage
---

<div class="front" id="bio">
  <section class="cover" id="about" aria-labelledby="profile-title">
    <div class="profile-copy">
      <h1 id="profile-title">{{ site.title | split: " " | first }} <i>{{ site.title | split: " " | last }}</i></h1>
      <div class="profile-links">
        <a href="mailto:{{ site.email }}">
          <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4.5" width="20" height="15" rx="2"/><path d="m3 6 9 7 9-7"/></svg>Email
        </a>
        <a href="{{ site.google_scholar }}">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m1 9 11-5 11 5-11 5zM5 11v6q7 5 14 0v-6m3-1.5V16"/></svg>Google Scholar
        </a>
        <a href="{{ site.cv_link | relative_url }}">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 2h9l5 5v15H5zM14 2v6h5M9 12h6m-6 4h6"/></svg>CV
        </a>
        <a href="{{ site.github_link }}">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" stroke="none" d="M12 .8a11.5 11.5 0 0 0-3.64 22.41c.58.11.79-.25.79-.55v-2.14c-3.2.7-3.88-1.36-3.88-1.36-.52-1.34-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.02 1.76 2.68 1.25 3.34.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11.1 11.1 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.24 2.76.12 3.05a4.47 4.47 0 0 1 1.18 3.09c0 4.42-2.69 5.4-5.26 5.68.42.36.78 1.06.78 2.14v3.15c0 .3.21.67.79.55A11.5 11.5 0 0 0 12 .8Z"/></svg>GitHub
        </a>
      </div>
    </div>
    <figure class="artwork">
      <img src="{{ '/assets/img/monet-impression-sunrise.jpg' | relative_url }}" alt="A red sun reflected in the water beside boats in Le Havre harbour" width="1455" height="1098">
      <figcaption><a href="https://www.marmottan.fr/notice/4014/">Claude Monet, <cite lang="fr">Impression, soleil levant</cite>, 1872</a></figcaption>
    </figure>
  </section>

  <div class="introduction">
    <section class="bio" aria-label="Bio">
      <div class="opening">
        <img class="portrait" src="{{ site.avatar | relative_url }}" alt="{{ site.title }}" width="2540" height="3265" fetchpriority="high">
        <p>My research focuses on <i>neural rendering</i> and <i>spatial intelligence</i>.</p>
      </div>
      <div class="bio-copy">
        <p>I received my Ph.D. from the Max Planck Institute for Informatics, advised by <a href="https://people.mpi-inf.mpg.de/~karol/">Prof. Karol Myszkowski</a> and <a href="https://people.mpi-inf.mpg.de/~hpseidel/">Prof. Hans-Peter Seidel</a>. I also worked closely with <a href="https://ana-serrano.github.io/">Prof. Ana Serrano</a> and <a href="https://people.mpi-inf.mpg.de/~tleimkue/">Prof. Thomas Leimkühler</a>. My Ph.D. thesis received an <a class="award" href="https://www.eg.org/wp/eurographics-awards-programme/phd-award/#:~:text=Chao%20Wang">Honorable Mention for the Eurographics PhD Award 2026</a>.</p>
        <p>I received my M.S. in Computer Engineering from Peking University in 2020, advised by <a href="https://www.ece.pku.edu.cn/info/1046/2147.htm">Prof. Ronggang Wang</a>, and my B.S. in Information Engineering from the University of Electronic Science and Technology of China in 2017.</p>
        <p>I was a Research Scientist Intern at Adobe’s Next Cam Lab, working with <a href="https://graphics.stanford.edu/~levoy/">Prof. Marc Levoy</a> and <a href="https://ceciliavision.github.io/">Dr. Cecilia Zhang</a>. Previously, I interned as an Algorithm Research Scientist at Tencent Robotics X Lab, mentored by <a href="https://ygling2008.github.io/">Dr. Yonggen Ling</a>, and was a research assistant at the <a href="https://ucalgary.ca/labs/spatial-intelligence/home">Spatial Intelligence Lab, University of Calgary</a>, advised by <a href="https://profiles.ucalgary.ca/ruisheng-wang">Prof. Ruisheng Wang</a>.</p>
      </div>
    </section>
    {% include news.html %}
  </div>
</div>

<div class="catalogue">
  {% include publications.md %}
  {% include activities.html %}
  {% include visitors.html %}
  <a class="back-top" href="#bio">Back to top <svg viewBox="0 0 18 18" aria-hidden="true"><path d="M9 16V2m-6 6 6-6 6 6"/></svg></a>
</div>
