import './style.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'

// Import Bootstrap JS
import 'bootstrap/dist/js/bootstrap.bundle.min.js'

document.querySelector('#app').innerHTML = `
  <div class="container my-5">
    <div class="p-5 text-center bg-body-tertiary rounded-3">
      <i class="bi bi-tv-fill text-primary" style="font-size: 4rem;"></i>
      <h1 class="text-body-emphasis">欢迎来到 Jumbotron.cn</h1>
      <p class="col-lg-8 mx-auto fs-5 text-muted">
        这是用于个人学习项目测试站点，有兴趣可以浏览。
      </p>
      <div class="d-inline-flex gap-2 mb-5">
        <button class="btn btn-primary btn-lg" type="button">
          <i class="bi bi-info-circle me-2"></i>了解更多信息
        </button>
        <button class="btn btn-outline-secondary btn-lg" type="button">
          <i class="bi bi-github me-2"></i>GitHub
        </button>
      </div>
    </div>
  </div>
`

// 添加备案信息到页面底部
document.addEventListener('DOMContentLoaded', function() {
  const footer = document.createElement('footer')
  footer.className = 'footer mt-auto py-3 bg-light'
  footer.innerHTML = `
    <div class="container text-center">
      <span class="text-muted">
        皖ICP备2023011518号-2&nbsp;&nbsp;
        <a href="http://www.beian.gov.cn/portal/registerSystemInfo?recordcode=32050802011705" target="_blank">
          <img src="/gongan.png" alt="公安备案" style="vertical-align: middle; height: 20px;">
          苏公网安备32050802011705号
        </a>
      </span>
    </div>
  `
  
  // 将footer添加到body中
  document.body.appendChild(footer)
})