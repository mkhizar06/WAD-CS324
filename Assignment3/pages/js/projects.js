
document.addEventListener("DOMContentLoaded", function () {


// 1. Dynamic Content Rendering (Array of Objects + DOM Manipulation):

// An array of objects representing the projects
let projects = [

    //Objects representing each project with its properties.

    {
        title: "10 Marla Luxury House",
        sector: "Road 3/1, Sector M",
        status: "Completed",
        description: " 10 Marla triple-storey house with modern elevation",
        photo: "../../assets/images/p5.jpeg",
        specification: " Marble flooring, wooden doors, imported fittings.",
        text: "Delivered on time and the quality is excellent."
    },

    {
        title: "5 Marla House",
        sector: "Sector A Urban Boulevard",
        status: "Completed",
        description: " 5 Marla triple-storey house with modern elevation",
        photo: "../../assets/images/p3.jpeg",
        specification: " Granite flooring, wooden doors, imported fittings.",
        text: "Regular Updates made the process stress free."
    },


    {
        title: "5 Marla Corner House",
        sector: "Sector H",
        status: "Completed",
        description: " 5 Marla triple-storey house with modern elevation",
        photo: "../../assets/images/p4.jpeg",
        specification: " Corner-facing design, spacious lounge, modern finishes and car parking.",
        text: "Great attention to detail and quality of work."
    },

    {
        title: "8 Marla Modern House",
        sector: "Sector N",
        status: "Completed",
        description: " 8 Marla triple-storey house with modern elevation",
        photo: "../../assets/images/p1.jpeg",
        specification: " 8 Marla triple-storey house with modern elevation, spacious rooms and modern finishes.",
        text: "Very professional team, highly recommended."
    },


];

// We have stored the section element where the projects will be stored in a variable to reference
// it later in the code.
const projectStoring = document.querySelector("section[aria-label='Projects']");


// Loop will run through each object in projects array and create the HTML structure for each project card dynamically.
projects.forEach((project) => {

        // create an article tag to represent each project card like in projects.html
        const article = document.createElement("article");
        article.classList.add("project");
        article.dataset.sector = project.sector;

        // create h3 like in projects.html and then add project title in it.
        const h3 = document.createElement("h3");
        h3.textContent = project.title;
        article.appendChild(h3);  // this creates the h3 inside the article tag as a child

        // create p tag like in projects.html and then add project description in it.
        const p = document.createElement("p");

        // create a span tag to represent the status of the project like in projects.html and then add project status in it.
        const status = document.createElement("span");
        status.classList.add("badge");
        status.textContent = project.status;
        p.appendChild(status);
        article.appendChild(p);

        // create a div tag to represent the body of the project card like in projects.html
        const div = document.createElement("div");
        div.classList.add("body");

        // create another div tag to represent the photo of the project card like in projects.html
        const divPhoto = document.createElement("div");
        divPhoto.classList.add("thumbs");
        const span = document.createElement("span");
        // create an img tag to represent the photo of the project card like in projects.html
        const img = document.createElement("img");
        img.dataset.src = project.photo; //Lazy Loading 
        img.dataset.alt = project.title;
        img.classList.add("lazy");
        // append the img to the span and then append the span to the divPhoto
        span.appendChild(img);
        divPhoto.appendChild(span);
        // append the divPhoto to the div
        div.appendChild(divPhoto);

        // create a p tag to represent the description of the project.
        const description = document.createElement("p");
        description.textContent = project.description;
        div.appendChild(description);

        // create a p tag to represent the specification of the project.
        const specification = document.createElement("p");
        const strong = document.createElement("strong");
        strong.textContent = "Specification: ";
        specification.appendChild(strong);
        specification.appendChild(document.createTextNode(project.specification));
        div.appendChild(specification);

        // create a blockquote tag to represent the text of the project.
        const blockquote = document.createElement("blockquote");
        blockquote.textContent = project.text;
        div.appendChild(blockquote);

        // append the div that contains all about project (body) to the article
        article.appendChild(div);

        // now append everything to the section that we have stored in the variable projectStoring
        projectStoring.appendChild(article);
    }
); // closing of the forEach loop

    // 3. Image Lazy Loading
    // Load project images when they are in the visible screen area.
    function LazyLoad() 
    {
        const images = document.querySelectorAll("img.lazy");

        for(let img of images)
        {
            if(img.offsetTop < window.innerHeight + window.pageYOffset)
            {
                img.src = img.dataset.src;
                img.alt = img.dataset.alt;
                img.classList.remove("lazy");
            }
        }
    }

    document.addEventListener("scroll", LazyLoad);
    window.addEventListener("resize", LazyLoad);
    window.addEventListener("orientationchange", LazyLoad);

    //Checks th images on page load
    LazyLoad();


});
