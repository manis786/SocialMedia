const currentUser = JSON.parse(localStorage.getItem("currentUser"));
let usersArr = JSON.parse(localStorage.getItem("users")) || [];
const logoutBtn = document.getElementById("logoutBtn");
const loginDiv = document.querySelector(".loginDiv");
const userProfile = document.querySelector(".userProfile");
const username = document.querySelector("#loginName");
const userEmail = document.getElementById("userEmail");
let postsDiv = document.getElementById("postDiv")
const FeedBtn = document.getElementById("FeedBtn");

if (!currentUser) {
  loginDiv.style.display = "flex";
  FeedBtn.style.display = "none"
  userProfile.style.display = "none"
} else {
  loginDiv.style.display = "none";
  userProfile.style.display = "flex";
  username.innerText = currentUser.username;
}
const renderPost = () => {
  if (currentUser.posts.lenght === 0) {
    postsDiv.innerHTML = `
<h3>There are no Post to Show</h3>`
  } else {
    console.log(currentUser.posts)
    currentUser.posts.map(posts => {
      postsDiv.innerHTML += `
              <div class="modal-header"><div class="card" style="width: 18rem;">
  <img src="..." class="card-img-top" alt="...">
  <div class="card-body">
    <h5 class="card-title">Card title</h5>
    <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
    
  </div>
</div>  
      `
    })

  }
}
renderPost()

const postBtn = document.getElementById("PostBtn")
postBtn.addEventListener("click", () => {
  console.log ("Button")
  const postStory = document.getElementById("myStory").value.trim();
  const postImage = document.getElementById("ImgUrl").value.trim();
  const modal = bootstrap.Modal.getInstance(NewFeed)
    || new bootstrap.Modal(NewFeed);
    const post = {
      id : Date.now().toString(),
      postDescription : postStory,
      postImg : postImage,
      like : 0

      


    }
  currentUser.post.push(post)
  localStorage.setItem("currentUser",JSON.stringify(currentUser))
})