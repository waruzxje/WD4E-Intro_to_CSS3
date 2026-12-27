/* upDate - runs when the mouse enters a gallery image.
   previewPic is the image element that was hovered over. */
function upDate(previewPic) {
  // The div that shows the preview and the text.
  var imageDiv = document.getElementById("image");

  // Set the background image of the div to the source of the hovered image.
  imageDiv.style.backgroundImage = "url('" + previewPic.src + "')";

  // Show the alt text of the hovered image inside the div.
  imageDiv.innerHTML = previewPic.alt;
}

/* undo - runs when the mouse leaves the image.
   Put the preview div back to its original state. */
function undo() {
  var imageDiv = document.getElementById("image");

  // Remove the background image.
  imageDiv.style.backgroundImage = "url('')";

  // Restore the original text.
  imageDiv.innerHTML = "Hover over an image below to display here.";
}
