let previews = document.querySelectorAll('.preview-list a');
let activePhoto = document.querySelector('.active-photo');

for (let preview of previews) {
    preview.onclick = function(evt) {
        evt.preventDefault();

        activePhoto.src = preview.href;
        document.querySelector('.preview-list .active-item').classList.remove('active-item');
        preview.classList.add('active-item');
    }
}