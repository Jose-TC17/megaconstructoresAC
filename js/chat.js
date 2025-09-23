const chatHeader = document.getElementById("chat-header");
const containerChat = document.getElementById("container-chat");

// xmark del chat
const xmarkChat = document.getElementById("xmark-chat");

chatHeader.addEventListener("click", (e) => {
  e.preventDefault();
  containerChat.classList.add("active");
});

xmarkChat.addEventListener("click", () => {
  containerChat.classList.remove("active");
});

//
const textChat = document.getElementById("text-chat");

const btnSendChat = document.querySelector(".btn-chat");

textChat.addEventListener("input", function () {
  const textChatValueT = textChat.value.trim();
  if (textChatValueT === "") {
    btnSendChat.style.backgroundColor = "#c5c5c5";
  } else {
    btnSendChat.style.backgroundColor = "#14aa14";
  }
});

//
const cChat = document.querySelectorAll(".c-chat");
const getClassMessageC = document.querySelectorAll(".p-chat");

cChat.forEach((container) => {
  const message = container.querySelectorAll(".p-chat");
  message.forEach((m) => {
    if (m && !m.classList.contains("bot")) {
      container.classList.add("you");
    }
  });
});

const containerMChat = document.getElementById("container-MChat");
const containerSectionC = document.querySelector(".section-chat");

function bottomChat() {
  containerMChat.scrollTop = containerMChat.scrollHeight;
}

// almacenando mensajes
const saveMessages = [];

// función para los mensajes
function funcMessageYou(textC) {
  let valueTextC = textC;
  let newCMessage = document.createElement("div");
  let newMessage = document.createElement("p");
  newCMessage.classList.add("c-chat", "you");
  newMessage.classList.add("p-chat", "you");
  newMessage.innerHTML = valueTextC;
  newCMessage.appendChild(newMessage);
  saveMessages.push(textChat.value);
  containerMChat.appendChild(newCMessage);
  textChat.value = "";
  btnSendChat.style.backgroundColor = "#c5c5c5";
  bottomChat();
}

let sound = new Audio("/Audio/sound.mp4");

// función de los mensajes del bot
function funcMessageBot(textC) {
  let valueTextC = textC;
  let newCMessage = document.createElement("div");
  let newMessage = document.createElement("p");
  newCMessage.classList.add("c-chat");
  newMessage.classList.add("p-chat", "bot");
  newMessage.innerHTML = valueTextC;
  newCMessage.appendChild(newMessage);
  containerMChat.appendChild(newCMessage);
  textChat.value = "";
  btnSendChat.style.backgroundColor = "#c5c5c5";
  sound.play();
  bottomChat();
}

const response = [
  [
    "Hola",
    [
      "Hola, un gusto Dios te bendiga, ¿En que te puedo ayudar?",
      "Puedes seleccionar una de estas opciones por favor:",
      `
      1. Comprar en la Página Web <br>
      2. Comprar por Mayor <br>
      3. Visitar tienda <br>
      4. Hacer una Cotización <br>
      5. Comprar por WhatsApp 
      `,
    ],
  ],
  //
  [
    "Comprar en la Página Web",
    [
      `Perfecto estimado aquí tenemos una series de pasos para poder comprar... `,
      `<img src="../img/img11.png" alt="img" /> <br>
      <a target="_blank" href='https://megaconstructores-ac.netlify.app'>https://megaconstructores-ac.netlify.app</a>`,
      `O si ya tienes conocimiento de como realizar una compra, el link de la página es 
    <a target="_blank" href='https://megaconstructores.pe'>https://megaconstructores.pe</a>`,
    ],
  ],
  [
    "Comprar en la Pagina Web",
    [
      `Perfecto estimado aquí tenemos una series de pasos para poder comprar... `,
      `<img src="../img/img11.png" alt="img" /> <br>
      <a target="_blank" href='https://megaconstructores-ac.netlify.app'>https://megaconstructores-ac.netlify.app</a>`,
      `O si ya tienes conocimiento de como realizar una compra, el link de la página es 
    <a target="_blank" href='https://megaconstructores.pe'>https://megaconstructores.pe</a>`,
    ],
  ],
  [
    "1",
    [
      `Perfecto estimado aquí tenemos una series de pasos para poder comprar... `,
      `<img src="../img/img11.png" alt="img" /> <br>
      <a target="_blank" href='https://megaconstructores-ac.netlify.app'>https://megaconstructores-ac.netlify.app</a>`,
      `O si ya tienes conocimiento de como realizar una compra, el link de la página es 
    <a target="_blank" href='https://megaconstructores.pe'>https://megaconstructores.pe</a>`,
    ],
  ],
  [
    "Uno",
    [
      `Perfecto estimado aquí tenemos una series de pasos para poder comprar... `,
      `<img src="../img/img11.png" alt="img" /> <br>
      <a target="_blank" href='https://megaconstructores-ac.netlify.app'>https://megaconstructores-ac.netlify.app</a>`,
      `O si ya tienes conocimiento de como realizar una compra, el link de la página es 
    <a target="_blank" href='https://megaconstructores.pe'>https://megaconstructores.pe</a>`,
    ],
  ],
  [
    "Comprar en unidad",
    [
      `Perfecto estimado aquí tenemos una series de pasos para poder comprar... `,
      `<img src="../img/img11.png" alt="img" /> <br>
      <a target="_blank" href='https://megaconstructores-ac.netlify.app'>https://megaconstructores-ac.netlify.app</a>`,
      `O si ya tienes conocimiento de como realizar una compra, el link de la página es 
    <a target="_blank" href='https://megaconstructores.pe'>https://megaconstructores.pe</a>`,
    ],
  ],
  //
  [
    "Comprar por mayor",
    [
      `Claro si desea realizar compras por mayor puede escribir a este número de WhatsApp: 
    <a target="_blank" href="https://api.whatsapp.com/send?phone=+51946694407&text=Hola Dios te bendiga, vengo de la página Megaconstructores, quiero realizar una compra por mayor...">+51 946 694 407</a>`,
    ],
  ],
  ["Quiero visitar la tienda", [`Nos ubicamos por el (OV. Canta Callo con la Av. Sol de Naranjal) <a target="_blank" href="https://maps.app.goo.gl/iCgSPPtrxvP4nD5Q6">https://maps.app.goo.gl/iCgSPPtrxvP4nD5Q6</a>`,]],
  ["Quiero visitar su tienda", [`Nos ubicamos por el (OV. Canta Callo con la Av. Sol de Naranjal) <a target="_blank" href="https://maps.app.goo.gl/iCgSPPtrxvP4nD5Q6">https://maps.app.goo.gl/iCgSPPtrxvP4nD5Q6</a>`,]],
  [
    "Donde queda la tienda",
    [
      `Nos ubicamos por el (OV. Canta Callo con la Av. Sol de Naranjal) <a target="_blank" href="https://maps.app.goo.gl/iCgSPPtrxvP4nD5Q6">https://maps.app.goo.gl/iCgSPPtrxvP4nD5Q6</a>`,
    ],
  ],
  [
    "2",
    [
      `Claro si desea realizar compras por mayor puede escribir a este número de WhatsApp:
    <a target="_blank" href="https://api.whatsapp.com/send?phone=+51946694407&text=Hola Dios te bendiga, vengo de la página Megaconstructores, quiero realizar una compra por mayor...">+51 946 694 407</a>`,
    ],
  ],
  [
    "dos",
    [
      `Claro si desea realizar compras por mayor puede escribir a este número de WhatsApp:
    <a target="_blank" href="https://api.whatsapp.com/send?phone=+51946694407&text=Hola Dios te bendiga, vengo de la página Megaconstructores, quiero realizar una compra por mayor...">+51 946 694 407</a>`,
    ],
  ],
  [
    "Ubicación de la tienda",
    [
      `Nos ubicamos por el (OV. Canta Callo con la Av. Sol de Naranjal) <a target="_blank" href="https://maps.app.goo.gl/iCgSPPtrxvP4nD5Q6">https://maps.app.goo.gl/iCgSPPtrxvP4nD5Q6</a>`,
    ],
  ],
  [
    "Ubicacion de la tienda",
    [
      `Nos ubicamos por el (OV. Canta Callo con la Av. Sol de Naranjal) <a target="_blank" href="https://maps.app.goo.gl/iCgSPPtrxvP4nD5Q6">https://maps.app.goo.gl/iCgSPPtrxvP4nD5Q6</a>`,
    ],
  ],
  [
    "donde se ubica",
    [
      `Nos ubicamos por el (OV. Canta Callo con la Av. Sol de Naranjal) <a target="_blank" href="https://maps.app.goo.gl/iCgSPPtrxvP4nD5Q6">https://maps.app.goo.gl/iCgSPPtrxvP4nD5Q6</a>`,
    ],
  ],
  [
    "visitar tienda",
    [
      `Nos ubicamos por el (OV. Canta Callo con la Av. Sol de Naranjal) <a target="_blank" href="https://maps.app.goo.gl/iCgSPPtrxvP4nD5Q6">https://maps.app.goo.gl/iCgSPPtrxvP4nD5Q6</a>`,
    ],
  ],
  [
    "quiero visitar su tienda",
    [
      `Nos ubicamos por el (OV. Canta Callo con la Av. Sol de Naranjal) <a target="_blank" href="https://maps.app.goo.gl/iCgSPPtrxvP4nD5Q6">https://maps.app.goo.gl/iCgSPPtrxvP4nD5Q6</a>`,
    ],
  ],
  [
    "3",
    [
      `Nos ubicamos por el (OV. Canta Callo con la Av. Sol de Naranjal) <a target="_blank" href="https://maps.app.goo.gl/iCgSPPtrxvP4nD5Q6">https://maps.app.goo.gl/iCgSPPtrxvP4nD5Q6</a>`,
    ],
  ],
  [
    "tres",
    [
      `Nos ubicamos por el (OV. Canta Callo con la Av. Sol de Naranjal) <a target="_blank" href="https://maps.app.goo.gl/iCgSPPtrxvP4nD5Q6">https://maps.app.goo.gl/iCgSPPtrxvP4nD5Q6</a>`,
    ],
  ],
  [
    "donde estan ubicados",
    [
      `Nos ubicamos por el (OV. Canta Callo con la Av. Sol de Naranjal) <a target="_blank" href="https://maps.app.goo.gl/iCgSPPtrxvP4nD5Q6">https://maps.app.goo.gl/iCgSPPtrxvP4nD5Q6</a>`,
    ],
  ],
  //
  [
    "Cotización",
    [
      `Claro estimado para realizar una cotización escribe a este número de WhatsApp: 
    <a target="_blank" href="https://api.whatsapp.com/send?phone=+51946694407&text=Hola Dios te bendiga, vengo de la página Megaconstructores, quiero realizar una cotización...">+51 946 694 407</a>`,
    ],
  ],
  ["Cotizacion", [""]],
  [
    "Cotizacion",
    [
      `Claro estimado para realizar una cotización escribe a este número de WhatsApp: 
    <a target="_blank" href="https://api.whatsapp.com/send?phone=+51946694407&text=Hola Dios te bendiga, vengo de la página Megaconstructores, quiero realizar una cotización...">+51 946 694 407</a>`,
    ],
  ],
  [
    "Hacer una Cotizacion",
    [
      `Claro estimado para realizar una cotización escribe a este número de WhatsApp: 
    <a target="_blank" href="https://api.whatsapp.com/send?phone=+51946694407&text=Hola Dios te bendiga, vengo de la página Megaconstructores, quiero realizar una cotización...">+51 946 694 407</a>`,
    ],
  ],

  [
    "4",
    [
      `Claro estimado para realizar una cotización escribe a este número de WhatsApp: 
    <a target="_blank" href="https://api.whatsapp.com/send?phone=+51946694407&text=Hola Dios te bendiga, vengo de la página Megaconstructores, quiero realizar una cotización...">+51 946 694 407</a>`,
    ],
  ],
  [
    "cuatro",
    [
      `Claro estimado para realizar una cotización escribe a este número de WhatsApp: 
    <a target="_blank" href="https://api.whatsapp.com/send?phone=+51946694407&text=Hola Dios te bendiga, vengo de la página Megaconstructores, quiero realizar una cotización...">+51 946 694 407</a>`,
    ],
  ],

  [
    "Venta por mayor",
    [
      `Claro estimado escribe a este número de WhatsApp:
     <a target="_blank" href="https://api.whatsapp.com/send?phone=+51946694407&text=Hola Dios te bendiga, vengo de la página Megaconstructores, quiero realizar una cotización...">+51 946 694 407</a>`,
    ],
  ],
  //
  ["Como te llamas", ["Me llamo Megabot."]],
  ["Cómo te llamas", ["Me llamo Megabot."]],
  //
  [
    "comunicarme",
    [
      `Claro estimado, te brindo el número de WhatsApp para que puedas comunicarte: <a target="_blank" href="https://api.whatsapp.com/send?phone=+51946694407&text=Hola Dios te bendiga, vengo de la página Megaconstructores">+51 946 694 407</a>`,
    ],
  ],
  [
    "comunicar",
    [
      `Claro estimado, te brindo el número de WhatsApp: <a target="_blank" href="https://api.whatsapp.com/send?phone=+51946694407&text=Hola Dios te bendiga, vengo de la página Megaconstructores">+51 946 694 407</a>`,
    ],
  ],
  //
  [
    "Comprar por WhatsApp",
    [
      "Claro estimado puedes buscar en la página el producto que quieras comprar, vas abajo de la descripción del producto...",
      `<img src="../img/img9.png" alt="img" />`,
      `O sino este número de Whatsapp para que se pueda comprar <a target="_blank" href="https://api.whatsapp.com/send?phone=+51946694407&text=Hola Dios te bendiga, vengo de la página Megaconstructores">+51 946 694 407</a>`,
    ],
  ],
  [
    "Comprar en WhatsApp",
    [
      "Claro estimado puedes buscar en la página el producto que quieras comprar, vas abajo de la descripción del producto...",
      `<img src="../img/img9.png" alt="img" />`,
      `O sino este número de Whatsapp para que se pueda comprar <a target="_blank" href="https://api.whatsapp.com/send?phone=+51946694407&text=Hola Dios te bendiga, vengo de la página Megaconstructores">+51 946 694 407</a>`,
    ],
  ],
  [
    "WhatsApp",
    [
      "Claro estimado puedes buscar en la página el producto que quieras comprar, vas abajo de la descripción del producto...",
      `<img src="../img/img9.png" alt="img" />`,
      `O sino este número de Whatsapp para que se pueda comprar <a target="_blank" href="https://api.whatsapp.com/send?phone=+51946694407&text=Hola Dios te bendiga, vengo de la página Megaconstructores">+51 946 694 407</a>`,
    ],
  ],
  [
    "5",
    [
      "Claro estimado puedes buscar en la página el producto que quieras comprar, vas abajo de la descripción del producto...",
      `<img src="../img/img9.png" alt="img" />`,
      `O sino este número de Whatsapp para que se pueda realizar su compra <a target="_blank" href="https://api.whatsapp.com/send?phone=+51946694407&text=Hola Dios te bendiga, vengo de la página Megaconstructores">+51 946 694 407</a>`,
    ],
  ],
  [
    "Cinco",
    [
      "Claro estimado puedes buscar en la página el producto que quieras comprar, vas abajo de la descripción del producto...",
      `<img src="../img/img9.png" alt="img" />`,
      `O sino este número de Whatsapp para que se pueda realizar su compra <a target="_blank" href="https://api.whatsapp.com/send?phone=+51946694407&text=Hola Dios te bendiga, vengo de la página Megaconstructores">+51 946 694 407</a>`,
    ],
  ],
  //
  [
    "Tengo una consulta",
    [
      "Claro, que consulta tienes?",
      "Puedes seleccionar una de estas opciones por favor:",
      `
      1. Comprar en la Página Web <br>
      2. Comprar por Mayor <br>
      3. Visitar tienda <br>
      4. Hacer una Cotización <br>
      5. Comprar por WhatsApp 
      `,
    ],
  ],
  [
    "consulta",
    [
      "Claro, que consulta tienes?",
      "Puedes seleccionar una de estas opciones por favor:",
      `
      1. Comprar en la Página Web <br>
      2. Comprar por Mayor <br>
      3. Visitar tienda <br>
      4. Hacer una Cotización <br>
      5. Comprar por WhatsApp 
      `,
    ],
  ],
  //
  ["jajaja", "De que te ries jsjs?", "Te parezco gracioso jsjs"],
  ["jjsjs", "De que te ries jsjs?", "Te parezco gracioso jsjs"],
  ["ja", "De que te ries jsjs?", "Te parezco gracioso jsjs"],
  ["jaja", "De que te ries jsjs?", "Te parezco gracioso jsjs"],
  ["jjj", "De que te ries jsjs?", "Te parezco gracioso jsjs"],
  ["jjj", "De que te ries jsjs?", "Te parezco gracioso jsjs"],
  //
  [
    "Descuento",
    [
      "Para el tema de descuento, puedes comunicarte y escribirnos al WhatsApp: ",
      `<a target="_blank" href="https://api.whatsapp.com/send?phone=+51946694407&text=Hola Dios te bendiga, vengo de la página Megaconstructores">+51 946 694 407</a>`,
    ],
  ],
  //
  ["Quien es la felicidad", ["Cristo Jesús es la Felicidad :)"]],
  [
    "buen servicio",
    ["No hay de que estimado, estamos para mejorar, Dios te bendiga!"],
  ],
  ["gracias", ["De nada estimado estoy para ayudar, que Dios te bendiga :)"]],
  [
    "Muchas gracias estimado me comunicare",
    ["De nada estimado estoy para ayudar, que Dios te bendiga :)"],
  ],
  [
    "Te agradezco",
    ["De nada estimado estoy para ayudar, que Dios te bendiga :)"],
  ],
  ["chau", ["Igualmente estimado, que Dios te bendiga :)"]],
];

const botMessageDNU = [
  [
    `Losiento, no entiendo`,
    ` Prueba con una de estas opciones... <br>
    1. Comprar en la Página Web <br>
    2. Comprar por Mayor <br>
    3. Visitar tienda <br>
    4. Hacer una Cotización <br>
    5. Comprar por WhatsApp 
      
  `,
  ],
  [
    "No entiendo, podrias seleccionar algunas de estas opciones",
    ` Prueba con una de estas opciones... <br>
    1. Comprar en la Página Web <br>
    2. Comprar por Mayor <br>
    3. Visitar tienda <br>
    4. Hacer una Cotización <br>
    5. Comprar por WhatsApp    
  `,
  ],
];

btnSendChat.addEventListener("click", (e) => {
  e.preventDefault();
  if (textChat.value.trim() == "") {
    alert("Por favor ingrese un mensaje");
  } else {
    funcMessageYou(textChat.value);

    let getMessage = saveMessages[saveMessages.length - 1].toLowerCase(); // normaliza a minúsculas

    let responseBot =
      botMessageDNU[Math.floor(Math.random() * botMessageDNU.length)]; // respuesta por defecto

    // buscar coincidencias en el array 'response'
    for (let i = 0; i < response.length; i++) {
      let keyWord = response[i][0].toLowerCase(); // "hola"

      if (getMessage.includes(keyWord)) {
        responseBot = response[i][1]; // la respuesta correspondiente
        break; // salimos del bucle al encontrar la primera coincidencia
      }
    }
    setTimeout(() => {
      // Si la respuesta es un array de varios mensajes
      if (Array.isArray(responseBot)) {
        responseBot.forEach((message, index) => {
          setTimeout(() => {
            funcMessageBot(message); // Muestra cada mensaje como burbuja individual
          }, 500 * index); // Da un pequeño delay entre cada mensaje
        });
      } else {
        // Si es solo un string, muestra como una sola burbuja
        funcMessageBot(responseBot);
      }
    }, 1000);
  }
});
