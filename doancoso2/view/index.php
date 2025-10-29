<?php
session_start();

if (!isset($_SESSION['user_id'])) {

    $_SESSION['user_id'] = 1;
    $_SESSION['username'] = 'TruyenFan';
    $_SESSION['avatar_url'] = 'https://i.ibb.co/Lg9153K/avatar.jpg'; // Dùng ảnh avatar mẫu
}
if (isset($_GET['logout'])) {
    session_unset();
    session_destroy();
    header("Location: index.php"); 
    exit();
}
?>

<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Trang Chủ — TruyenWeb</title>
<script src="https://cdn.tailwindcss.com"></script>
<style>
/* CSS nhúng để đảm bảo hình ảnh được crop và căn giữa */
.story-cover-container {
    height: 256px; /* Chiều cao cố định cho ảnh bìa (h-64 trong Tailwind) */
}
.story-cover-container img {
    object-fit: cover;
    width: 100%;
    height: 100%;
}
</style>
</head>
<body class="bg-gray-100 font-sans">

<header class="bg-white shadow sticky top-0 z-50">
  <div class="max-w-7xl mx-auto flex justify-between items-center p-4">
    <a href="index.php" class="text-2xl font-bold text-purple-600">TruyenWeb</a>
    <div class="flex space-x-6">
      <a href="index.php" class="font-semibold hover:text-yellow-300">Trang Chủ</a>
      <a href="search.html" class="font-semibold hover:text-yellow-300">Tìm Truyện</a>
      <a href="follow.html" class="font-semibold hover:text-yellow-300">Theo Dõi</a>
      <a href="login.php" class="font-semibold hover:text-yellow-300">Đăng Nhập</a>
      <a href="register.html" class="font-semibold hover:text-yellow-300">Đăng Ký</a>
    </div>
  </div>
</header>

<main class="max-w-7xl mx-auto mt-6 px-4">
  <h1 class="text-3xl font-bold mb-6">Chào mừng đến với TruyenWeb</h1>

  <section class="mb-8">
    <h2 class="text-2xl font-semibold mb-4 text-purple-700 border-b pb-2">🔥 Top Tuần</h2>
    <div id="topWeek" class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 gap-4"></div>
  </section>

  <section>
    <h2 class="text-2xl font-semibold mb-4 text-purple-700 border-b pb-2">✨ Truyện Mới</h2>
    <div id="newStories" class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 gap-4"></div>
  </section>
</main>

<script>


const allStories = [
    {
        id: 1,
        title: "One Piece",
        author: "Eiichiro Oda",
        newest_chapter: 1099,
        image_url: "",
        genre: ["Phiêu lưu", "Hành động"],
        views_week: 150000,
        is_new: false
    },
    {
        id: 2,
        title: "Attack on Titan",
        author: "Hajime Isayama",
        newest_chapter: 139,
        image_url: "",
        genre: ["Hành động", "Dark Fantasy"],
        views_week: 120000,
        is_new: false
    },
    {
        id: 3,
        title: "Jujutsu Kaisen",
        author: "Gege Akutami",
        newest_chapter: 245,
        image_url: "",
        genre: ["Hành động", "Supernatural"],
        views_week: 135000,
        is_new: true
    },
    {
        id: 4,
        title: "Chainsaw Man",
        author: "Tatsuki Fujimoto",
        newest_chapter: 151,
        image_url: "",
        genre: ["Hành động", "Kinh dị"],
        views_week: 110000,
        is_new: true
    },
    {
        id: 5,
        title: "Spy x Family",
        author: "Tatsuya Endo",
        newest_chapter: 94,
        image_url: "",
        genre: ["Hài hước", "Hành động"],
        views_week: 95000,
        is_new: true
    },
    {
        id: 6,
        title: "Solo Leveling",
        author: "Chugong (Original)",
        newest_chapter: 179,
        image_url: "",
        genre: ["Hành động", "Fantasy"],
        views_week: 180000,
        is_new: false
    },
];

// Hàm để lấy truyện hàng đầu (ví dụ: theo lượt xem trong tuần)
function getTopStories(count) {
    return [...allStories].sort((a, b) => b.views_week - a.views_week).slice(0, count);
}

// Hàm để lấy truyện mới (ví dụ: những truyện có flag 'is_new')
function getNewStories(count) {
    return [...allStories].filter(story => story.is_new).sort((a, b) => b.id - a.id).slice(0, count);
}

// =================================================================
// 2. INDEX_SCRIPT.JS (Nội dung của file index_script.js đã được gộp vào đây)
// =================================================================

// Hàm để hiển thị truyện
function renderStories(elementId, storyList) {
    const container = document.getElementById(elementId);
    if (!container) return; 

    let htmlContent = '';
    
    storyList.forEach(story => {
        // Tạo HTML cho mỗi thẻ truyện với hình ảnh và thông tin
        htmlContent += `
        <div class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition duration-300">
            <a href="story_detail.php?id=${story.id}" class="block">
                <div class="story-cover-container overflow-hidden">
                    <img class="w-full h-full object-cover transform hover:scale-105 transition duration-500" 
                         src="${story.image_url}" 
                         alt="${story.title}">
                </div>
                <div class="p-4">
                    <h3 class="text-lg font-bold text-gray-800 truncate mb-1">${story.title}</h3>
                    <p class="text-sm text-purple-600 font-medium">${story.author}</p>
                    <p class="text-xs text-gray-500 mt-2">Chương mới nhất: ${story.newest_chapter}</p>
                </div>
            </a>
        </div>
        `;
    });
    
    container.innerHTML = htmlContent;
}

// Khi DOM đã tải xong, gọi các hàm để hiển thị truyện
document.addEventListener('DOMContentLoaded', () => {
    // Lấy 12 truyện top tuần và 12 truyện mới nhất
    const topWeekStories = getTopStories(12); 
    const newAddedStories = getNewStories(12);

    renderStories('topWeek', topWeekStories);
    renderStories('newStories', newAddedStories);
});
</script>
</body>
</html>