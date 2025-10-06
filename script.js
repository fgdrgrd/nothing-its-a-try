const uploadBtn = document.getElementById("uploadBtn");
const uploadModal = document.getElementById("uploadModal");
const closeModal = document.getElementById("closeModal");
const publishBtn = document.getElementById("publishBtn");
const videoList = document.getElementById("video-list");
const searchInput = document.getElementById("search");
const searchBtn = document.getElementById("searchBtn");

let videos = JSON.parse(localStorage.getItem("gubbutube_videos")) || [];

// Show Upload Modal
uploadBtn.onclick = () => uploadModal.style.display = "flex";
closeModal.onclick = () => uploadModal.style.display = "none";

// Publish Video
publishBtn.onclick = () => {
  let title = document.getElementById("videoTitle").value;
  let url = document.getElementById("videoURL").value;
  let desc = document.getElementById("videoDesc").value;

  if (!title || !url) return alert("Please fill all fields!");

  // Convert YouTube URL to embed if needed
  if (url.includes("youtube.com/watch?v=")) {
    const videoId = url.split("v=")[1].split("&")[0];
    url = `https://www.youtube.com/embed/${videoId}`;
  }

  // Check if URL ends with mp4 (optional)
  if (url.endsWith(".mp4") || url.includes("youtu")) {
    videos.push({ title, url, desc, likes: 0 });
    localStorage.setItem("gubbutube_videos", JSON.stringify(videos));
    uploadModal.style.display = "none";
    displayVideos(videos);
  } else {
    alert("Invalid video URL! Use YouTube or direct MP4 link.");
  }
};

// Display Videos
function displayVideos(videoArray) {
  videoList.innerHTML = "";
  videoArray.forEach((vid, i) => {
    const div = document.createElement("div");
    div.classList.add("video-card");

    // Check if URL is MP4 or YouTube
    if (vid.url.endsWith(".mp4")) {
      div.innerHTML = `
        <video controls>
          <source src="${vid.url}" type="video/mp4">
          Your browser does not support HTML5 video.
        </video>
        <h3>${vid.title}</h3>
        <p>${vid.desc}</p>
        <button onclick="likeVideo(${i})">👍 ${vid.likes}</button>
      `;
    } else {
      div.innerHTML = `
        <iframe src="${vid.url}" frameborder="0" allowfullscreen></iframe>
        <h3>${vid.title}</h3>
        <p>${vid.desc}</p>
        <button onclick="likeVideo(${i})">👍 ${vid.likes}</button>
      `;
    }

    videoList.appendChild(div);
  });
}

// Like Function
function likeVideo(i) {
  videos[i].likes++;
  localStorage.setItem("gubbutube_videos", JSON.stringify(videos));
  displayVideos(videos);
}

// Search
searchBtn.onclick = () => {
  const term = searchInput.value.toLowerCase();
  const filtered = videos.filter(v => v.title.toLowerCase().includes(term));
  displayVideos(filtered);
};

// Initial load
displayVideos(videos);
