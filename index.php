<?php
include "db.php";

if (isset($_POST['add_student'])) {

    $student_name = $_POST['student_name'];
    $status = $_POST['status'];

    $image_name = $_FILES['student_image']['name'];
    $image_tmp = $_FILES['student_image']['tmp_name'];

    $image_path = "uploads/" . $image_name;

    move_uploaded_file($image_tmp, $image_path);

    $sql = "INSERT INTO students (student_image, student_name, status)
            VALUES ('$image_path', '$student_name', '$status')";

    mysqli_query($conn, $sql);
}

?>

<!DOCTYPE html>
<html lang="ar" dir="rtl">

<head>
    <meta charset="UTF-8">
    <title>إدارة الطلاب</title>
</head>

<body>

    <h1>إضافة طالب جديد</h1>

    <form method="POST" action="" enctype="multipart/form-data">

        <label>صورة الطالب:</label>
        <input type="file" name="student_image" required>

        <br><br>

        <label>اسم الطالب:</label>
        <input type="text" name="student_name" required>

        <br><br>

        <label>حالة الطالب:</label>

        <select name="status" required>
            <option value="">اختر الحالة</option>
            <option value="ناجح">ناجح</option>
            <option value="راسب">راسب</option>
        </select>

        <br><br>

        <button type="submit" name="add_student">إضافة الطالب</button>

    </form>



    <?php

$sql = "SELECT * FROM students";
$result = mysqli_query($conn, $sql);

while ($row = mysqli_fetch_assoc($result)) {

?>
<div style="border: 1px solid black; width: 200px; padding: 10px; margin: 10px; display: inline-block; text-align: center;">

    <img src="<?php echo $row['student_image']; ?>" width="120" height="120">

    <h3><?php echo $row['student_name']; ?></h3>

    <p><?php echo $row['status']; ?></p>

</div>

<?php
}
?>
</body>
</html>