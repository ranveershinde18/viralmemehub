
const memes = [
  {
    id: 1,
    title: "College Life 😂",
    category: "Student",
    description: "Relatable college moments",
    image: "assets/college.jpg"
  },
  {
    id: 2,
    title: "Marathi Comedy 🤣",
    category: "Marathi",
    description: "Funny Marathi moments",
    image: "assets/marathi.jpg"
  },
  {
    id: 3,
    title: "Hindi Funny Meme",
    category: "Hindi",
    description: "Daily dose of laughter",
    image: "assets/hindi.jpg"
  },
  {
    id: 4,
    title: "Funny Reaction",
    category: "Funny",
    description: "Funny reaction meme",
    image: "assets/funny.jpg"
  }
];

const grid = document.getElementById("memeGrid");
const search = document.getElementById("searchInput");
const count = document.getElementById("memeCount");
const empty = document.getElementById("emptyMessage");

let selectedCategory = "All";

function renderMemes() {
  const query = search.value.toLowerCase();

  const filtered = memes.filter(meme => {
    const matchesCategory =
      selectedCategory === "All" ||
      meme.category === selectedCategory;

    const matchesSearch =
      meme.title.toLowerCase().includes(query) ||
      meme.category.toLowerCase().includes(query) ||
      meme.description.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  grid.innerHTML = "";
  count.textContent = filtered.length + " Memes";
  empty.hidden = filtered.length !== 0;

  filtered.forEach(meme => {
    const card = document.createElement("article");
    card.className = "meme-card";

    const img = document.createElement("img");
    img.className = "meme-image";
    img.src = meme.image;
    img.alt = meme.title;
    img.loading = "lazy";

    img.onerror = () => {
      const placeholder = document.createElement("div");
      placeholder.className = "meme-placeholder";
      placeholder.textContent = "😂";
      img.replaceWith(placeholder);
    };

    const info = document.createElement("div");
    info.className = "meme-info";

    const heading = document.createElement("h3");
    heading.textContent = meme.title;

    const description = document.createElement("p");
    description.textContent =
      meme.category + " • " + meme.description;

    const actions = document.createElement("div");
    actions.className = "actions";

    const download = document.createElement("a");
    download.href = meme.image;
    download.download = meme.image.split("/").pop();
    download.textContent = "⬇ Download";

    download.addEventListener("click", event => {
      if (!img.complete || img.naturalWidth === 0) {
        event.preventDefault();
        alert("Meme image is not uploaded yet!");
      }
    });

    const share = document.createElement("button");
    share.className = "share";
    share.textContent = "↗ Share";

    share.addEventListener("click", async () => {
      const url = new URL(meme.image, location.href).href;

      try {
        if (navigator.share) {
          await navigator.share({
            title: meme.title,
            text: "Check out this meme!",
            url: url
          });
        } else {
          await navigator.clipboard.writeText(url);
          alert("Meme link copied!");
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          alert("Could not share this meme.");
        }
      }
    });

    actions.append(download, share);
    info.append(heading, description, actions);
    card.append(img, info);
    grid.append(card);
  });
}

document.querySelectorAll(".categories button")
  .forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".categories button")
        .forEach(item => item.classList.remove("active"));

      button.classList.add("active");
      selectedCategory = button.dataset.category;
      renderMemes();
    });
  });

search.addEventListener("input", renderMemes);

document.getElementById("themeBtn")
  .addEventListener("click", () => {
    document.body.classList.toggle("light");

    document.getElementById("themeBtn").textContent =
      document.body.classList.contains("light")
        ? "🌙" : "☀️";
  });

renderMemes();
