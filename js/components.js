//Name of the site.
const siteName = "Fruit by the Foot";

//Array for navigating the header.
const navLinks = [
    { label: "Home", href: "index.html", page: "home" }, //Home page.
    { label: "About Us", href: "about.html", page: "about" }, //About us page.
    { label: "Shop Here", href: "shop.html", page: "shop" }, //Shop here page.
    { label: "Contact Us", href: "contact.html", page: "contact" } //Contact us here page.
//The individual product pages will accessible from clicking one of 3 cards on the home page, and the shop page.
];

function escapeAttribute(text) {
    return String(text).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
}

//Global metadata.
function createMetadata(title, description, robots = "index, nofollow") {
    const fullTitle = `${title} | ${siteName}`;
    return `
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="robots" content="${escapeAttribute(robots)}">
    <meta name="description" content="${escapeAttribute(description)}">
    <title>${escapeAttribute(fullTitle)}</title>
  `;
}

//The global header component.
function createHeader(currentPage) {
    const links = navLinks
        .map((link) => {
            const current = link.page === currentPage ? 'aria-current="page"' : "";
            return `<li><a href="${link.href}" ${current}>${link.label}</a></li>`;
        })
        .join("");
    return `
      <a class="logo" href="index.html">
      <img src="img/logo.jpg" alt="Fruit by the Foot">
      </a>
      <nav>
        <menu>
          ${links}
        </menu>
      </nav>
    `;
}

//The global footer component.
function createFooter(name, year = new Date().getFullYear()) {
    return `
    <p>General Mills, Inc</p>
    <p>Minneapolis, MN 55426</p>
    <p>&copy; ${year} ${name}. All right reserved.</p>
  `;
}

//A HTML to page helper.
function render(selector, html) {
    const element = document.querySelector(selector);
    if (element === null) {
        console.log("Could not find " + selector + " on this page.");
        return;
    }
    element.innerHTML = html;
}

//Putting metadata above CSS and JS.
function renderHead(html) {
    document.head.insertAdjacentHTML("afterbegin", html);
}

