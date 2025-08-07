const shareIcon = document.querySelector('.share-icon-img')
const floatContainer = document.querySelector('.floating-share-container')


shareIcon.addEventListener('click', () => {
    floatContainer.classList.toggle('show')
    console.log(`Icon button was clicked`);
})