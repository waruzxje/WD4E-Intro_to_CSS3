/* ============================================================
   Nguyen Hoai Nam - Web Design Portfolio
   Custom JavaScript: interactive gallery + manual carousel
   ============================================================ */

/* ---------- Interactive photo gallery ---------- */

/* upDate - runs when the mouse enters a thumbnail or the thumbnail
   receives keyboard focus. previewPic is the image that was triggered. */
function upDate(previewPic) {
  var preview = document.getElementById("gallery-preview");

  // Show the alt text of the image.
  preview.innerHTML = previewPic.alt;

  // Use the image as the background of the preview frame.
  preview.style.backgroundImage = "url('" + previewPic.src + "')";
}

/* undo - runs when the mouse leaves a thumbnail or it loses focus. */
function undo() {
  var preview = document.getElementById("gallery-preview");

  preview.style.backgroundImage = "url('')";
  preview.innerHTML = "Hover over an image below to display here.";
}

/* addTabIndex - runs when the page loads. Adds tabindex="0" to every
   thumbnail so keyboard users can tab through the gallery. */
function addTabIndex() {
  var thumbs = document.querySelectorAll(".thumbs img");

  for (var i = 0; i < thumbs.length; i++) {
    thumbs[i].setAttribute("tabindex", "0");
  }
}

window.addEventListener("load", addTabIndex);

/* ---------- Manual photo carousel (no auto-play) ---------- */
window.addEventListener("load", function () {
  var slides = [
    {
      src: "images/lake_view.jpg",
      alt: "A glimpse of a child running along a lake obscured by branches",
      caption: "A glimpse of a child running along the lake"
    },
    {
      src: "images/mist_over_huron_river.jpg",
      alt: "The mist rising over a river in the morning",
      caption: "Mist rising over the Huron River"
    },
    {
      src: "images/reflected_tree.jpg",
      alt: "Reflection of a lake and trees",
      caption: "Reflections on the water"
    },
    {
      src: "images/blooming_trees.jpg",
      alt: "Brown labradoodle sitting in front of white and purple blooming trees",
      caption: "Bacon in front of the blooming trees"
    }
  ];

  var index = 0;
  var image = document.getElementById("carousel-img");
  var caption = document.getElementById("carousel-caption");
  var status = document.getElementById("carousel-status");
  var prev = document.getElementById("prev-btn");
  var next = document.getElementById("next-btn");

  if (!image || !caption || !status || !prev || !next) {
    return;
  }

  function showSlide(newIndex) {
    index = (newIndex + slides.length) % slides.length;
    image.src = slides[index].src;
    image.alt = slides[index].alt;
    caption.innerHTML = slides[index].caption;
    status.innerHTML = "Photo " + (index + 1) + " of " + slides.length;
  }

  prev.addEventListener("click", function () {
    showSlide(index - 1);
  });

  next.addEventListener("click", function () {
    showSlide(index + 1);
  });

  showSlide(0);
});
