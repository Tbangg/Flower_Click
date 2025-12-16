const app = document.getElementById('app');

const COLORS = [
    ['#ff6b9d', '#c44569'],
    ['#4facfe', '#00f2fe'],
    ['#43e97b', '#38f9d7'],
    ['#fa709a', '#fee140'],
    ['#a8edea', '#fed6e3'],
    ['#fccb90', '#d57eeb']
];

function randomColor(){
    return COLORS[Math.floor(Math.random() * COLORS.length)];
}

function spawnFlower(x, y){
    const flower = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    flower.classList.add('flower');
    flower.setAttribute('width','100');
    flower.setAttribute('height','100');
    flower.setAttribute('viewBox','0 0 100 100');
    flower.style.left = x+'px';
    flower.style.top = y+'px';

    const defs = document.createElementNS("http://www.w3.org/2000/svg",'defs');
    const [color1, color2] = randomColor();

    // Tâm hoa
    const center = document.createElementNS("http://www.w3.org/2000/svg",'circle');
    center.setAttribute('cx','50');
    center.setAttribute('cy','50');
    center.setAttribute('r','8');
    center.setAttribute('fill','#fff176');
    center.setAttribute('opacity','0.9');

    // Tạo 8 cánh hoa
    for(let i=0;i<8;i++){
        const angle = (i * 360 / 8);
        
        // Gradient cho mỗi cánh
        const gradId = `grad_${Date.now()}_${i}_${Math.random()}`;
        const grad = document.createElementNS("http://www.w3.org/2000/svg",'radialGradient');
        grad.setAttribute('id', gradId);
        
        const stop1 = document.createElementNS("http://www.w3.org/2000/svg",'stop');
        stop1.setAttribute('offset','0%');
        stop1.setAttribute('stop-color','#ffffff');
        stop1.setAttribute('stop-opacity','0.8');
        
        const stop2 = document.createElementNS("http://www.w3.org/2000/svg",'stop');
        stop2.setAttribute('offset','40%');
        stop2.setAttribute('stop-color',color1);
        
        const stop3 = document.createElementNS("http://www.w3.org/2000/svg",'stop');
        stop3.setAttribute('offset','100%');
        stop3.setAttribute('stop-color',color2);
        
        grad.appendChild(stop1);
        grad.appendChild(stop2);
        grad.appendChild(stop3);
        defs.appendChild(grad);

        // Cánh hoa hình ellipse
        const petal = document.createElementNS("http://www.w3.org/2000/svg",'ellipse');
        petal.setAttribute('cx','50');
        petal.setAttribute('cy','25');
        petal.setAttribute('rx','12');
        petal.setAttribute('ry','25');
        petal.setAttribute('fill',`url(#${gradId})`);
        petal.setAttribute('transform',`rotate(${angle} 50 50)`);
        petal.setAttribute('opacity','0.85');
        
        flower.appendChild(defs);
        flower.appendChild(petal);
    }

    flower.appendChild(center);
    app.appendChild(flower);

    requestAnimationFrame(()=>flower.classList.add('bloom'));
    flower.addEventListener('animationend',()=>flower.remove());
}

app.addEventListener('click',(e)=>{
    spawnFlower(e.clientX, e.clientY);
});

// Tạo hiệu ứng chào mừng
setTimeout(() => {
    for(let i = 0; i < 5; i++) {
        setTimeout(() => {
            const x = Math.random() * window.innerWidth;
            const y = Math.random() * window.innerHeight;
            spawnFlower(x, y);
        }, i * 200);
    }
}, 500);