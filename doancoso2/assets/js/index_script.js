const currentUser = JSON.parse(localStorage.getItem("currentUser"));
storiesList.sort((a,b)=> new Date(b.date)-new Date(a.date));

function isFollowed(truyenId){
  return currentUser?.follow?.includes(truyenId);
}

function toggleFollow(truyenId){
  if(!currentUser) return alert("Vui lòng đăng nhập!");
  if(currentUser.follow.includes(truyenId)){
    currentUser.follow = currentUser.follow.filter(id=>id!==truyenId);
  } else currentUser.follow.push(truyenId);
  let users = JSON.parse(localStorage.getItem("users")) || [];
  const idx = users.findIndex(u=>u.email===currentUser.email);
  if(idx>=0) users[idx]=currentUser;
  localStorage.setItem("users", JSON.stringify(users));
  localStorage.setItem("currentUser", JSON.stringify(currentUser));
}

function renderCard(truyen){
  const card = document.createElement("div");
  card.className="bg-white rounded shadow p-4 hover:shadow-lg cursor-pointer relative";
  const followedFlag = isFollowed(truyen.id);
  card.innerHTML=`
    <a href="${truyen.link}" class="block relative">
      <div class="bg-gray-200 aspect-[3/2] rounded mb-2 relative" style="background-image:url('${truyen.cover}'); background-size:cover;">
        <span class="absolute top-2 left-2 bg-black bg-opacity-50 text-white text-xs px-1 rounded">${timeAgo(truyen.date)}</span>
      </div>
      <h3 class="font-semibold">${truyen.title}</h3>
    </a>
    <button class="absolute top-2 right-2 text-xl followBtn">${followedFlag?'❤️':'🤍'}</button>
  `;
  card.querySelector(".followBtn").addEventListener("click", e=>{
    e.preventDefault();
    toggleFollow(truyen.id);
    card.querySelector(".followBtn").textContent = isFollowed(truyen.id)?'❤️':'🤍';
  });
  return card;
}

const topWeek = document.getElementById("topWeek");
storiesList.slice(0,4).forEach(truyen=> topWeek.appendChild(renderCard(truyen)));

const newStories = document.getElementById("newStories");
storiesList.slice(4).forEach(truyen=> newStories.appendChild(renderCard(truyen)));
