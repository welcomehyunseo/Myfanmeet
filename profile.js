(function () {
  var PROFILE = {
    username: "hello12345",
    name: "안녕12345",
    posts: 0,
    followers: 60,
    following: 81,
    color: "#5e3ebc",
  };

  const profilePage = document.createElement("div");
  profilePage.className = "page-wrap profilePage";
  profilePage.innerHTML = `
  <header class="ptop">
    <button class="icon-btn" id="profileBack" aria-label="Back">${ICON_BACK}</button>
    <h1 class="ptitle">${esc(PROFILE.username)}</h1>
    <div class="pright">
      <button class="icon-btn" id="profileBell" aria-label="Notifications">${ICON_BELL}</button>
      <button class="icon-btn" id="profileMore" aria-label="More">${ICON_MORE}</button>
    </div>
  </header>

  <section class="phead">
    <div class="pav" style="background:${PROFILE.color}">${initials(PROFILE.username)}</div>
    <div class="pinfo">
      <div class="pname">${esc(PROFILE.name)}</div>
      <div class="pstats">
        <div><b>${PROFILE.posts}</b><span>posts</span></div>
        <div><b>${PROFILE.followers}</b><span>followers</span></div>
        <div><b>${PROFILE.following}</b><span>following</span></div>
      </div>
    </div>
  </section>

  <div class="pbtns">
    <button class="pbtn" data-a="Following">Following ${ICON_CHEVRON_DOWN}</button>
    <button class="pbtn" data-a="Message">Message</button>
    <button class="pbtn sq" data-a="Add" aria-label="Add">${ICON_ADD_USER}</button>
  </div>

  <nav class="ptabs">
    <button class="ptab on" data-tab="grid" aria-label="Posts">${ICON_GRID}</button>
    <button class="ptab" data-tab="tagged" aria-label="Tagged">${ICON_TAGGED}</button>
  </nav>

  <section class="pempty">
    <div class="pcam">${ICON_CAMERA}</div>
    <div class="ptext">No posts yet</div>
  </section>
`;

  function profileRender(name) {}

  // 이벤트
  var $p = (s) => profilePage.querySelector(s);

  $p("#profileBack").addEventListener("click", function () {
    popPage();
  });

  profilePage.querySelectorAll(".ptab").forEach(function (t) {
    t.addEventListener("click", function () {
      profilePage.querySelectorAll(".ptab").forEach(function (x) {
        x.classList.remove("on");
      });
      t.classList.add("on");
    });
  });

  profilePage.querySelectorAll(".pbtn").forEach(function (b) {
    b.addEventListener("click", function () {
      toast(b.dataset.a);
    });
  });

  addPage("profile", profilePage, profileRender);
})();
