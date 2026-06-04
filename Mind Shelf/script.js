/* =====================================
LOGIN / LOGOUT
===================================== */

document.addEventListener("DOMContentLoaded", () => {

```
updateNavbar();

setupCategoryCards();

setupSearch();

loadBookmarksPage();

applyCategoryFilter();
```

});

function updateNavbar() {

```
const loginLink =
    document.getElementById("loginLink");

const logoutLink =
    document.getElementById("logoutLink");

const loggedIn =
    localStorage.getItem("loggedIn");

if (loggedIn === "true") {

    if (loginLink)
        loginLink.style.display = "none";

    if (logoutLink)
        logoutLink.style.display = "inline-block";

} else {

    if (loginLink)
        loginLink.style.display = "inline-block";

    if (logoutLink)
        logoutLink.style.display = "none";
}


if (logoutLink) {

    logoutLink.addEventListener("click", function (e) {

        e.preventDefault();

        logout();

    });

}
```

}

function login() {

```
const username =
    document.getElementById("username")?.value.trim();

const password =
    document.getElementById("password")?.value.trim();

const error =
    document.getElementById("error");

if (
    username === "admin" &&
    password === "1234"
) {

    localStorage.setItem(
        "loggedIn",
        "true"
    );

    alert("Login Successful!");

    window.location.href =
        "index.html";

} else {

    if (error) {

        error.innerText =
            "Invalid Username or Password";
    }
}
```

}

function logout() {

```
localStorage.removeItem(
    "loggedIn"
);

alert("Logged Out Successfully");

window.location.href =
    "index.html";
```

}

/* =====================================
CATEGORY CARDS
===================================== */

function setupCategoryCards() {

```
const cards =
    document.querySelectorAll(".category-card");

cards.forEach(card => {

    card.addEventListener("click", () => {

        const category =
            card.dataset.category;

        localStorage.setItem(
            "selectedCategory",
            category
        );

        window.location.href =
            "books.html";
    });

});
```

}

/* =====================================
CATEGORY FILTER
===================================== */

function applyCategoryFilter() {

```
const books =
    document.querySelectorAll(".book");

if (books.length === 0)
    return;

const selectedCategory =
    localStorage.getItem(
        "selectedCategory"
    );

if (!selectedCategory)
    return;

books.forEach(book => {

    const category =
        book.dataset.category || "";

    if (
        category.includes(
            selectedCategory
        )
    ) {

        book.style.display =
            "block";

    } else {

        book.style.display =
            "none";
    }

});

localStorage.removeItem(
    "selectedCategory"
);
```

}

/* =====================================
SEARCH
===================================== */

function setupSearch() {

```
const search =
    document.getElementById("search");

if (!search)
    return;

search.addEventListener(
    "keyup",
    () => {

        const value =
            search.value.toLowerCase();

        document
            .querySelectorAll(".book")
            .forEach(book => {

                const text =
                    book.innerText.toLowerCase();

                if (
                    text.includes(value)
                ) {

                    book.style.display =
                        "block";

                } else {

                    book.style.display =
                        "none";
                }

            });

    }
);
```

}

/* =====================================
BOOKMARKS
===================================== */

function bookmark(bookName) {

```
if (
    localStorage.getItem(
        "loggedIn"
    ) !== "true"
) {

    alert(
        "Please login first."
    );

    window.location.href =
        "login.html";

    return;
}

let bookmarks =
    JSON.parse(
        localStorage.getItem(
            "bookmarks"
        )
    ) || [];

if (
    bookmarks.includes(bookName)
) {

    alert(
        "Already bookmarked."
    );

    return;
}

bookmarks.push(bookName);

localStorage.setItem(
    "bookmarks",
    JSON.stringify(bookmarks)
);

alert(
    bookName +
    " added to bookmarks."
);
```

}

/* =====================================
LOAD BOOKMARK PAGE
===================================== */

function loadBookmarksPage() {

```
const container =
    document.getElementById(
        "bookmarkContainer"
    );

if (!container)
    return;

const bookmarks =
    JSON.parse(
        localStorage.getItem(
            "bookmarks"
        )
    ) || [];

if (
    bookmarks.length === 0
) {

    container.innerHTML =

        `<div class="empty-bookmarks">
            <h2>No Bookmarks Yet</h2>
            <p>Go to Books page and bookmark some books.</p>
        </div>`;

    return;
}

let html = "";

bookmarks.forEach(book => {

    html += `

    <div class="bookmark-item">

        <h3>${book}</h3>

        <button onclick="removeBookmark('${book}')">

            Remove

        </button>

    </div>

    `;
});

container.innerHTML = html;
```

}

/* =====================================
REMOVE BOOKMARK
===================================== */

function removeBookmark(bookName) {

```
let bookmarks =
    JSON.parse(
        localStorage.getItem(
            "bookmarks"
        )
    ) || [];

bookmarks =
    bookmarks.filter(
        book =>
        book !== bookName
    );

localStorage.setItem(
    "bookmarks",
    JSON.stringify(bookmarks)
);

location.reload();
```

}

/* =====================================
INITIALIZE STORAGE
===================================== */

if (
localStorage.getItem(
"bookmarks"
) === null
) {

```
localStorage.setItem(
    "bookmarks",
    JSON.stringify([])
);
```

}
