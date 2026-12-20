(function () {
  const style = document.createElement("style");
  style.textContent = `
        /* استهداف عناصر النص داخل الحاوية المطلوبة */
        #conversation :is(p, span, li, h1, h2, h3, h4, h5, h6, blockquote, a, strong, em, b, i, td, th):not(:is(pre, code) *) {
            direction: rtl !important;
            unicode-bidi: embed !important;
        }

        /* استهداف الـ div الورقي داخل الحاوية */
        #conversation div:not(:has(div, p, section, article, table, ul, ol, blockquote, h1, h2, h3, h4, h5, h6)):not(:is(pre, code) *) {
            text-align: right !important;
            unicode-bidi: embed !important;
        }
        
        /* إصلاح إتجاه الكتابة في تعليقات الكود التي باللون الاخضر */
        span.mtk5 {
            unicode-bidi: plaintext !important;
            text-align: right !important;
        }
    `;
  document.head.appendChild(style);
})();
