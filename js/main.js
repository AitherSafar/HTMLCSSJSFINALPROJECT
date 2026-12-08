const page = document.body.dataset.page;

//Metadata.
const pageMeta = {
    home: {
        title: "Home", //Home page.
        description: "Fruit by the Foot home page" //Home page description.
    },
    about: {
        title: "About Us", //About us.
        description: "About our company" //About us description.
    },
    shop: {
        title: "Shop Here", //Shop here.
        description: "Shop for fantastic fruity flavours here" //Shop here description.
    },
    contact: {
        title: "Contact Us", //Contact us.
        description: "Contact us here, fill out our form to join our updates list" //Contact us description.
    }
};

//Renders the metadata.
const meta = pageMeta[page];
renderHead(createMetadata(meta.title, meta.description, meta.robots));

//Renders the global header and footer.
render("#site-header", createHeader(page));
render("#site-footer", createFooter(siteName));

//Contact form.
const stayUpdatedForm = document.querySelector("#stay-updated-form"); //The form itself.
const userName = document.querySelector("#user-name"); //Name of the user.
const userEmail = document.querySelector("#user-email"); //User's email.
const userPhone = document.querySelector("#user-phone"); //User's phone number.
const extraInput = document.querySelector("#extra-input"); //Any extra things the user would like to say.
const charCount = document.querySelector(".count-line"); //Character count.
const formMessage = document.querySelector("#form-message"); //The form message.

extraInput.addEventListener("input", () => { //Listens for the character count to reach close to 200, and toggles the warning.
    const length = extraInput.value.length;
    charCount.textContent = length;

    charCount.classList.toggle("warning", length >= 190);
});

stayUpdatedForm.addEventListener("submit", (event) => { //Error checking for each text field.
    event.preventDefault();

    const name = userName.value.trim();
    const email = userEmail.value.trim();
    const phone = userPhone.value.trim();

    if (name === "") { //If the name is empty.
        formMessage.textContent = "Please enter your name before submitting.";
        formMessage.classList.add("error");
        return;
    }

    if (email === "") { //If the email is empty.
        formMessage.textContent = "Please enter your email before submitting.";
        formMessage.classList.add("error");
        return;
    }

    if (!email.includes("@")) { //If the email does not include an @sign.
        formMessage.textContent = "Please enter a valid email before submitting.";
        formMessage.classList.add("error");
        return;
    }

    if (phone === "") { //If the phone number is left empty
        formMessage.textContent = "Please enter your phone number before submitting.";
        formMessage.classList.add("error");
        return;
    }

    formMessage.classList.remove("error"); //Removes any errors.
    formMessage.textContent = "We'll make sure to keep you posted, " + name + "!"; //Lets the user know that their submission was an success, and that they will be kept up to date.

    stayUpdatedForm.reset(); //Resets the form, clearing the character count and any warnings.
    charCount.textContent = 0;
    charCount.classList.remove("warning");
});
