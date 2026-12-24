(() => {
  const NOTICES_URL = "https://jsonplaceholder.typicode.com/posts?_limit=5";

  const list = document.querySelector("[data-notices-list]");
  const status = document.querySelector("[data-notices-status]");

  // The API only has Latin sample text, so each post id gets an English title
  const englishTitles = {
    1: "Horizon College is organising a 48-hour hackathon",
    2: "Semester results will be published soon",
    3: "Exam forms are open for all programmes",
    4: "Library hours are extended during exams",
    5: "Apply now for merit scholarships",
  };

  const createNotice = ({ id, title }) => {
    const item = document.createElement("li");
    item.className = "notices__item";
    // Falls back to the API title. textContent stops it being read as HTML
    item.textContent = englishTitles[id] ?? title;
    return item;
  };

  const loadNotices = async () => {
    try {
      const response = await fetch(NOTICES_URL);

      // fetch only rejects on network errors, so check for 404/500 here
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      const posts = await response.json();
      list.append(...posts.map(createNotice));
      status.textContent = "";
    } catch (error) {
      console.error("Could not load notices:", error);
      status.textContent =
        "Notices could not be loaded. Check your connection and refresh the page.";
      status.classList.add("is-error");
    }
  };

  loadNotices();
})();
