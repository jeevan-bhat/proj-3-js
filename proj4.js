const loadbutton=document.getElementById('loadbutton');
const loader=document.getElementById('loader');
const form=document.getElementById('my-form');
loadbutton.addEventListener('click',()=>{
    loadbutton.disabled=true;
    loader.style.display='inline-block';

    setTimeout(() => {
        loadbutton.disabled=false;
    loader.style.display='none';
    form.reset();
    }, 1000);
}
)