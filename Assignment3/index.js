
// 2. Reusable Dynamic Navbar & Footer (Mobile-Responsive):

document.addEventListener("DOMContentLoaded", function() {

    // Load the header HTML files into the placeholders of header
    const headerPlaceHolder = document.getElementById("header-placeholder");


    // Get the root path from the our defined data attribute.
    const root = document.body.dataset.root; 

    // create header element and add inner-header (all items of nav bar) div to it
    const header = document.createElement("header");
    header.classList.add("site-header");
    const div = document.createElement("div");

    // div contains inner header.
    div.classList.add("header-inner");
    header.appendChild(div);

    // create the logo link.
    const logo = document.createElement("a");
    logo.classList.add("brand");
    logo.href = root + "index.html"; // this makes logo clickable and redirects to home page.

    //create the logo image and append it to the logo link.
    const img = document.createElement("img");
    img.src = root + "assets/images/logo.jpg";
    img.alt = "Khizar Real Estate & Builders Logo";
    logo.appendChild(img);
    div.appendChild(logo);

    // hamburger menu button for mobile responsive design.
    const menuButton = document.createElement("button");

    menuButton.type = "button";
    menuButton.classList.add("menu-toggle");
    menuButton.textContent = "\u2630"; // code character for hamburger menu
    menuButton.setAttribute("aria-label", "Open navigation");
    menuButton.setAttribute("aria-expanded", "false");
    div.appendChild(menuButton);



    // Create the navigation tag/eleemnt.
    const nav = document.createElement("nav");
    nav.setAttribute("aria-label", "Main navigation");
    nav.classList.add("site-nav");

    // Create the unordered list
    const listnav = document.createElement("ul");


    // Store the list items objects and their links in array.
    //This creates dynamic navigation bar (list).
    const navlistItems = [
        { 
            text: "Home", 
            href: root + "index.html"  // places value in bodey data-root attribute to be used in JS for root path.
        },

        { 
            text: "About", 
            href: root + "pages/html/about.html" 
        },

        { 
            text: "Services",
            href: root + "pages/html/services.html"

        },
        
        { 
            text: "Projects", 
            href: root + "pages/html/projects.html" 
        },
        
        { 
            text: "Contact", 
            href: root + "pages/html/contact.html" 
        },

        {
            text: "Process",
            href: root + "pages/html/process.html"
        }
    ];


    // Loop through the navlistItems array and create list items and links.
    navlistItems.forEach((item) => {

    // Create a list item
    const li = document.createElement("li");

    // Create a link
    const link = document.createElement("a");

    // Set the link destination and visible text
    link.href = item.href;
    link.textContent = item.text;

    // Connect the elements
    li.appendChild(link);
    listnav.appendChild(li);

}); // End of forEach loop


    // Append the list to the navigation element
    nav.appendChild(listnav);
    
    // Append the navigation to the header inner div
    div.appendChild(nav);

    // Append the header to the header placeholder
    headerPlaceHolder.appendChild(header);

    // FOOTER STARTS HERE
    // Load the footer placeholder into the footer placeholder of the index.html file.
    const footerPlaceholder = document.getElementById("footer-placeholder");

    // Create the footer element
    const footer = document.createElement("footer");

    // Create the inner footer container
    const divfooter = document.createElement("div");
    divfooter.classList.add("footer-inner");

    // Append the inner footer to the footer
    footer.appendChild(divfooter);


    // Create the address element
    const address = document.createElement("address");

    // Location
    const location = document.createElement("strong");
    location.textContent = "Location: ";

    address.appendChild(location);
    address.appendChild(document.createTextNode("Bahria Enclave, Islamabad"));
    address.appendChild(document.createElement("br"));

    // Phone
    const phone = document.createElement("strong");
    phone.textContent = "Phone: ";

    const phoneLink = document.createElement("a");
    phoneLink.href = "tel:+92 332 78600000";
    phoneLink.textContent = "+92 332 7860000";

    address.appendChild(phone);
    address.appendChild(phoneLink);
    address.appendChild(document.createElement("br"));

    // Email
    const email = document.createElement("strong");
    email.textContent = "Email: ";

    const emailLink = document.createElement("a");
    emailLink.href = "mailto:info@khizarbuilders.pk";
    emailLink.textContent = "info@khizarbuilders.pk";

    address.appendChild(email);
    address.appendChild(emailLink);

    // Add address to the footer container
    divfooter.appendChild(address);


    // Create the footer logo
    const footerLogo = document.createElement("img");

    footerLogo.src = root + "assets/images/logo.jpg";
    footerLogo.alt = "Khizar Real Estate & Builders";

    // Add the logo to the footer container
    divfooter.appendChild(footerLogo);


    // Create FBR registration text
    const fbrtext = document.createElement("p");

    fbrtext.classList.add("fbr");
    fbrtext.textContent = "FBR Registered";

    // Add FBR text to the footer
    divfooter.appendChild(fbrtext);

    footerPlaceholder.appendChild(footer);



    // Toggling the mobile navigation menu
    menuButton.addEventListener("click", ()=> {
        nav.classList.toggle("open");

        const isOpen = nav.classList.contains("open");

        menuButton.setAttribute("aria-expanded", isOpen);

        if (isOpen) 
        {
            menuButton.setAttribute("aria-label", "Close navigation");
        } 
        else 
        {
            menuButton.setAttribute("aria-label", "Open navigation");
        }
    });


});