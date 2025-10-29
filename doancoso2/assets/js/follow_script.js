const currentUserFollow = JSON.parse(localStorage.getItem("currentUser"));
const followStoriesContainer = document.getElementById("followStoriesContainer");

function renderFollowStories(){
  followStoriesContainer.innerHTML='';
  if(!currentUserFollow?.follow?.length){
    followStoriesContainer.innerHTML='<p class="text-gray-500 col-span-full text-center">Bạn chưa theo dõi truyện nào.</p>';
    return;
  }
  currentUserFollow.follow.forEach(id=>{
    const s = getStoryById(id);
    if(!s) return;
    const card = document.createElement("div");
    card.className="bg-white rounded shadow p-4 hover:shadow-lg cursor-pointer relative";
    card.innerHTML=`
      <a href="${s.link}" class="block relative">
        <div class="bg-gray-200 aspect-[3/2] rounded mb-2 relative" style="background-image:url('${s.cover}'); background-size:cover;">
          <span class="absolute top-2 left-2 bg-black bg-opacity-50 text-white text-xs px-1 rounded">${timeAgo(s.date)}</span>
        </div>
        <h3 class="font-semibold">${s.title}</h3>
      </a>
    `;
    followStoriesContainer.appendChild(card);
  });
}

renderFollowStories();
