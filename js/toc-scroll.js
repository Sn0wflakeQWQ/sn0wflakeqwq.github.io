// source/js/toc-scroll.js

(function () {
  'use strict';

  function injectCustomCSS() {
    if (document.getElementById('custom-toc-scroll-css')) return;

    var style = document.createElement('style');
    style.id = 'custom-toc-scroll-css';
    
    style.innerHTML = `
      /* 针对内层的 ol 列表直接限制高度 */
      #krw-toc .textwidget .toc {
        /* 让目录占满屏幕可用高度，减去顶部导航和标题的余量（220px） */
        max-height: calc(100vh - 220px) !important; 
        overflow-y: auto !important;
        overflow-x: hidden !important;
        overscroll-behavior: contain !important; 
        
        padding: 10px 8px 30px 10px !important; 
        margin: 0 !important;
      }
      
      /* 美化滚动条 */
      #krw-toc .textwidget .toc::-webkit-scrollbar {
        width: 4px;
      }
      #krw-toc .textwidget .toc::-webkit-scrollbar-thumb {
        background: rgba(0, 0, 0, 0.2);
        border-radius: 10px;
      }
      #krw-toc .textwidget .toc::-webkit-scrollbar-thumb:hover {
        background: rgba(0, 0, 0, 0.4);
      }
    `;
    document.head.appendChild(style);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectCustomCSS);
  } else {
    injectCustomCSS();
  }

  document.addEventListener('pjax:complete', injectCustomCSS);
  document.addEventListener('pjax:end', injectCustomCSS);
  
  var observer = new MutationObserver(function() {
    injectCustomCSS();
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });

})();