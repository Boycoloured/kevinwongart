document.addEventListener('DOMContentLoaded', function() {
    var hashLinks = document.querySelectorAll("a[href^='#']");
    // Loop through the hash links
    for(var i = 0; i < hashLinks.length; i++)// Add a click event listener to each hash link
    hashLinks[i].addEventListener('click', function(event) {
        // Prevent the default behavior of clicking on hash links
        event.preventDefault();
        // Get the hash value from the link's href attribute
        var hash = this.getAttribute('href').substr(1);
        // Use the HTML5 history API to replace the hash with an empty string
        history.replaceState(null, null, window.location.pathname);
        // Scroll to the hash location on the page
        var target = document.getElementById(hash);
        if (target) target.scrollIntoView({
            behavior: 'smooth'
        });
    });
});

//# sourceMappingURL=eraser-project.58983e9e.js.map
