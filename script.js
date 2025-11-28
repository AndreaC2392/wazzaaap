// recupeare gli elementi di interesse // 
// serve per interagire con òe varie cose di input, il tyatso invio, la casella per scrivere
// e la chat box, perchè i messaggi devono comparire
// const è il comando di js
const input =  document.querySelector('input')
const button = document.querySelector('button')
const chatbox = document.querySelector('.chat-box')

const messages = [
    {
        type: 'sent',
        text: 'ciao bello, come stai?',
        time: '24/11/2025 18:00'
    },
    {
        type: 'received',
        text: 'tutto bene, tu??',
        time: '24/11/2025 18:30'
    }
]

//  OPERAZIONE DI AVVIO PAGINA
// prima cosa si svuota la chat, dicendo che l'HTML è vuoto
chatbox.innerHTML = '';

// impostare il far comparire il fumetto per ogni nuoivo messaggio

for (const message of messages) {
    chatbox.innerHTML += `
    <div class="chat-row ${message.type}">
        <div class="chat-message">
           <p>${message.text}</p> 
           <time datetime="${message.time}">
            ${message.time}          
           </time>
        </div>
     </div> `
}

// impostrare il funzionamento del tatso invio
button.addEventListener('click', function (){
    //recupero il testo inserito dall'utente
    const insertedtext = input.value.trim();   //trim toglie tutti gli spazi prima e dopo un testo

    // se non c'è tetso, annulla la funzione invio
    if (insertedtext ==='') return

 // creare un nuovo messaggio
 const newmessage = {
    type: 'sent',
    text: insertedtext,
    time: new Date().toLocaleString() 
 }
 //aggiungo il nuovo messaggio alla lista dei messaggi
 messages.push(newmessage)  //push indica che il nuovo va dopo

 //svuoto la chat
  chatbox.innerHTML = '';

  //per ciascuno dei messaggi..
  for (const message of messages) {
    chatbox.innerHTML += `
    <div class="chat-row ${message.type}">
        <div class="chat-message">
           <p>${message.text}</p> 
           <time datetime="${message.time}">
            ${message.time}          
           </time>
        </div>
     </div> `
 }

 //imposto che la casella di input torni vuota dopo l'invio
 input.value = '';

 //imposto che dopo l'invio non si debba ricliccare per scrivere

 input.focus()

 //scorrimento automatico della chat

 chatbox.scrollTop = chatbox.scrollHeight

 //inviare col tasto invio

 input.addEventListener('keydown', function (event){
    if (event.key === 'enter') 
 })
})





