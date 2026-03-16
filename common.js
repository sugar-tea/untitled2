// ===================== 滚动动画 + 回到顶部 =====================
const sections = document.querySelectorAll('.section');
const backTop = document.querySelector('.back-top');

window.addEventListener('scroll', () => {
    sections.forEach(sec => {
        const top = window.scrollY;
        const offset = sec.offsetTop - 500;
        if (top >= offset) {
            sec.classList.add('show');
        }
    });

    if (window.scrollY > 300) {
        backTop.classList.add('show');
    } else {
        backTop.classList.remove('show');
    }
});

backTop.addEventListener('click', () => {
    window.scrollTo({ top: 0 });
});

// ===================== 图片预览模态框 =====================
const modal = document.createElement('div');
modal.className = 'modal';
modal.innerHTML = '<span class="close">&times;</span><img id="modalImg">';
document.body.appendChild(modal);

const modalImg = document.getElementById('modalImg');
const close = document.querySelector('.close');

document.querySelectorAll('img').forEach(img => {
    img.addEventListener('click', () => {
        modal.style.display = 'flex';
        modalImg.src = img.src;
    });
});

close.addEventListener('click', () => {
    modal.style.display = 'none';
});

modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.style.display = 'none';
});

// ===================== 登录权限控制（核心） =====================
window.addEventListener('DOMContentLoaded', () => {
    const isLogin = localStorage.getItem('isLogin') === 'true';
    const nowPage = location.pathname.split('/').pop();

    // 不需要登录的页面
    const freePages = ['login.html', 'register.html'];

    // 如果没登录，且当前不是登录/注册页 → 强制跳去登录
    if (!isLogin && !freePages.includes(nowPage)) {
        location.href = 'login.html';
        return;
    }

    // 导航显示 用户名 / 退出
    const loginLink = document.getElementById('loginLink');
    if (loginLink) {
        const loginName = localStorage.getItem('loginName') || '游客';
        if (isLogin) {
            loginLink.innerHTML = `您好，${loginName} | <span style='color:#ffd700;cursor:pointer' onclick='logout()'>退出</span>`;
        } else {
            loginLink.innerHTML = '登录';
        }
    }
});

// 退出登录
function logout() {
    localStorage.removeItem('isLogin');
    localStorage.removeItem('loginName');
    location.href = 'login.html';
}