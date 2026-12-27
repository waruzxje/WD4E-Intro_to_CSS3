/* addTabIndex - adds a tabindex attribute to every gallery image so
   keyboard users can reach them with the Tab key. Runs when the page loads. */
function addTabIndex() {
  console.log("addTabIndex has been called");

  // Find every image inside the gallery.
  var images = document.querySelectorAll(".gallery img");

  // Loop through the images and add the tabindex attribute to each one.
  for (var i = 0; i < images.length; i++) {
    images[i].setAttribute("tabindex", "0");
    console.log("tabindex added to image " + i);
  }
}

/* upDate - runs when the mouse enters an image, or when an image gets
   keyboard focus. previewPic is the image element that was triggered. */
function upDate(previewPic) {
  console.log("upDate called for: " + previewPic.alt);

  // The div that shows the preview image and the text.
  var imageDiv = document.getElementById("image");

  // Set the background image of the div to the source of the image.
  imageDiv.style.backgroundImage = "url('" + previewPic.src + "')";

  // Show the alt text of the image inside the div.
  imageDiv.innerHTML = previewPic.alt;
}

/* undo - runs when the mouse leaves an image, or when an image loses
   keyboard focus. Put the preview div back to its original state. */
function undo() {
  var imageDiv = document.getElementById("image");

  // Remove the background image.
  imageDiv.style.backgroundImage = "url('')";

  // Restore the original text.
  imageDiv.innerHTML = "Hover over an image below to display here.";
}
