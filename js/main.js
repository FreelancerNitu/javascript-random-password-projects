function generate(){
  let chars = "ABCDEFGHIJKLMNOPQRST7UVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let pass = "";

  for(let i = 0; i < 8; i++){
   pass += chars[Math.floor(Math.random()*chars.length)];
  }

  document.getElementById("password").innerText = pass;
}