let obj = {};

let xhr = new XMLHttpRequest();
xhr.open("GET", "https://mimic-server-api.vercel.app/posts");
xhr.onreadystatechange = () => {
  if (xhr.readyState == 4 && xhr.status == 200) {
    let post = JSON.parse(xhr.response);
    console.log(post);

    let card = document.querySelector(".post");
    card.innerHTML = post
      .map((car) => {
        let high = "";
        if (car.comments && car.comments.length > 0) {
          high = car.comments
            .map((c) => `<div class="com">${c.text}</div>`)
            .join("");
        }
        return `
        <div class="profile">
                    <div class="image" ><img src="pro.jpeg" alt=""></div><div class="name"><span><p>Sathirabathi Sivaji</p></span></div>
                
                <div class="titile">${car.title}</div>
                <div class="body">${car.body}</div>
                <div class="aotor-name"></div>
                <div class="comman"><p><b>comment</b></P>${high}</div></div>`;
      })
      .join("");
  }
};
xhr.send();

// let data=""
// let api=new XMLHttpRequest()
//   api.open("POST", "https://mimic-server-api.vercel.app/posts");
//   api.setRequestHeader("Content-Type","application/json")
//   api.onreadystatechange=()=>{
//     if(api.readyState==4 && api.status==200 ){
//        data = JSON.stringify(obj)
//     }else{
//       console.log(api.responseText,'jjjjjjjjj');

//     }
//   }

// api.send(data);

let create_view = document.querySelector(".create-view");
let open_pop = document.querySelector(".pop-up");
let cancel = document.querySelector(".cancel");
let ok = document.querySelector(".ok");

create_view.addEventListener("click", () => {
  open_pop.style.display = "block";
});

cancel.addEventListener("click", () => {
  open_pop.style.display = "none";
});

ok.addEventListener("click", () => {
  let title = document.querySelector(".create-title").value.trim();
  let body = document.querySelector(".create-para").value.trim();
  let data = "";

  let api = new XMLHttpRequest();
  api.open("POST", "https://mimic-server-api.vercel.app/posts");
  api.setRequestHeader("Content-Type", "application/json;charset=UTF-8");
  api.onload = () => {
    if (api.status >=200 && api.status<300 ) {
console.log("sussese:",api.status);
9

    } else {
      console.log(api.status);
    }
  };
  data = JSON.stringify({ title: title, body: body });
  api.send(data);
  open_pop.style.display = "none";
 
});
