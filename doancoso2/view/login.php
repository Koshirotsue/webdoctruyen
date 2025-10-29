<?php
  include '../model/connectdb.php';
function login($username, $password, $conn) {
    $sql = "SELECT * FROM tbl_user WHERE username='$username' AND password='$password'";
    $result = $conn->query($sql);
    if ($result->num_rows > 0) {
        session_start();
        $_SESSION['username'] = $username;
        return true;
    } else {
        return false;
    }
}
if (isset($_POST['login'])) {
    $user = $_POST['username'];
    $pass = $_POST['password'];
    if (login($user, $pass, $conn)) {
      header("location:index.php");
    } 
  }
?>

<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Đăng Nhập — TruyenWeb</title>
<script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-gray-100 font-sans">

<header class="bg-white shadow sticky top-0 z-50">
  <div class="max-w-7xl mx-auto flex justify-between items-center p-4">
    <a href="index.php" class="text-2xl font-bold text-purple-600">TruyenWeb</a>
    <div class="flex space-x-6">
      <a href="index.php" class="font-semibold hover:text-yellow-300">Trang Chủ</a>
      <a href="search.html" class="font-semibold hover:text-yellow-300">Tìm Truyện</a>
      <a href="follow.html" class="font-semibold hover:text-yellow-300">Theo Dõi</a>
      <a href="login.php" class="font-semibold text-purple-600 border-b-2 border-purple-600">Đăng Nhập</a>
      <a href="register.html" class="font-semibold hover:text-yellow-300">Đăng Ký</a>
    </div>
  </div>
</header>
<main class="flex items-center justify-center py-12 md:py-20">
    <div class="bg-white p-8 rounded-xl shadow-2xl w-full max-w-md border border-gray-200">
        <h1 class="text-3xl font-extrabold mb-8 text-center text-gray-800">Đăng Nhập</h1>
        
        <form method="POST" action="login.php">
            
            <div class="mb-5">
                <label for="username" class="block mb-2 font-medium text-gray-700">Tên Đăng Nhập / Email</label>
                <input id="username" type="text" placeholder="Nhập tên đăng nhập hoặc email" name="username" required
                       class="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition duration-150">
            </div>

            <div class="mb-6">
                <label for="password" class="block mb-2 font-medium text-gray-700">Mật Khẩu</label>
                <input id="password" type="password" placeholder="Mật khẩu" name="password" required
                       class="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition duration-150">
            </div>

            <button name="login" type="submit" 
                    class="w-full bg-purple-600 text-white p-3 rounded-lg font-semibold text-lg 
                           hover:bg-purple-700 transition duration-150 shadow-md">
                Đăng Nhập
            </button>
        </form>

        <p class="text-center text-sm mt-4 text-gray-600">
            Chưa có tài khoản? 
            <a href="register.html" class="text-purple-600 font-bold hover:text-purple-800 transition duration-150">
                Đăng ký ngay
            </a>
        </p>
        
        <p id="message" class="text-red-500 mt-4 text-center text-sm font-medium"></p>
    </div>
</main>
</body>
</html>

