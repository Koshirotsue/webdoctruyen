const storiesList = [
  { id: "story1", title: "Truyện Action 1", genre: ["Action","Fantasy"], cover: "https://via.placeholder.com/220x300", link: "story.html?id=story1", date: "2025-10-28", description:"Mô tả Truyện Action 1" },
  { id: "story2", title: "Truyện Romance 1", genre: ["Romance"], cover: "https://via.placeholder.com/220x300", link: "story.html?id=story2", date: "2025-10-25", description:"Mô tả Truyện Romance 1" },
  { id: "story3", title: "Truyện Comedy 1", genre: ["Comedy"], cover: "https://via.placeholder.com/220x300", link: "story.html?id=story3", date: "2025-10-27", description:"Mô tả Truyện Comedy 1" },
  { id: "story4", title: "Truyện Fantasy 1", genre: ["Fantasy"], cover: "https://via.placeholder.com/220x300", link: "story.html?id=story4", date: "2025-10-26", description:"Mô tả Truyện Fantasy 1" },
  { id: "story5", title: "Truyện Action 2", genre: ["Action"], cover: "https://via.placeholder.com/220x300", link: "story.html?id=story5", date: "2025-10-28", description:"Mô tả Truyện Action 2" },
  { id: "story6", title: "Truyện Romance 2", genre: ["Romance"], cover: "https://via.placeholder.com/220x300", link: "story.html?id=story6", date: "2025-10-28", description:"Mô tả Truyện Romance 2" }
];

function timeAgo(dateStr){
  const date = new Date(dateStr);
  const now = new Date();
  const diff = Math.floor((now - date)/1000);
  if(diff<60) return `${diff} giây trước`;
  if(diff<3600) return `${Math.floor(diff/60)} phút trước`;
  if(diff<86400) return `${Math.floor(diff/3600)} giờ trước`;
  return `${Math.floor(diff/86400)} ngày trước`;
}

function getStoryById(id){
  return storiesList.find(s => s.id===id);
}
