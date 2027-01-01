const wishes = [
  ['愿你闪闪发光', 'This is your year to shine.'],
  ['愿你自由又尽兴', 'Here’s to living life on your terms.'],
  ['愿你常有好消息', 'May good news find you often.'],
  ['愿你遇见好风景', 'May the view take your breath away.'],
  ['愿你有梦也有闲', 'Here’s to big dreams and slow mornings.'],
  ['愿你一路有花开', 'May flowers bloom along your path.'],
  ['愿你所爱皆有回响', 'May the love you give come back to you.'],
  ['愿你每天都想跳舞', 'May every day make you want to dance.'],
  ['愿你一觉到天亮', 'Here’s to sleeping soundly till sunrise.'],
  ['愿你和想念的人重逢', 'Here’s to being together again.']
]

export function greetings(){
  const lang = document.querySelector('#lang')
  const text = document.querySelector('#message')
  const root = document.documentElement
  let en = !navigator.language.startsWith('zh')
  try {
    const saved = localStorage.getItem('disco-language')
    if(saved) en = saved === 'en'
  } catch {}
  let current = -1, last = -1, bag = []
  const title=text.parentElement
  let nextAt=0
  text.onanimationend=()=>delete title.dataset.old
  function render(roll=false){
    delete title.dataset.old
    if(roll)title.dataset.old=text.textContent
    nextAt=performance.now()+4000
    document.querySelector('#audio').setAttribute('aria-label',en?'Toggle sound':'开启或关闭声音')
    root.lang = en ? 'en' : 'zh-CN'
    document.title = 'Astra Disco · 2027'
    lang.setAttribute('aria-label', en ? '切换到中文' : 'Switch to English')
    document.querySelector('#switch').setAttribute('aria-label', en ? 'Switch from 2026 to 2027' : '从 2026 切换到 2027')
    document.querySelector('#notice').textContent = en ? 'Enable WebGL 2 and reload to play.' : '请开启浏览器的 WebGL 2 硬件加速后刷新页面。'
    text.textContent = current < 0 ? (en ? 'Ring in' : '请开启你的') : wishes[current][Number(en)]

  }
  render()
  lang.onclick = e => {
    en = e.target.lang ? e.target.lang === 'en' : !en
    try { localStorage.setItem('disco-language',en?'en':'zh') } catch {}
    render()
  }
  document.addEventListener('visibilitychange',()=>{nextAt=performance.now()+4000})
  return (active,settled,dark,now,reduced) => {
    if(dark!==root.classList.contains('night')){
      root.classList.toggle('night',dark)
      document.body.classList.toggle('on',dark)
    }
    if(!settled){nextAt=now+4000;return}
    if(active===(current>=0)&&(!active||reduced||now<nextAt))return
    if(active){
      if(!bag.length){
        bag = wishes.map((_,i)=>i)
        for(let i=bag.length-1;i>0;i--){
          const j=Math.floor(Math.random()*(i+1))
          ;[bag[i],bag[j]]=[bag[j],bag[i]]
        }
        const first = last < 0 ? bag.indexOf(0) : bag[0]===last ? 1 : 0
        ;[bag[first],bag[0]]=[bag[0],bag[first]]
      }
      current = last = bag.shift()
    }else current = -1
    render(!reduced)
  }
}
