const currentUserSearch = JSON.parse(localStorage.getItem("currentUser"));
const searchInput = document.getElementById("searchInput");
const resultsContainer = document.getElementById("resultsContainer");
const genreCheckboxes = document.querySelectorAll(".genreCheckbox");

function isFollowedSearch(id){
  return currentUserSearch?.follow?.includes(id);
}

function toggleFollowSearch(id){
  if(!currentUserSearch) return alert("Vui lòng đăng nhập!");
  if(currentUserSearch.follow.includes(id)){
    currentUserSearch.follow = currentUserSearch.follow.filter(x=>x!==id);
  } else currentUserSearch.follow.push(id);
  let users = JSON.parse(localStorage.getItem("users")) || [];
  const idx = users.findIndex(u=>u.email===currentUserSearch.email);
  if(idx>=0) users[idx]=currentUserSearch;
  localStorage.setItem("users", JSON.stringify(users));
  localStorage.setItem("currentUser", JSON.stringify(currentUserSearch));
}

function renderSearchResults(){
  const keyword = searchInput.value.toLowerCase();
  const selectedGenres = Array.from(genreCheckboxes).filter(c=>c.checked).map(c=>c.value);
  resultsContainer.innerHTML='';
  let filtered = storiesList.filter(s=>s.title.toLowerCase().includes(keyword));
  if(selectedGenres.length>0){
    filtered = filtered.filter(s=> s.genre.some(g=>selectedGenres.includes(g)));
  }
  if(filtered.length===0){
    resultsContainer.innerHTML='<p class="text-gray-500 col-span-full text-center">Không tìm thấy truyện nào.</p>';
    return;
  }

  filtered.forEach(truyen=>{
    const card=document.createElement("div");
    card.className="bg-white rounded shadow p-4 hover:shadow-lg cursor-pointer relative";
    const followedFlag=isFollowedSearch(truyen.id);

    card.innerHTML=`
      <a href="${truyen.link}" class="block relative">
        <div class="bg-gray-200 aspect-[3/2] rounded mb-2 relative" style="background-image:url('${truyen.cover}'); background-size:cover;">
          <span class="absolute top-2 left-2 bg-black bg-opacity-50 text-white text-xs px-1 rounded">${timeAgo(truyen.date)}</span>
        </div>
        <h3 class="font-semibold">${truyen.title}</h3>
      </a>
      <button class="absolute top-2 right-2 text-xl followBtn">${followedFlag?'❤️':'🤍'}</button>
    `;

    // Click follow/unfollow
    card.querySelector(".followBtn").addEventListener("click", e=>{
      e.preventDefault();
      toggleFollowSearch(truyen.id);
      card.querySelector(".followBtn").textContent = isFollowedSearch(truyen.id)?'❤️':'🤍';
    });

    resultsContainer.appendChild(card);
  });
}

// Event listeners
searchInput.addEventListener("input", renderSearchResults);
genreCheckboxes.forEach(cb=> cb.addEventListener("change", renderSearchResults));

// Render lần đầu
renderSearchResults();
