const quizes = document.querySelector('.quizes')
const quizesContainer = quizes?.querySelector(':scope > div')
const leftBtn = quizes?.querySelector('.scroll-left-btn')
const rightBtn = quizes?.querySelector('.scroll-right-btn')
const topLink = document.querySelector('.footer-bottom a[href="#top"]')

topLink?.addEventListener('click', event => {
    event.preventDefault()
    window.scrollTo({ top: 0, behavior: 'smooth' })
})

if (quizes && quizesContainer && leftBtn && rightBtn) {
    const updateButtons = () => {
        const maxScroll = quizesContainer.scrollWidth - quizesContainer.clientWidth
        const atStart = quizesContainer.scrollLeft <= 1
        const atEnd = maxScroll <= 1 || quizesContainer.scrollLeft >= maxScroll - 1
        quizes.classList.toggle('at-start', atStart)
        quizes.classList.toggle('at-end', atEnd)
        leftBtn.style.display = atStart ? 'none' : 'block'
        rightBtn.style.display = atEnd ? 'none' : 'block'
    }

    leftBtn.onclick = () => quizesContainer.scrollBy({ left: -300, behavior: 'smooth' })
    rightBtn.onclick = () => quizesContainer.scrollBy({ left: 300, behavior: 'smooth' })
    quizesContainer.addEventListener('scroll', updateButtons)
    window.addEventListener('resize', updateButtons)
    updateButtons()
}
