const currentUser = JSON.parse(localStorage.getItem("currentUser"));
const params = new URLSearchParams(window.location.search);
const storyId = params.get("id");
const story = getStoryById(storyId);

if(!story) {
  document.body.innerHTML = "<p class='text-center mt-10'>Truyện không tồn tại.</p>";
  throw "No story";
}

// Fill info
document.getElementById("cover").src = story.cover;
document.getElementById("title").textContent = story.title;
document.getElementById("author").textContent = "Đang Cập Nhật";
document.getElementById("status").textContent = "Đang Cập Nhật";
document.getElementById("likes").textContent = Math.floor(Math.random()*1000);
document.getElementById("followCount").textContent = Math.floor(Math.random()*10000);
document.getElementById("views").textContent = Math.floor(Math.random()*1000000);
document.getElementById("description").textContent = story.description;

// Genres
const genresContainer = document.getElementById("genres");
story.genre.forEach(g=>{
  const span = document.createElement("span");
  span.textContent = g;
  span.className="bg-gray-800 text-yellow-300 px-2 py-1 rounded text-sm";
  genresContainer.appendChild(span);
});

// Buttons
const followBtn = document.getElementById("followBtn");
const likeBtn = document.getElementById("likeBtn");

function isFollowed(){ return currentUser?.follow?.includes(story.id); }
function toggleFollow(){
  if(!currentUser) return alert("Vui lòng đăng nhập!");
  if(isFollowed()){
    currentUser.follow = currentUser.follow.filter(id=>id!==story.id);
  } else currentUser.follow.push(story.id);
  let users = JSON.parse(localStorage.getItem("users")) || [];
  const idx = users.findIndex(u=>u.email===currentUser.email);
  if(idx>=0) users[idx]=currentUser;
  localStorage.setItem("users", JSON.stringify(users));
  localStorage.setItem("currentUser", JSON.stringify(currentUser));
  updateFollowBtn();
}

function updateFollowBtn(){
  followBtn.textContent = isFollowed() ? "❤️ Đã theo dõi" : "❤️ Theo dõi";
}

followBtn.addEventListener("click", toggleFollow);
updateFollowBtn();

likeBtn.addEventListener("click", ()=>{
  alert("Cảm ơn bạn đã thích truyện!");
});

document.getElementById("readBtn").addEventListener("click", ()=>{
  const chapters = document.querySelectorAll("#chapterList div");
  if(chapters.length>0) chapters[0].scrollIntoView({behavior:"smooth"});
});

// Chapter list
const chapterList = document.getElementById("chapterList");
for(let i=1;i<=20;i++){
  const div = document.createElement("div");
  div.className="flex justify-between border-b border-gray-700 px-2 py-1 hover:bg-gray-800 cursor-pointer";
  div.innerHTML=`<span>Chương ${i}</span><span>${new Date(2025,9,28-i).toLocaleDateString()}</span>`;
  chapterList.appendChild(div);
}
