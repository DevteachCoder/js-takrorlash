const showMenu = (toggleid,navid) => {
    const toggle = document.getElementById(toggleid);
    const nav = document.getElementById(navid);

    if(toggle && nav) {
        toggle.addEventListener("click",() => {
            nav.classList.toggle("show-menu")
        })
    }
}
showMenu('toggle','items');

const themeMode = document.getElementById("theme-mode");
themeMode.addEventListener("click",() => {
    document.body.classList.toggle("dark-mode")
})