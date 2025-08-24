import {
utils,
stagger,
onScroll,
createTimeline,
animate } from
'https://assets.codepen.io/1137/anime.esm.min.js';

let tl = null;
let activeCardAnimation = null;
const windowWidth = window.innerWidth;
const windowHeight = window.innerHeight;
let selectCardNum = 0;

utils.set('.card', {
  rotate: () => utils.random(-1, 1, 2),
  rotateZ: () => utils.random(-1, 1, 2),
  rotateY: 180,
  y: stagger(.5),
  z: stagger(5) });


utils.set('.front', { filter: stagger([.75, 1]) });
utils.set('.back', { filter: stagger([1, .75]) });


tl = createTimeline({
  defaults: {
    ease: 'linear',
    duration: 500,
    composition: 'blend' },

  onComplete: () => setupCardClickHandlers() }).

add('.card', {
  rotate: 0,
  rotateZ: { to: stagger([0, -360], { from: 'last' }), ease: 'inOut(2)' },
  y: { to: '-60%', duration: 400 },
  transformOrigin: ['50% 100%', '50% 50%'],
  delay: stagger(1, { from: '`first`' }) },
0).
pause();


utils.$('.card').forEach($card => {
  $card.onmouseenter = () => animate($card, {
    y: '-70%', duration: 350, composition: 'blend' });

  $card.onmouseleave = () => animate($card, {
    y: '-60%', duration: 750, composition: 'blend', delay: 75 });

});

function setupCardClickHandlers() {
  utils.$('.card').forEach($card => {
    // 添加触摸事件支持
    $card.addEventListener("touchstart", (e) => {
      e.preventDefault(); // 防止默认的触摸行为
      if (activeCardAnimation && !activeCardAnimation.completed) {
        return;
      }
      selectCardNum += 1;
      const cardAnimation = createCardAnimation($card, selectCardNum);
      activeCardAnimation = cardAnimation;
      cardAnimation.play();
    }, { passive: false });
    
    // 保留点击事件以支持桌面端
    $card.addEventListener("click", () => {
      if (activeCardAnimation && !activeCardAnimation.completed) {
        return;
      }
      selectCardNum += 1;
      const cardAnimation = createCardAnimation($card, selectCardNum);
      activeCardAnimation = cardAnimation;
      cardAnimation.play();
    });
  });
};

function createCardAnimation($card, num) {
  const animation = createTimeline({
    defaults: {
      ease: 'easeInOutQuad',
      duration: 800 } });



  animation.add($card, {
    top: `${windowHeight}px`,
    rotate: 0,
    rotateZ: 0,
    duration: 300 }).

  add($card, {
    top: `${windowHeight}px`,
    rotateY: 0,
    rotate: 0,
    rotateZ: 0,
    z: 100 + num,
    scale: 1,
    duration: 0,
    opacity: 0,
    transformOrigin: ['50% 50%'] }).

  add($card, {
    top: '50%',
    left: '50%',
    scale: 1.3,
    translateX: `-${50 / 1.3}%`,
    opacity: 1,
    rotate: 0,
    rotateZ: 0,
    duration: 400,
    transformOrigin: ['50% 50%'] });

  return animation;
}


utils.$('.stack').forEach($stack => {
  $stack.addEventListener("click", () => {
    if (!tl.began) {
      tl.play();
    }
  });
});
