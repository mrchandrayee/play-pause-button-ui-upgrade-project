const controls=[
  {input:document.querySelector("#basic-play"),status:document.querySelector("#basic-status")},
  {input:document.querySelector("#premium-play"),status:document.querySelector("#premium-status")}
];
controls.forEach(({input,status})=>{
  input.addEventListener("change",()=>{
    status.textContent=input.checked?"Playing":"Paused";
  });
});