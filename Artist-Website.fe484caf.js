document.addEventListener('DOMContentLoaded', function() {
    fetch('index.html').then((response)=>response.text()).then((html)=>{
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');
        const masterList = doc.querySelector('#parentHeader');
        if (masterList) {
            // Find all elements with id containing "listPlaceholder"
            const placeholders = document.querySelectorAll('[id*="headerPlaceholder"]');
            placeholders.forEach((placeholder)=>{
                // Clear existing content
                placeholder.innerHTML = '';
                // Append a clone of the master list (including the <ul> tag)
                placeholder.appendChild(masterList.cloneNode(true));
                placeholder.querySelector('ul').removeAttribute('id');
            });
        }
    }).catch((error)=>console.error('Error loading master list:', error));
});

//# sourceMappingURL=Artist-Website.fe484caf.js.map
