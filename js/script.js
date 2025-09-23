const aSpanHeader = document.getElementById("a-span-header");

function getWidth () {
    const width = window.innerWidth;

    let createImg = document.createElement("img");
    createImg.src = "./img/back.svg";
    createImg.alt = "img";
    createImg.width = 23;
    if(width < 900) {
        aSpanHeader.innerHTML = "";
        aSpanHeader.appendChild(createImg);
    }
    else {
        aSpanHeader.innerHTML = "Ir a Megaconstructores";
        aSpanHeader.appendChild(createImg)
    }
}

getWidth()

 window.addEventListener('resize', getWidth);

//  

const containerImg = document.getElementById("container-img");
const imgContainer = document.getElementById("img-container");
const img = document.querySelectorAll(".img-section");
const xmark = document.getElementById("xmark");

img.forEach(element => {
    element.addEventListener("click", () => {
        containerImg.classList.add("active");
        let data = element.src
        imgContainer.src = data;
    })
})

xmark.addEventListener("click", ()=> {
    containerImg.classList.remove("active");
})



// funcionamiento del boton para subir
function funcScrollTo () {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    })
}

// 
const pChatHeader = document.getElementById("p-chat-header");

function aChat() {
    const widthChat = window.innerWidth;

    let createImgChat = document.createElement("img");
    createImgChat.src = "/img/chat.svg";
    createImgChat.alt = "img"
    createImgChat.width = 23;

    if(widthChat < 900) {
        pChatHeader.innerHTML = "";
        pChatHeader.appendChild(createImgChat);
    }
    else {
        pChatHeader.innerHTML = "Chat";
        pChatHeader.appendChild(createImgChat)
    }
}

aChat();

window.addEventListener("resize", aChat)


// 
const btnWhats = document.querySelector(".btn-WhatsApp");

btnWhats.addEventListener("click", ()=> {
    window.location.href = "https://api.whatsapp.com/send?phone=+51946694407&text=Hola Dios te bendiga, vengo de la página Megaconstructores"
})