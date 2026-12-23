'use strict';

// Hexo 8 encodes non-ASCII fragments. NexT 5 looks up the raw id via jQuery.
// Decode only multi-byte UTF-8 runs in the TOC, leaving HTML delimiters encoded.
hexo.extend.helper.register('next_toc_links', function (markup) {
  return markup.replace(/href="#[^"]*"/g, attr => attr.replace(/(?:%[89A-F][0-9A-F])+/gi, part => {
    try { return decodeURIComponent(part); } catch { return part; }
  }));
});
