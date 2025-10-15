import { Contents } from './contents'
import './style.css'


const num = Contents.ITEM_NUM;
for(let i = 0; i < num; i++) {
  const t = document.createElement('div');
  t.classList.add('l-text')
  document.body.append(t);
}

document.querySelectorAll('.l-text').forEach((val,i) => {
  new Contents({
    el:val,
    id:i,
  })
})

