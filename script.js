/*이미지 복사해서 화면 채우기: html에는 110개만 두고, 여기서 복사본을 만듦 (넘치는 건 css가 알아서 숨김)*/
const COPIES = 30;/*총 몇 세트를 만들지 (큰 모니터에서도 비면 숫자를 늘리기)*/
const wrap = document.querySelector(".wrap");
const originals = [...wrap.children];
for (let i = 1; i < COPIES; i++) {
    originals.forEach(el => wrap.appendChild(el.cloneNode(true)));
}

/*모든 이미지 선택하기*/document.querySelectorAll("img").forEach(img => {
    let scale = 1;/*기본 이미지 사이즈 정하기 1은 원본 사이즈*/

    img.addEventListener("wheel", function(e) {
        e.preventDefault();

        scale += e.deltaY < 0 ? 0.05 : -0.05;

        scale = Math.min(Math.max(scale, 0.5), 50);

        img.style.transform = `scale(${scale})`;
    }, { passive: false });
});
