// App behaviour for the birthday invite
document.addEventListener('DOMContentLoaded',()=>{
  const confirmBtn = document.getElementById('confirmBtn')
  const celebrate = document.getElementById('celebrate')
  const heart = document.getElementById('heart')
  const greeting = document.getElementById('greeting')
  const calendarBtn = document.getElementById('calendarBtn')

  confirmBtn.addEventListener('click',()=>{
    // change visible text
    celebrate.classList.remove('hidden')
    greeting.classList.add('hidden')
    confirmBtn.classList.add('hidden')

    // animate heart
    heart.classList.remove('animate')
    // force reflow to restart animation when pressed again
    void heart.offsetWidth
    heart.classList.add('animate')

    // small confetti-like pulse on body
    document.body.animate([
      {filter:'brightness(1)'},
      {filter:'brightness(1.06)'},
      {filter:'brightness(1)'}
    ],{duration:700,iterations:1})
  })

  // Build Google Calendar link
  const start = '20260325T191500' // local time (Asia/Jerusalem)
  const end = '20260325T211500'
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: '', // empty title as requested
    dates: `${start}/${end}`,
    location: 'גורדון 17, תל אביב יפו',
    ctz: 'Asia/Jerusalem'
  })
  const href = `https://www.google.com/calendar/render?${params.toString()}`
  calendarBtn.setAttribute('href', href)
})