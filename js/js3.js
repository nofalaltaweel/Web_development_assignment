$(document).ready(function () {

    $("#btnChangeText").click(function () {
        $("#demoText").text(
            "تم تغيير النص بنجاح باستخدام دالة .text()!"
        );
    });

    $("#btnChangeHtml").click(function () {
        $("#demoText").html(
            "تم إدراج <u>تنسيق HTML</u> و <strong>نص عريض</strong> باستخدام .html()!"
        );
    });

    $("#btnToggleClass").click(function () {
        $("#demoText").toggleClass("highlight");
    });

    $("#btnCss").click(function () {
        $("#demoText").css({
            "color": "#c1121f",
            "font-size": "18px",
            "font-weight": "bold"
        });
    });

    $("#btnHide").click(function () {
        $("#effectBox").hide(400);
    });

    $("#btnShow").click(function () {
        $("#effectBox").show(400);
    });

    $("#btnFade").click(function () {
        $("#effectBox").fadeToggle(500);
    });

    $("#btnSlide").click(function () {
        $("#effectBox").slideToggle(500);
    });

    $("#liveInput").on("keyup", function () {
        let value = $(this).val();

        if (value !== "") {
            $("#livePreview").text(value);
        } else {
            $("#livePreview").text("---");
        }
    });

    $("#liveInput").focus(function () {
        $(this).css("background-color", "#fff9db");
    });

    $("#liveInput").blur(function () {
        $(this).css("background-color", "#ffffff");
    });

    $("#btnAddStudent").click(function () {
        let name = $("#studentItem").val().trim();

        if (name === "") {
            return;
        }

        $("#studentsList").append(
            "<li><span>" + name +
            "</span> <button class='danger delete-btn'>حذف</button></li>"
        );

        $("#studentItem").val("");
    });

    $("#studentsList").on("click", ".delete-btn", function () {
        $(this).parent().fadeOut(300, function () {
            $(this).remove();
        });
    });

});