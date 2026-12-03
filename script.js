// Main DOM elements
const videoGrid = document.getElementById("videoGrid");
const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const categoryButtons = document.querySelectorAll(".category");
const categoriesBar = document.getElementById("categoriesBar");
const sectionHeading = document.getElementById("sectionHeading");

const sidebar = document.getElementById("sidebar");
const mainContent = document.getElementById("mainContent");
const menuToggle = document.getElementById("menuToggle");
const homeLogo = document.getElementById("homeLogo");
const sideItems = document.querySelectorAll(".side-item");

const homeView = document.getElementById("homeView");
const watchView = document.getElementById("watchView");
const backHomeBtn = document.getElementById("backHomeBtn");

// Watch view elements
const videoPlayer = document.getElementById("videoPlayer");
const watchTitle = document.getElementById("watchTitle");
const watchChannelLogo = document.getElementById("watchChannelLogo");
const watchChannelName = document.getElementById("watchChannelName");
const watchSubCount = document.getElementById("watchSubCount");
const subscribeBtn = document.getElementById("subscribeBtn");
const likeBtn = document.getElementById("likeBtn");
const likeCount = document.getElementById("likeCount");
const saveBtn = document.getElementById("saveBtn");
const saveText = document.getElementById("saveText");
const shareBtn = document.getElementById("shareBtn");
const watchStats = document.getElementById("watchStats");
const watchDescription = document.getElementById("watchDescription");
const commentsHeading = document.getElementById("commentsHeading");
const commentForm = document.getElementById("commentForm");
const commentInput = document.getElementById("commentInput");
const commentsList = document.getElementById("commentsList");
const upNextList = document.getElementById("upNextList");

// Header dropdown & modal elements
const notifBtn = document.getElementById("notifBtn");
const notifDropdown = document.getElementById("notifDropdown");
const createBtn = document.getElementById("createBtn");
const uploadModal = document.getElementById("uploadModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const cancelModalBtn = document.getElementById("cancelModalBtn");
const uploadForm = document.getElementById("uploadForm");

// App state
let selectedCategory = "All";
let selectedSection = "home";
let currentVideoId = null;

// Load saved state from localStorage
function loadStorage(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
        return fallback;
    }
}

function saveStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
        // Ignore storage errors in restricted environments
    }
}

let likedIds = loadStorage("yt_liked", []);
let savedIds = loadStorage("yt_saved", []);
let historyIds = loadStorage("yt_history", []);
let subscribedChannels = loadStorage("yt_subs", ["Code Academy", "Gaming Zone"]);
let customVideos = loadStorage("yt_custom_videos", []);
let customComments = loadStorage("yt_custom_comments", {});

function getAllVideos() {
    return customVideos.concat(videos);
}

function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
}

function formatCount(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1).replace(/\.0$/, "") + "M";
    }
    if (num >= 1000) {
        return (num / 1000).toFixed(1).replace(/\.0$/, "") + "K";
    }
    return String(num);
}

// Render the grid of video cards
function displayVideos(videoList, emptyMessage) {
    videoGrid.innerHTML = "";

    if (videoList.length === 0) {
        videoGrid.innerHTML = `<p class="no-results">${escapeHtml(emptyMessage || "No videos found.")}</p>`;
        return;
    }

    videoList.forEach(function (video) {
        const card = document.createElement("article");
        card.className = "video-card";

        card.innerHTML = `
            <div class="thumbnail-box">
                <img class="thumbnail" src="${video.thumbnail}" alt="${escapeHtml(video.title)}">
                <span class="duration-badge">${escapeHtml(video.duration || "10:00")}</span>
            </div>

            <div class="video-info">
                <div class="channel-logo">${escapeHtml(video.channel.charAt(0).toUpperCase())}</div>
                <div>
                    <h3 class="video-title">${escapeHtml(video.title)}</h3>
                    <p class="channel-name">${escapeHtml(video.channel)}</p>
                    <p class="video-details">${escapeHtml(video.views)} • ${escapeHtml(video.time)}</p>
                </div>
            </div>
        `;

        card.addEventListener("click", function () {
            openWatchView(video.id);
        });

        videoGrid.appendChild(card);
    });
}

// Filter and show videos based on sidebar section, category, and search query
function updateFeed() {
    const searchText = searchInput.value.trim().toLowerCase();
    const allVideos = getAllVideos();
    let list = allVideos.slice();
    let emptyMessage = "No videos found.";

    // Show category chips only on Home
    if (selectedSection === "home") {
        categoriesBar.classList.remove("hidden");
        sectionHeading.classList.add("hidden");
    } else {
        categoriesBar.classList.add("hidden");
        sectionHeading.classList.remove("hidden");
    }

    if (selectedSection === "trending") {
        sectionHeading.textContent = "Trending";
        list.sort(function (a, b) {
            return (b.viewsCount || 0) - (a.viewsCount || 0);
        });
    } else if (selectedSection === "subscriptions") {
        sectionHeading.textContent = "Subscriptions";
        list = list.filter(function (video) {
            return subscribedChannels.includes(video.channel);
        });
        emptyMessage = "No videos from your subscribed channels yet.";
    } else if (selectedSection === "library") {
        sectionHeading.textContent = "Library (Saved Videos)";
        list = list.filter(function (video) {
            return savedIds.includes(video.id);
        });
        emptyMessage = "No saved videos yet. Open a video and click Save.";
    } else if (selectedSection === "history") {
        sectionHeading.textContent = "Watch History";
        list = historyIds
            .map(function (id) {
                return allVideos.find(function (v) {
                    return v.id === id;
                });
            })
            .filter(Boolean);
        emptyMessage = "Your watch history is empty.";
    } else if (selectedSection === "liked") {
        sectionHeading.textContent = "Liked Videos";
        list = list.filter(function (video) {
            return likedIds.includes(video.id);
        });
        emptyMessage = "No liked videos yet.";
    }

    if (selectedSection === "home" && selectedCategory !== "All") {
        list = list.filter(function (video) {
            return video.category === selectedCategory;
        });
    }

    if (searchText) {
        list = list.filter(function (video) {
            return (
                video.title.toLowerCase().includes(searchText) ||
                video.channel.toLowerCase().includes(searchText)
            );
        });
    }

    displayVideos(list, emptyMessage);
}

// Switch back to the Home / Feed view
function showHomeView() {
    videoPlayer.pause();
    watchView.classList.add("hidden");
    homeView.classList.remove("hidden");
    currentVideoId = null;
    updateFeed();
}

// Open the Watch view for a selected video
function openWatchView(videoId) {
    const allVideos = getAllVideos();
    const video = allVideos.find(function (v) {
        return v.id === videoId;
    });

    if (!video) {
        return;
    }

    currentVideoId = video.id;

    // Save to watch history (most recent first, no duplicates)
    historyIds = historyIds.filter(function (id) {
        return id !== video.id;
    });
    historyIds.unshift(video.id);
    saveStorage("yt_history", historyIds);

    homeView.classList.add("hidden");
    watchView.classList.remove("hidden");
    window.scrollTo(0, 0);

    videoPlayer.poster = video.thumbnail;
    videoPlayer.src = video.videoUrl;
    videoPlayer.load();

    watchTitle.textContent = video.title;
    watchChannelLogo.textContent = video.channel.charAt(0).toUpperCase();
    watchChannelName.textContent = video.channel;
    watchSubCount.textContent = (video.subscribers || "100K") + " subscribers";
    watchStats.textContent = `${video.views} • ${video.time}`;
    watchDescription.textContent = video.description || "No description provided.";

    updateWatchButtons(video);
    renderComments(video);
    renderUpNext(video.id);
}

function updateWatchButtons(video) {
    const isLiked = likedIds.includes(video.id);
    const isSaved = savedIds.includes(video.id);
    const isSubscribed = subscribedChannels.includes(video.channel);

    const displayLikes = (video.likes || 0) + (isLiked ? 1 : 0);
    likeCount.textContent = formatCount(displayLikes);
    likeBtn.classList.toggle("active-action", isLiked);

    saveText.textContent = isSaved ? "Saved" : "Save";
    saveBtn.classList.toggle("active-action", isSaved);

    subscribeBtn.textContent = isSubscribed ? "Subscribed" : "Subscribe";
    subscribeBtn.classList.toggle("subscribed", isSubscribed);
}

function getCommentsForVideo(video) {
    const baseComments = video.comments || [];
    const added = customComments[video.id] || [];
    return added.concat(baseComments);
}

function renderComments(video) {
    const allComments = getCommentsForVideo(video);
    commentsHeading.textContent = `Comments (${allComments.length})`;
    commentsList.innerHTML = "";

    if (allComments.length === 0) {
        commentsList.innerHTML = '<p class="channel-name">No comments yet. Be the first to comment!</p>';
        return;
    }

    allComments.forEach(function (comment) {
        const item = document.createElement("div");
        item.className = "comment-item";
        item.innerHTML = `
            <div class="comment-avatar">${escapeHtml(comment.author.charAt(0).toUpperCase())}</div>
            <div>
                <div class="comment-author">${escapeHtml(comment.author)} <span>${escapeHtml(comment.time)}</span></div>
                <div class="comment-text">${escapeHtml(comment.text)}</div>
            </div>
        `;
        commentsList.appendChild(item);
    });
}

function renderUpNext(activeId) {
    const otherVideos = getAllVideos().filter(function (v) {
        return v.id !== activeId;
    });

    upNextList.innerHTML = "";

    otherVideos.forEach(function (video) {
        const card = document.createElement("div");
        card.className = "up-next-card";
        card.innerHTML = `
            <div class="up-next-thumb-box">
                <img class="up-next-thumb" src="${video.thumbnail}" alt="${escapeHtml(video.title)}">
                <span class="duration-badge">${escapeHtml(video.duration || "10:00")}</span>
            </div>
            <div>
                <div class="up-next-title">${escapeHtml(video.title)}</div>
                <div class="up-next-meta">${escapeHtml(video.channel)}</div>
                <div class="up-next-meta">${escapeHtml(video.views)} • ${escapeHtml(video.time)}</div>
            </div>
        `;

        card.addEventListener("click", function () {
            openWatchView(video.id);
        });

        upNextList.appendChild(card);
    });
}

// Category filter buttons
categoryButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        selectedCategory = button.dataset.category;

        categoryButtons.forEach(function (btn) {
            btn.classList.remove("active-category");
        });
        button.classList.add("active-category");

        updateFeed();
    });
});

// Sidebar navigation
sideItems.forEach(function (item) {
    item.addEventListener("click", function (event) {
        event.preventDefault();
        selectedSection = item.dataset.section || "home";

        sideItems.forEach(function (el) {
            el.classList.remove("active");
        });
        item.classList.add("active");

        sidebar.classList.remove("mobile-open");
        showHomeView();
    });
});

// Sidebar collapse / mobile menu toggle
menuToggle.addEventListener("click", function () {
    if (window.innerWidth <= 800) {
        sidebar.classList.toggle("mobile-open");
    } else {
        sidebar.classList.toggle("collapsed");
        mainContent.classList.toggle("expanded");
    }
});

// Logo click returns to Home
homeLogo.addEventListener("click", function (event) {
    event.preventDefault();
    selectedSection = "home";
    selectedCategory = "All";
    searchInput.value = "";

    sideItems.forEach(function (el) {
        el.classList.toggle("active", el.dataset.section === "home");
    });

    categoryButtons.forEach(function (btn) {
        btn.classList.toggle("active-category", btn.dataset.category === "All");
    });

    showHomeView();
});

backHomeBtn.addEventListener("click", showHomeView);

// Search events
function handleSearch() {
    if (!watchView.classList.contains("hidden")) {
        showHomeView();
    } else {
        updateFeed();
    }
}

searchButton.addEventListener("click", handleSearch);
searchInput.addEventListener("keyup", function (event) {
    if (event.key === "Enter") {
        handleSearch();
    } else if (searchInput.value === "" && watchView.classList.contains("hidden")) {
        updateFeed();
    }
});

// Watch view interactions (Like, Save, Subscribe, Share, Comment)
likeBtn.addEventListener("click", function () {
    const video = getAllVideos().find(function (v) {
        return v.id === currentVideoId;
    });
    if (!video) {
        return;
    }

    if (likedIds.includes(video.id)) {
        likedIds = likedIds.filter(function (id) {
            return id !== video.id;
        });
    } else {
        likedIds.push(video.id);
    }

    saveStorage("yt_liked", likedIds);
    updateWatchButtons(video);
});

saveBtn.addEventListener("click", function () {
    const video = getAllVideos().find(function (v) {
        return v.id === currentVideoId;
    });
    if (!video) {
        return;
    }

    if (savedIds.includes(video.id)) {
        savedIds = savedIds.filter(function (id) {
            return id !== video.id;
        });
    } else {
        savedIds.push(video.id);
    }

    saveStorage("yt_saved", savedIds);
    updateWatchButtons(video);
});

subscribeBtn.addEventListener("click", function () {
    const video = getAllVideos().find(function (v) {
        return v.id === currentVideoId;
    });
    if (!video) {
        return;
    }

    if (subscribedChannels.includes(video.channel)) {
        subscribedChannels = subscribedChannels.filter(function (name) {
            return name !== video.channel;
        });
    } else {
        subscribedChannels.push(video.channel);
    }

    saveStorage("yt_subs", subscribedChannels);
    updateWatchButtons(video);
});

shareBtn.addEventListener("click", function () {
    const shareText = window.location.href;
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareText).catch(function () {});
    }
    shareBtn.textContent = "✓ Link copied";
    setTimeout(function () {
        shareBtn.textContent = "↗ Share";
    }, 1500);
});

commentForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const text = commentInput.value.trim();
    if (!text || !currentVideoId) {
        return;
    }

    const video = getAllVideos().find(function (v) {
        return v.id === currentVideoId;
    });
    if (!video) {
        return;
    }

    if (!customComments[video.id]) {
        customComments[video.id] = [];
    }

    customComments[video.id].unshift({
        author: "User",
        text: text,
        time: "Just now"
    });

    saveStorage("yt_custom_comments", customComments);
    commentInput.value = "";
    renderComments(video);
});

// Notification dropdown toggle
notifBtn.addEventListener("click", function (event) {
    event.stopPropagation();
    notifDropdown.classList.toggle("hidden");
});

document.addEventListener("click", function (event) {
    if (!notifDropdown.contains(event.target) && event.target !== notifBtn) {
        notifDropdown.classList.add("hidden");
    }
});

// Add video modal
function closeUploadModal() {
    uploadModal.classList.add("hidden");
    uploadForm.reset();
}

createBtn.addEventListener("click", function () {
    uploadModal.classList.remove("hidden");
});

closeModalBtn.addEventListener("click", closeUploadModal);
cancelModalBtn.addEventListener("click", closeUploadModal);

uploadModal.addEventListener("click", function (event) {
    if (event.target === uploadModal) {
        closeUploadModal();
    }
});

uploadForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const title = document.getElementById("newTitle").value.trim();
    const channel = document.getElementById("newChannel").value.trim();
    const category = document.getElementById("newCategory").value;
    const description = document.getElementById("newDescription").value.trim();

    if (!title || !channel) {
        return;
    }

    const newVideo = {
        id: Date.now(),
        title: title,
        channel: channel,
        subscribers: "12K",
        views: "1 view",
        viewsCount: 1,
        time: "Just now",
        duration: "05:30",
        likes: 0,
        category: category,
        thumbnail: "https://picsum.photos/seed/" + Date.now() + "/640/360",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
        description: description || "Uploaded by user.",
        comments: []
    };

    customVideos.unshift(newVideo);
    saveStorage("yt_custom_videos", customVideos);
    closeUploadModal();

    selectedSection = "home";
    sideItems.forEach(function (el) {
        el.classList.toggle("active", el.dataset.section === "home");
    });

    showHomeView();
});

// Initial load
updateFeed();
