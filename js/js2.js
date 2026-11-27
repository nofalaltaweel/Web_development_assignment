


let savedCount = sessionStorage.getItem("tab_reloads");



let count;

if (savedCount === null) {
    count = 0;
} else {
    count = Number(savedCount);
}


count = count + 1;


sessionStorage.setItem("tab_reloads", count);


document.getElementById("visitCounter").textContent = count;



window.addEventListener("DOMContentLoaded", () => {

    document.getElementById("fullName").value =
        sessionStorage.getItem("draft_name") || "";

    document.getElementById("notes").value =
        sessionStorage.getItem("draft_notes") || "";

});



function saveDraft() {

    sessionStorage.setItem(
        "draft_name",
        document.getElementById("fullName").value
    );

    sessionStorage.setItem(
        "draft_notes",
        document.getElementById("notes").value
    );

}



function submitForm() {

    alert("تم إرسال البيانات بنجاح!");

    sessionStorage.clear();

    document.getElementById("fullName").value = "";

    document.getElementById("notes").value = "";

}
