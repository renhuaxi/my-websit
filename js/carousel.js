// 轮播图组件

class Carousel {
  constructor(element, options = {}) {
    this.carousel = element;
    this.slides = this.carousel.querySelectorAll('.carousel-slide');
    this.indicators = this.carousel.querySelectorAll('.carousel-indicator');
    this.prevBtn = this.carousel.querySelector('.carousel-arrow.prev');
    this.nextBtn = this.carousel.querySelector('.carousel-arrow.next');
    
    this.currentSlide = 0;
    this.slideCount = this.slides.length;
    this.autoplayInterval = null;
    this.options = {
      autoplay: true,
      interval: 5000,
      ...options
    };
    
    this.init();
  }
  
  init() {
    // 显示第一张幻灯片
    this.showSlide(0);
    
    // 绑定事件
    this.bindEvents();
    
    // 自动播放
    if (this.options.autoplay) {
      this.startAutoplay();
    }
  }
  
  bindEvents() {
    // 指示器点击
    this.indicators.forEach((indicator, index) => {
      indicator.addEventListener('click', () => {
        this.goToSlide(index);
      });
    });
    
    // 上一张/下一张按钮
    if (this.prevBtn) {
      this.prevBtn.addEventListener('click', () => this.prevSlide());
    }
    if (this.nextBtn) {
      this.nextBtn.addEventListener('click', () => this.nextSlide());
    }
    
    // 触摸滑动支持
    let touchStartX = 0;
    let touchEndX = 0;
    
    this.carousel.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    
    this.carousel.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      this.handleSwipe(touchStartX, touchEndX);
    }, { passive: true });
    
    // 鼠标悬停时暂停自动播放
    this.carousel.addEventListener('mouseenter', () => {
      this.stopAutoplay();
    });
    
    this.carousel.addEventListener('mouseleave', () => {
      if (this.options.autoplay) {
        this.startAutoplay();
      }
    });
  }
  
  handleSwipe(startX, endX) {
    const swipeThreshold = 50;
    const diff = startX - endX;
    
    if (Math.abs(diff) > swipeThreshold) {
      if (diff > 0) {
        this.nextSlide();
      } else {
        this.prevSlide();
      }
    }
  }
  
  showSlide(index) {
    // 移除所有活动状态
    this.slides.forEach(slide => slide.classList.remove('active'));
    this.indicators.forEach(indicator => indicator.classList.remove('active'));
    
    // 添加当前活动状态
    this.slides[index].classList.add('active');
    if (this.indicators[index]) {
      this.indicators[index].classList.add('active');
    }
    
    this.currentSlide = index;
  }
  
  nextSlide() {
    const next = (this.currentSlide + 1) % this.slideCount;
    this.goToSlide(next);
  }
  
  prevSlide() {
    const prev = (this.currentSlide - 1 + this.slideCount) % this.slideCount;
    this.goToSlide(prev);
  }
  
  goToSlide(index) {
    this.showSlide(index);
    this.resetAutoplay();
  }
  
  startAutoplay() {
    this.stopAutoplay();
    this.autoplayInterval = setInterval(() => {
      this.nextSlide();
    }, this.options.interval);
  }
  
  stopAutoplay() {
    if (this.autoplayInterval) {
      clearInterval(this.autoplayInterval);
      this.autoplayInterval = null;
    }
  }
  
  resetAutoplay() {
    if (this.options.autoplay) {
      this.startAutoplay();
    }
  }
}

// 初始化轮播图
document.addEventListener('DOMContentLoaded', function() {
  const carouselElement = document.querySelector('.carousel');
  if (carouselElement) {
    new Carousel(carouselElement, {
      autoplay: true,
      interval: 5000
    });
  }
});
