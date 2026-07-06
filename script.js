async function send(event) {
    event.preventDefault();
    const userPrompt = document.getElementById("userPrompt");
    const chatSec = document.getElementById("chat-sec");
    const submit = document.getElementById("submit");
    chatSec.innerHTML += `<p class="userRes">${userPrompt.value}</p>`;
    userPrompt.value = "";
    chatSec.scrollTop = chatSec.scrollHeight;
    submit.innerText = "Loading...";
    submit.disabled = true;
    const url = "http://localhost:3000/chat";
    const obj = {userPrompt: userPrompt.value};
    const res = await fetch(url, {
        method: "POST", headers: {"Content-Type":"application/json"}, body: JSON.stringify(obj)
    });
    const resJSON = await res.json();
    chatSec.innerHTML += `<p class="aiRes">${resJSON.aiRes}</p>`;
    chatSec.scrollTop = chatSec.scrollHeight;
    submit.innerText = "Send";
    submit.disabled = false;
}
document.getElementById("submit").addEventListener("click", send);