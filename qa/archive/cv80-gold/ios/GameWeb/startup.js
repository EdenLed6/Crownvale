
window.addEventListener('error',function(){
 const loading=document.getElementById('bootText');
 if(loading)loading.textContent='The 3D world could not load. Use a current browser or Android WebView with WebGL enabled, then reopen the game.';
});
