const stats = {
  paragraphs: {
    p1: 0,
  },
  links: {
    "/dolor.html": 0,
  },
};

/* tutaj umieść swój kod */
const pEl = document.querySelectorAll("p.text");

const handleParagraphClick = function (e) {
  const paragraph = e.currentTarget;
  const id = paragraph.dataset.id;
  if(stats.paragraphs[id]) {
    stats.paragraphs[id]++;
  } else {
    stats.paragraphs[id] = 1;
  }
  console.log(e.target);
  console.log(e.currentTarget);
  const link = e.target.closest("a.link");
  if (link) {
    e.preventDefault();
    const getLink = link.getAttribute("href");
    if (stats.links[getLink]) {
      stats.links[getLink]++;
    } else {
      stats.links[getLink] = 1;
    }
  }
};

pEl.forEach(function (item) {
  item.addEventListener("click", handleParagraphClick);
});

/* nie modyfikuj kodu poniżej, ale przeanalizuj go */

const statsElement = document.querySelector(".stats");
const fireCustomEvent = function (element, name) {
  console.log(element, "=>", name);

  const event = new CustomEvent(name, {
    bubbles: true,
  });

  element.dispatchEvent(event);
};

const renderStats = function (data, element) {
  let html = "";
  for (let elementType in data) {
    html += "<ul>";

    for (let key in data[elementType]) {
      html += "<li>";
      html += key + " -> " + data[elementType][key];
      html += "</li>";
    }

    html += "</ul>";
  }

  element.innerHTML = html;
};

document.addEventListener("click", function (e) {
  const tagName = e.target.tagName;
  if (tagName.includes("P") || tagName.includes("A")) {
    fireCustomEvent(statsElement, "render");
  }
});
statsElement.addEventListener(
  "render",
  renderStats.bind(this, stats, statsElement),
);
document.addEventListener(
  "DOMContentLoaded",
  fireCustomEvent.bind(null, statsElement, "render"),
);
