
// let speech=new SpeechSynthesisUtterance();

// let voices=[];

// let voiceSelect=document.querySelector("select");

// window.speechSynthesis.onvoiceschanged=()=>{
//     voices=window.speechSynthesis.getVoices();
//     speech.voice=voices[0];

//     voices.forEach((voice,i)=>(voiceSelect.options[i]= new Option(voice.name,i)));
// };

// voiceSelect.addEventListener("change",()=>{
//     speech.voice=voices[voiceSelect.value];
// })

// document.querySelector("button").addEventListener("click",()=>{
//     speech.text=document.querySelector("textarea").value;
//     window.speechSynthesis.speak(speech)
// })

// button.addEventListener("click", () => {
//     speech.text = document.querySelector("textarea").value;
//     window.speechSynthesis.speak(speech);

//     // add playing effect
//     button.classList.add("playing");
// });

// // remove effect when speech ends
// speech.onend = () => {
//     button.classList.remove("playing");
// };

let speech = new SpeechSynthesisUtterance();

let voices = [];

let voiceSelect = document.querySelector("select");
const button = document.querySelector("button"); // ✅ define button once

window.speechSynthesis.onvoiceschanged = () => {
    voices = window.speechSynthesis.getVoices();
    speech.voice = voices[0];

    voices.forEach((voice, i) => (voiceSelect.options[i] = new Option(voice.name, i)));
};

voiceSelect.addEventListener("change", () => {
    speech.voice = voices[voiceSelect.value];
});

// ✅ only one click event
button.addEventListener("click", () => {
    speech.text = document.querySelector("textarea").value;
    window.speechSynthesis.speak(speech);

    // add playing effect
    button.classList.add("playing");
});

// ✅ remove effect when speech ends
speech.onend = () => {
    button.classList.remove("playing");
};

