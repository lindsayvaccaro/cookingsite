// Set the date we're counting down to
var countDownDate = new Date("Nov 26, 2026 23:59:59").getTime();

// Update the count down every 1 second
var x = setInterval(function() {

  // Get today's date and time
  var now = new Date().getTime();
    
  // Find the distance between now and the count down date
  var distance = countDownDate - now;
    
  // Time calculations for days, hours, minutes and seconds
  var days = Math.floor(distance / (1000 * 60 * 60 * 24));
  var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  var seconds = Math.floor((distance % (1000 * 60)) / 1000);
    
  // Output the result in an html element
  document.getElementById("displaytimer").innerHTML = days + " days, " + hours + " hours, "
  + minutes + " minutes, " + seconds + " seconds, ";
    
  // If the count down is over, write some text 
  if (distance < 0) {
    clearInterval(x);
    document.getElementById("displaytimer").innerHTML = "EXPIRED";
  }
}, 1000);

	// Get today's date, pull out just the year, and drop it into the span
		const today = new Date();
		document.getElementById('year').textContent = today.getFullYear();

        window.onscroll = function() {scrollFunction()};

// When the user scrolls down 400px from the top of the document, show the button
window.onscroll = function() {scrollFunction()};

function scrollFunction() {
if (document.body.scrollTop > 400 || document.documentElement.scrollTop > 400) {
    document.getElementById("cornerbtn").style.display = "block";
} else {
    document.getElementById("cornerbtn").style.display = "none";
}
}

// When the user clicks on the button, scroll to the top of the document
function topFunction() {
document.body.scrollTop = 0;
document.documentElement.scrollTop = 0;
}


