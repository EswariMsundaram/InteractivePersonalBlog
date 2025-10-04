const form = document.getElementById("form_blog");

const formTitle = document.getElementById("title");
const formContent = document.getElementById("content");

const blog = document.getElementById("blog_post");

const errorTitle = document.getElementById("title_error");
const errorContent = document.getElementById("content-error");

const postBtn = document.getElementById("post_button");

let postArraylist = [];
let editIndex = null;
let postCounter = 0; //for blog post id

postBtn.addEventListener("click", (event) => {
  if (editIndex === null) {. //checks the list index for null  to add a new blog post
    if (!form.checkValidity()) { // Returns if the form input field is not valid 
      return; 
    } else {
      addPost();
    }
  } else {
    updatePost();
  }
});

function addPost() {
  postCounter += 1; 
  const postObj = {
    id: "Post - " + postCounter,// id sets to 1 to start with
    title: formTitle.value,
    content: formContent.value,
    timeStamp: Date.now(),
    language: "en",
  };

  if (!formTitle.value || !formContent.value) {
    alert("Post cannot be empty!");
    return;
  } else postArraylist.push(postObj);
  localStorage.setItem("blogPostObj", JSON.stringify(postArraylist)); //sets the array list in local storage

  displayPost();
  clearInputs();
}

// //Load Posts from localStorage even after closed and reloads again
document.addEventListener("DOMContentLoaded", () => {
  const retrieveblogpost =
    JSON.parse(localStorage.getItem("blogPostObj")) || []; 
  postArraylist = retrieveblogpost;
  displayPost();
  
});

//Clearing the input field once its added to the list
function clearInputs() {
  formTitle.value = "";
  formContent.value = "";
}

//Input form validation
formTitle.addEventListener("input", function (event) {
  if (event.target.validity.tooShort) {
    formTitle.setCustomValidity("Title must be atleast 8 characters long");
  } else if (formTitle.validity.valueMissing) {
    formTitle.setCustomValidity("Please give some Title. It cannot be empty.");
  } else {
    formTitle.setCustomValidity("");
  }
  errorTitle.textContent = formTitle.validationMessage;
});

formContent.addEventListener("input", function (event) {
  if (event.target.validity.tooShort) {
    formContent.setCustomValidity("Content must be atleast 20 characters long");
  } else if (formContent.validity.valueMissing) {
    formContent.setCustomValidity("Blog post cannot be empty.");
  } else {
    formContent.setCustomValidity("");
  }
  errorContent.textContent = formContent.validationMessage;
});

//display post

function displayPost() {
  blog.innerHTML = "";
  postArraylist.forEach(function (item, index) {
    const blogList = document.createElement("li");

    const postId = document.createElement("span");
    const titleElmt = document.createElement("div");
    const contentElmt = document.createElement("div");
    const timeElmt = document.createElement("span");

    postId.textContent = `${item.id}`;
    titleElmt.textContent = `${item.title}`;
    contentElmt.textContent = `${item.content}`;
    timeElmt.textContent = `${new Date(item.timeStamp).toLocaleString()}`;// timestamp in the readable format 
    blogList.classList.add(
      "blog",
      "blog-id",
      "blog-title",
      "blog-content",
      "time-stamp"
    );

    //dataset for all elements
    blogList.dataset.id = item.id;
    blogList.dataset.title = item.title;
    blogList.dataset.blog = item.content;
    blogList.dataset.date = item.timeStamp;
    blogList.dataset.index = index;

    //dynamic edit button
    const editBtn = document.createElement("button");
    editBtn.textContent = "✍🏼 Edit";
    editBtn.classList.add("edit");
    editBtn.addEventListener("click", (event) => {
      const editPost = event.target.closest("li");

      //populating back to form input title and textarea to edit
      editIndex = editPost.dataset.index;
      formTitle.value = editPost.dataset.title;
      formContent.value = editPost.dataset.blog;
      postBtn.textContent = "Update";
    });

    //dynamic delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "❌ Delete";
    deleteBtn.classList.add("delete");
    deleteBtn.addEventListener("click", deletePost);

    //appends to the list
    blogList.appendChild(postId);
    blogList.appendChild(titleElmt);
    blogList.appendChild(contentElmt);
    contentElmt.appendChild(timeElmt);
    blogList.appendChild(editBtn);
    blogList.appendChild(deleteBtn);
    blog.appendChild(blogList);
    console.log(blog);
  });
}
// Update post
function updatePost() {
  //Updating the title and post to the array after editing
  postArraylist[editIndex].title = formTitle.value;
  postArraylist[editIndex].content = formContent.value;
  postArraylist[editIndex].timeStamp = Date.now();
  displayPost();

  //Clearing the input field after updating post
  formTitle.value = "";
  formContent.value = "";
  postBtn.textContent = "Post"; // setting back to Post
  editIndex = null; // setting to null after updating post
}

//Remove Post

function deletePost(event) {
  const delItem = event.target.closest("li");
  const index = delItem.dataset.index; //getting the index from list to delete
  postArraylist.splice(index, 1); //removes the 1st index
  localStorage.setItem("blogPostObj", JSON.stringify(postArraylist)); //removing the list from local storage
  displayPost();
}
