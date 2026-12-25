const getRippleTarget = target =>
    (target instanceof Element ? target : target?.parentElement)?.closest(
        '.create-btn-ripple, .ripple, .search form button[type="submit"], .quiz-card .edit-btn, .quiz-card .delete-btn',
    )

document.addEventListener('pointerdown', event => {
    const button = getRippleTarget(event.target)
    if (!button) return

    const { left, top, width, height } = button.getBoundingClientRect()
    const size = Math.max(width, height)
    const ripple = document.createElement('span')
    ripple.className = 'ripple-effect'
    ripple.style.width = ripple.style.height = `${size}px`
    ripple.style.left = `${event.clientX - left - size / 2}px`
    ripple.style.top = `${event.clientY - top - size / 2}px`
    button.append(ripple)
    ripple.addEventListener('animationend', () => ripple.remove(), { once: true })
})

document.addEventListener('click', event => {
    const target = getRippleTarget(event.target)
    if (event.button !== 0 || event.detail === 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return

    if (target instanceof HTMLButtonElement && target.classList.contains('ripple') && target.form) {
        event.preventDefault()
        window.setTimeout(() => target.form.requestSubmit(target), 180)
        return
    }

    if (!(target instanceof HTMLAnchorElement)) return
    event.preventDefault()
    window.setTimeout(() => window.location.assign(target.href), 180)
})
