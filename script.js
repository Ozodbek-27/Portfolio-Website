// Mobile Menu Toggle
const menuIcon = document.getElementById('menu-icon')
const navLinks = document.querySelector('.nav-links')

menuIcon.addEventListener('click', () => {
	navLinks.classList.toggle('active')

	// Icon o'zgarishi
	if (navLinks.classList.contains('active')) {
		menuIcon.classList.remove('fa-bars')
		menuIcon.classList.add('fa-times')
	} else {
		menuIcon.classList.remove('fa-times')
		menuIcon.classList.add('fa-bars')
	}
})

// Nav links bosilganda menyuni yopish
navLinks.querySelectorAll('a').forEach(link => {
	link.addEventListener('click', () => {
		navLinks.classList.remove('active')
		menuIcon.classList.remove('fa-times')
		menuIcon.classList.add('fa-bars')
	})
})

// Scroll effekt - Header
let lastScroll = 0
const header = document.querySelector('header')

window.addEventListener('scroll', () => {
	const currentScroll = window.pageYOffset

	if (currentScroll > 100) {
		header.style.padding = '0.5rem 1.5rem'
		header.style.top = '0.8rem'
	} else {
		header.style.padding = '0.8rem 2rem'
		header.style.top = '1.5rem'
	}

	lastScroll = currentScroll
})

// Scroll reveal animatsiya
const observerOptions = {
	threshold: 0.1,
	rootMargin: '0px 0px -100px 0px',
}

const observer = new IntersectionObserver(entries => {
	entries.forEach(entry => {
		if (entry.isIntersecting) {
			entry.target.style.opacity = '1'
			entry.target.style.transform = 'translateY(0)'
		}
	})
}, observerOptions)

// Barcha kartochkalarni kuzatish
document.querySelectorAll('.grid-card, .project-card').forEach(card => {
	card.style.opacity = '0'
	card.style.transform = 'translateY(30px)'
	card.style.transition = 'all 0.6s ease'
	observer.observe(card)
})

// Form yuborilganda
const contactForm = document.querySelector('.contact form')
if (contactForm) {
	contactForm.addEventListener('submit', e => {
		const submitBtn = contactForm.querySelector('button[type="submit"]')
		submitBtn.innerHTML =
			'<i class="fa-solid fa-spinner fa-spin"></i> Yuborilmoqda...'
		submitBtn.disabled = true
	})
}

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
	anchor.addEventListener('click', function (e) {
		e.preventDefault()
		const target = document.querySelector(this.getAttribute('href'))
		if (target) {
			target.scrollIntoView({
				behavior: 'smooth',
				block: 'start',
			})
		}
	})
})

// Typing effect (Opsional)
const typingText = document.querySelector('.info-box h1')
if (typingText) {
	const text = typingText.textContent
	typingText.textContent = ''
	let i = 0

	function typeWriter() {
		if (i < text.length) {
			typingText.textContent += text.charAt(i)
			i++
			setTimeout(typeWriter, 100)
		}
	}

	setTimeout(typeWriter, 500)
}
