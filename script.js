// 等待DOM加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 1. 移动端汉堡菜单（所有页面通用）
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const nav = document.getElementById('nav');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileMenuBtn && nav) {
        mobileMenuBtn.addEventListener('click', function() {
            nav.classList.toggle('active');
            this.querySelector('i').classList.toggle('fa-bars');
            this.querySelector('i').classList.toggle('fa-times');
        });

        // 点击导航链接关闭移动端菜单
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                if (window.innerWidth <= 768 && nav) {
                    nav.classList.remove('active');
                    if (mobileMenuBtn) {
                        mobileMenuBtn.querySelector('i').classList.remove('fa-times');
                        mobileMenuBtn.querySelector('i').classList.add('fa-bars');
                    }
                }
            });
        });
    }

    // 2. 轮播图功能（仅首页有，自动判断元素是否存在，不影响其他页面）
    const bannerSlides = document.querySelectorAll('.banner-slide');
    const bannerDots = document.querySelectorAll('.banner-dot');
    let currentSlide = 0;
    const slideCount = bannerSlides.length;

    if (bannerSlides.length > 0 && bannerDots.length > 0) {
        function switchSlide(index) {
            bannerSlides.forEach(slide => slide.classList.remove('active'));
            bannerDots.forEach(dot => dot.classList.remove('active'));
            bannerSlides[index].classList.add('active');
            bannerDots[index].classList.add('active');
            currentSlide = index;
        }

        function nextSlide() {
            currentSlide = (currentSlide + 1) % slideCount;
            switchSlide(currentSlide);
        }

        bannerDots.forEach(dot => {
            dot.addEventListener('click', function() {
                const index = parseInt(this.dataset.index);
                switchSlide(index);
            });
        });

        setInterval(nextSlide, 3000);
    }

    // 3. 多页面导航高亮（核心修改：根据当前页面URL匹配导航）
    if (navLinks.length > 0) {
        // 获取当前页面文件名（如index.html、intro.html）
        const currentPage = window.location.pathname.split('/').pop();
        // 遍历导航链接，匹配则添加高亮
        navLinks.forEach(link => {
            const linkHref = link.getAttribute('href');
            // 处理首页特殊情况（index.html 或 空链接）
            const isHome = (currentPage === 'index.html' || currentPage === '') && (linkHref === 'index.html' || linkHref === '#');
            // 其他页面直接匹配文件名
            const isMatch = linkHref === currentPage;

            if (isHome || isMatch) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }

    // 4. 导航栏滚动阴影（所有页面通用）
    const header = document.getElementById('header');
    if (header) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 100) {
                header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
            } else {
                header.style.boxShadow = '0 2px 5px rgba(0,0,0,0.1)';
            }
        });
    }

    // 5. 在线服务表单提交验证（所有页面有表单则生效）
    const serviceForm = document.getElementById('serviceForm');
    if (serviceForm) {
        serviceForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('name').value.trim();
            const phone = document.getElementById('phone').value.trim();
            if (!name) {
                alert('请输入您的姓名！');
                return;
            }
            if (!phone) {
                alert('请输入您的联系电话！');
                return;
            }
            alert('您的申请已提交成功！寺院工作人员将在1-2个工作日内与您联系，感谢您的信任与支持。');
            this.reset();
        });
    }
});// JavaScript Document