// ==UserScript==
// @name  搜索净化
// @description  搜索结果美化、广告过滤、百家号屏蔽、域名屏蔽、链接直达；桌面多列布局、手机自适应单列，内置设置面板与搜索引擎快捷切换，支持百度百科词条页净化。
// @icon       https://raw.githubusercontent.com/LuQiRay/UserScripts/main/search-clean.png
// @author     AC
// @license    GPL-3.0-only
// @create     2015-11-25
// @run-at     document-end
// @version  2.6.2
// @homepageURL https://github.com/LuQiRay/UserScripts
// @supportURL  https://github.com/LuQiRay/UserScripts/issues
// @downloadURL  https://raw.githubusercontent.com/LuQiRay/UserScripts/main/AC-Search-Modern.user.js
// @updateURL  https://raw.githubusercontent.com/LuQiRay/UserScripts/main/AC-Search-Modern.user.js
// @connect    baidu.com
// @connect    google.com
// @connect    google.com.hk
// @connect    google.com.jp
// @connect    bing.com
// @connect    duckduckgo.com
// @connect    dogedoge.com
// @connect    so.com
// @connect    raw.githubusercontent.com
// @connect    localhost
// @connect    *
// @match      *://baidu.com/*
// @match      *://www.baidu.com/*
// @match      *://www1.baidu.com/*
// @match      *://m.baidu.com/*
// @match      *://mc.baidu.com/*
// @match      *://ipv6.baidu.com/*
// @match      *://xueshu.baidu.com/s*
// @match      *://baike.baidu.com/item/*
// @match      *://bing.com/*
// @match      *://www.bing.com/*
// @match      *://cn.bing.com/*
// @match      *://duckduckgo.com/*
// @match      *://www.duckduckgo.com/*
// @match      *://html.duckduckgo.com/*
// @match      *://search.brave.com/*
// @match      *://search.yahoo.com/*
// @match      *://search.yahoo.co.jp/*
// @match      *://google.com/search*
// @match      *://google.com/webhp*
// @match      *://www.google.com/search*
// @match      *://www.google.com/webhp*
// @match      *://google.com.hk/search*
// @match      *://google.com.hk/webhp*
// @match      *://www.google.com.hk/search*
// @match      *://www.google.com.hk/webhp*
// @match      *://google.com.sg/search*
// @match      *://google.com.sg/webhp*
// @match      *://www.google.com.sg/search*
// @match      *://www.google.com.sg/webhp*
// @match      *://google.co.jp/search*
// @match      *://google.co.jp/webhp*
// @match      *://www.google.co.jp/search*
// @match      *://www.google.co.jp/webhp*
// @match      *://google.co.uk/search*
// @match      *://google.co.uk/webhp*
// @match      *://www.google.co.uk/search*
// @match      *://www.google.co.uk/webhp*
// @match      *://google.com.tw/search*
// @match      *://google.com.tw/webhp*
// @match      *://www.google.com.tw/search*
// @match      *://www.google.com.tw/webhp*
// @match      *://*.bing.com/*
// @match      *://www.so.com/s*
// @match      *://*.duckduckgo.com/*
// @match      *://scholar.google.com/scholar*
// @match      *://*.google.com/search*
// @match      *://*.google.com/webhp*
// @match      *://*.google.com.hk/search*
// @match      *://*.google.com.hk/webhp*
// @match      *://*.google.com.sg/search*
// @match      *://*.google.com.sg/webhp*
// @match      *://*.google.co.jp/search*
// @match      *://*.google.co.jp/webhp*
// @match      *://*.google.co.uk/search*
// @match      *://*.google.co.uk/webhp*
// @match      *://*.google.com.tw/search*
// @match      *://*.google.com.tw/webhp*
// @match      *://*.google.com.au/search*
// @match      *://*.google.com.au/webhp*
// @match      *://*.google.ca/search*
// @match      *://*.google.ca/webhp*
// @match      *://*.google.de/search*
// @match      *://*.google.de/webhp*
// @match      *://*.google.fr/search*
// @match      *://*.google.fr/webhp*
// @match      *://*.google.co.kr/search*
// @match      *://*.google.co.kr/webhp*
// @match      *://*.google.co.in/search*
// @match      *://*.google.co.in/webhp*
// @match      *://*.google.co.nz/search*
// @match      *://*.google.co.nz/webhp*
// @match      *://*.google.com.my/search*
// @match      *://*.google.com.my/webhp*
// @match      *://*.google.co.id/search*
// @match      *://*.google.co.id/webhp*
// @match      *://*.google.co.th/search*
// @match      *://*.google.co.th/webhp*
// @match      *://*.google.com.vn/search*
// @match      *://*.google.com.vn/webhp*
// @match      *://*.google.com.ph/search*
// @match      *://*.google.com.ph/webhp*
// @match      *://*.google.com.br/search*
// @match      *://*.google.com.br/webhp*
// @match      *://*.google.com.mx/search*
// @match      *://*.google.com.mx/webhp*
// @match      *://*.google.es/search*
// @match      *://*.google.es/webhp*
// @match      *://*.google.it/search*
// @match      *://*.google.it/webhp*
// @match      *://*.google.nl/search*
// @match      *://*.google.nl/webhp*
// @match      *://*.google.ch/search*
// @match      *://*.google.ch/webhp*
// @match      *://*.google.at/search*
// @match      *://*.google.at/webhp*
// @match      *://*.google.se/search*
// @match      *://*.google.se/webhp*
// @match      *://*.google.no/search*
// @match      *://*.google.no/webhp*
// @match      *://*.google.dk/search*
// @match      *://*.google.dk/webhp*
// @match      *://*.google.fi/search*
// @match      *://*.google.fi/webhp*
// @match      *://*.google.pl/search*
// @match      *://*.google.pl/webhp*
// @match      *://*.google.pt/search*
// @match      *://*.google.pt/webhp*
// @match      *://*.google.ie/search*
// @match      *://*.google.ie/webhp*
// @match      *://*.google.be/search*
// @match      *://*.google.be/webhp*
// @match      *://*.google.cz/search*
// @match      *://*.google.cz/webhp*
// @match      *://*.google.gr/search*
// @match      *://*.google.gr/webhp*
// @match      *://*.google.com.tr/search*
// @match      *://*.google.com.tr/webhp*
// @match      *://*.google.co.za/search*
// @match      *://*.google.co.za/webhp*
// @match      *://*.google.ae/search*
// @match      *://*.google.ae/webhp*
// @match      *://*.google.sa/search*
// @match      *://*.google.sa/webhp*
// @match      *://*.google.co.il/search*
// @match      *://*.google.co.il/webhp*
// @match      *://*.google.com.ar/search*
// @match      *://*.google.com.ar/webhp*
// @match      *://*.google.cl/search*
// @match      *://*.google.cl/webhp*
// @match      *://*.google.com.co/search*
// @match      *://*.google.com.co/webhp*
// @match      *://*.google.com.pe/search*
// @match      *://*.google.com.pe/webhp*
// @match      *://*.google.com.pk/search*
// @match      *://*.google.com.pk/webhp*
// @match      *://*.google.com.bd/search*
// @match      *://*.google.com.bd/webhp*
// @match      *://*.google.com.ua/search*
// @match      *://*.google.com.ua/webhp*
// @match      *://*.google.ro/search*
// @match      *://*.google.ro/webhp*
// @match      *://*.google.hu/search*
// @match      *://*.google.hu/webhp*
// @match      *://*.google.sk/search*
// @match      *://*.google.sk/webhp*
// @match      *://*.google.ru/search*
// @match      *://*.google.ru/webhp*
// @match      *://*.google.com.eg/search*
// @match      *://*.google.com.eg/webhp*
// @match      *://*.google.com.ng/search*
// @match      *://*.google.com.ng/webhp*
// @match      *://*.google.com.cn/search*
// @match      *://*.google.com.cn/webhp*
// @match      *://*.google.cn/search*
// @match      *://*.google.cn/webhp*
// @match      *://*.google.is/search*
// @match      *://*.google.is/webhp*
// @match      *://*.google.lt/search*
// @match      *://*.google.lt/webhp*
// @match      *://*.google.lv/search*
// @match      *://*.google.lv/webhp*
// @match      *://*.google.ee/search*
// @match      *://*.google.ee/webhp*
// @match      *://*.google.hr/search*
// @match      *://*.google.hr/webhp*
// @match      *://*.google.si/search*
// @match      *://*.google.si/webhp*
// @match      *://*.google.rs/search*
// @match      *://*.google.rs/webhp*
// @match      *://*.google.bg/search*
// @match      *://*.google.bg/webhp*
// @match      *://*.google.co.ke/search*
// @match      *://*.google.co.ke/webhp*
// @match      *://*.google.co.ug/search*
// @match      *://*.google.co.ug/webhp*
// @match      *://*.google.com.gh/search*
// @match      *://*.google.com.gh/webhp*
// @match      *://*.google.com.et/search*
// @match      *://*.google.com.et/webhp*
// @match      *://*.google.co.tz/search*
// @match      *://*.google.co.tz/webhp*
// @match      *://*.google.com.np/search*
// @match      *://*.google.com.np/webhp*
// @match      *://*.google.lk/search*
// @match      *://*.google.lk/webhp*
// @match      *://*.google.com.mm/search*
// @match      *://*.google.com.mm/webhp*
// @match      *://*.google.com.kh/search*
// @match      *://*.google.com.kh/webhp*
// @match      *://*.google.la/search*
// @match      *://*.google.la/webhp*
// @match      *://*.google.com.bn/search*
// @match      *://*.google.com.bn/webhp*
// @match      *://*.google.com.qa/search*
// @match      *://*.google.com.qa/webhp*
// @match      *://*.google.com.kw/search*
// @match      *://*.google.com.kw/webhp*
// @match      *://*.google.com.om/search*
// @match      *://*.google.com.om/webhp*
// @match      *://*.google.com.bh/search*
// @match      *://*.google.com.bh/webhp*
// @match      *://*.google.jo/search*
// @match      *://*.google.jo/webhp*
// @match      *://*.google.com.lb/search*
// @match      *://*.google.com.lb/webhp*
// @match      *://*.google.ma/search*
// @match      *://*.google.ma/webhp*
// @match      *://*.google.tn/search*
// @match      *://*.google.tn/webhp*
// @match      *://*.google.dz/search*
// @match      *://*.google.dz/webhp*
// @match      *://*.google.com.ec/search*
// @match      *://*.google.com.ec/webhp*
// @match      *://*.google.com.uy/search*
// @match      *://*.google.com.uy/webhp*
// @match      *://*.google.com.py/search*
// @match      *://*.google.com.py/webhp*
// @match      *://*.google.com.bo/search*
// @match      *://*.google.com.bo/webhp*
// @match      *://*.google.co.ve/search*
// @match      *://*.google.co.ve/webhp*
// @match      *://*.google.com.gt/search*
// @match      *://*.google.com.gt/webhp*
// @match      *://*.google.com.sv/search*
// @match      *://*.google.com.sv/webhp*
// @match      *://*.google.hn/search*
// @match      *://*.google.hn/webhp*
// @match      *://*.google.com.ni/search*
// @match      *://*.google.com.ni/webhp*
// @match      *://*.google.co.cr/search*
// @match      *://*.google.co.cr/webhp*
// @match      *://*.google.com.pa/search*
// @match      *://*.google.com.pa/webhp*
// @match      *://*.google.com.do/search*
// @match      *://*.google.com.do/webhp*
// @match      *://*.google.com.pr/search*
// @match      *://*.google.com.pr/webhp*
// @match      *://*.google.com.jm/search*
// @match      *://*.google.com.jm/webhp*
// @match      *://*.google.tt/search*
// @match      *://*.google.tt/webhp*
// @match      *://*.google.com.cu/search*
// @match      *://*.google.com.cu/webhp*
// @match      *://*.google.com.ag/search*
// @match      *://*.google.com.ag/webhp*
// @match      *://*.google.com.ai/search*
// @match      *://*.google.com.ai/webhp*
// @match      *://*.google.as/search*
// @match      *://*.google.as/webhp*
// @match      *://*.google.com.bz/search*
// @match      *://*.google.com.bz/webhp*
// @match      *://*.google.com.fj/search*
// @match      *://*.google.com.fj/webhp*
// @match      *://*.google.com.pg/search*
// @match      *://*.google.com.pg/webhp*
// @match      *://*.google.com.sb/search*
// @match      *://*.google.com.sb/webhp*
// @match      *://*.google.to/search*
// @match      *://*.google.to/webhp*
// @match      *://*.google.ws/search*
// @match      *://*.google.ws/webhp*
// @match      *://*.google.com.af/search*
// @match      *://*.google.com.af/webhp*
// @match      *://*.google.am/search*
// @match      *://*.google.am/webhp*
// @match      *://*.google.az/search*
// @match      *://*.google.az/webhp*
// @match      *://*.google.ge/search*
// @match      *://*.google.ge/webhp*
// @match      *://*.google.kg/search*
// @match      *://*.google.kg/webhp*
// @match      *://*.google.kz/search*
// @match      *://*.google.kz/webhp*
// @match      *://*.google.tj/search*
// @match      *://*.google.tj/webhp*
// @match      *://*.google.tm/search*
// @match      *://*.google.tm/webhp*
// @match      *://*.google.co.uz/search*
// @match      *://*.google.co.uz/webhp*
// @match      *://*.google.mn/search*
// @match      *://*.google.mn/webhp*
// @match      *://*.google.bt/search*
// @match      *://*.google.bt/webhp*
// @match      *://*.google.com.mv/search*
// @match      *://*.google.com.mv/webhp*
// @match      *://*.google.com.mt/search*
// @match      *://*.google.com.mt/webhp*
// @match      *://*.google.lu/search*
// @match      *://*.google.lu/webhp*
// @match      *://*.google.li/search*
// @match      *://*.google.li/webhp*
// @match      *://*.google.ad/search*
// @match      *://*.google.ad/webhp*
// @match      *://*.google.mc/search*
// @match      *://*.google.mc/webhp*
// @match      *://*.google.sm/search*
// @match      *://*.google.sm/webhp*
// @match      *://*.google.com.cy/search*
// @match      *://*.google.com.cy/webhp*
// @match      *://*.google.me/search*
// @match      *://*.google.me/webhp*
// @match      *://*.google.ba/search*
// @match      *://*.google.ba/webhp*
// @match      *://*.google.mk/search*
// @match      *://*.google.mk/webhp*
// @match      *://*.google.al/search*
// @match      *://*.google.al/webhp*
// @match      *://*.google.md/search*
// @match      *://*.google.md/webhp*
// @match      *://*.google.by/search*
// @match      *://*.google.by/webhp*
// @match      *://*.google.com.gi/search*
// @match      *://*.google.com.gi/webhp*
// @match      *://*.google.gg/search*
// @match      *://*.google.gg/webhp*
// @match      *://*.google.je/search*
// @match      *://*.google.je/webhp*
// @match      *://*.google.im/search*
// @match      *://*.google.im/webhp*
// @match      *://ac-baidu.90dao.com/*
// @match      *://ac-baidu.tujidu.com/*
// @match      *://ibaidu.tujidu.com/*
// @match      *://localhost/*
// @exclude    https://www.baidu.com/img/*
// @copyright  2015-2026, AC
// @lastmodified  2026-12-11
// @resource  baiduCommonStyle   https://ibaidu.tujidu.com/newcss/baiduCommonStyle.less?t=27.20
// @resource  baiduOnePageStyle  https://ibaidu.tujidu.com/newcss/baiduOnePageStyle.less?t=27.20
// @resource  baiduTwoPageStyle  https://ibaidu.tujidu.com/newcss/baiduTwoPageStyle.less?t=27.20
// @resource  googleCommonStyle  https://ibaidu.tujidu.com/newcss/googleCommonStyle.less?t=27.20
// @resource  googleOnePageStyle https://ibaidu.tujidu.com/newcss/googleOnePageStyle.less?t=27.20
// @resource  googleTwoPageStyle https://ibaidu.tujidu.com/newcss/googleTwoPageStyle.less?t=27.20
// @resource  bingCommonStyle    https://ibaidu.tujidu.com/newcss/bingCommonStyle.less?t=27.20
// @resource  bingOnePageStyle   https://ibaidu.tujidu.com/newcss/bingOnePageStyle.less?t=27.20
// @resource  bingTwoPageStyle   https://ibaidu.tujidu.com/newcss/bingTwoPageStyle.less?t=27.20
// @resource  duckCommonStyle    https://ibaidu.tujidu.com/newcss/duckCommonStyle.less?t=27.20
// @resource  duckOnePageStyle   https://ibaidu.tujidu.com/newcss/duckOnePageStyle.less?t=27.20
// @resource  duckTwoPageStyle   https://ibaidu.tujidu.com/newcss/duckTwoPageStyle.less?t=27.20
// @resource  dogeCommonStyle    https://ibaidu.tujidu.com/newcss/dogeCommonStyle.less?t=27.20
// @resource  dogeOnePageStyle   https://ibaidu.tujidu.com/newcss/dogeOnePageStyle.less?t=27.20
// @resource  dogeTwoPageStyle   https://ibaidu.tujidu.com/newcss/dogeTwoPageStyle.less?t=27.20
// @resource  haosouCommonStyle    https://ibaidu.tujidu.com/newcss/haosouCommonStyle.less?t=27.20
// @resource  haosouOnePageStyle   https://ibaidu.tujidu.com/newcss/haosouOnePageStyle.less?t=27.20
// @resource  haosouTwoPageStyle   https://ibaidu.tujidu.com/newcss/haosouTwoPageStyle.less?t=27.20
// @resource  HuYanStyle         https://ibaidu.tujidu.com/newcss/HuYanStyle.less?t=27.20
// @resource  BgAutoFit          https://ibaidu.tujidu.com/newcss/BgAutoFit.less?t=27.20
// @resource  HuaHua-ACDrakMode  https://ibaidu.tujidu.com/newcss/HuaHua-ACDrakMode.less?t=27.20
// @resource  baiduLiteStyle     https://gitcode.net/-/snippets/1906/raw/master/LiteStyle.css?inline=false
// @require   https://registry.npmmirror.com/less_browser_fix/4.2.2/files/dist/less.min.js
// @require   https://registry.npmmirror.com/vue/3.5.26/files/dist/vue.runtime.global.prod.js
// @noframes
// @grant    GM_getValue
// @grant    GM.getValue
// @grant    GM_setValue
// @grant    GM.setValue
// @grant    GM_addStyle
// @grant    GM_getResourceURL
// @grant    GM_listValues
// @grant    GM.getResourceUrl
// @grant    GM_xmlhttpRequest
// @grant    GM_getResourceText
// @grant    GM_registerMenuCommand
// @grant    GM_addValueChangeListener
// @grant    unsafeWindow
// @namespace https://github.com/LuQiRay/Luqi-UserScripts
// @notes      2.6.1: 搜索切换栏 29 个服务图标全部内嵌 SVG，取消外部 favicon 请求和懒加载。
// @notes      2.5.10: 修复 V2.5.9 图标初始化顺序错误导致悬浮侧边栏整体无法加载的问题。
// @notes      2.5.9: 搜索、AI、论坛及内容服务入口补充品牌图标；分类与快捷工具增加直观操作图标，并保留图标加载失败时的文字标识。
// @notes      2.5.8: Brave、Yahoo 接入结果净化与悬浮切换；修复 DuckDuckGo 桌面居中；扩展 AI 入口并区分中国/海外。
// @notes      2.5.7: 百度手机首页隐藏新闻推荐信息流及顶部推广横幅。
// @notes      2.5.6: 百度首页隐藏我的常用、热搜榜及下方推荐区域。
// @notes      2.5.5: 移除 GitHub 汉化模块及独立设置，清理重复元数据声明。
// @notes      2.5.3: 新增百度百家号结果独立屏蔽开关，支持桌面、移动端及动态加载。
// @notes      2.5.2: 修复百度新版 www_index 官方站点卡片的图标、标题与摘要错位。
// @notes      2.5.1: 修复百度桌面单列居中导航与结果重叠，增加顶部留白。
// @notes      2.4.7: 移除搜狗快捷入口，修复百度单列布局下搜索框与导航栏未居中。
// @notes      2.4.6: Bing 移动端自动翻页及 mc.baidu.com 搜索净化适配。
// @notes      2.4.5: 新增 Google 移动端自动翻页适配。
// @notes      2.4.3: 隐藏百度桌面搜索页新增的“下载百度App”右侧推广。
// @notes      2.4.2: 网页长图、图片提取、自动滚动。
// @notes      2.4.1: 新增快捷工具：本地二维码、自动刷新、标题及链接复制。
// @notes      2.4: 新增关于、历史日志与手动检查更新，不新增更新弹窗。
// @notes      2.3: 百度百科词条页净化，隐藏右侧广告、猜你喜欢及相关搜索。
// @notes      2.2: AI 搜索保留 ChatGPT，新增豆包、千问、DeepSeek，并提供关键词复制兜底。
// @notes      2.1: 百度桌面深度净化，隐藏右栏及独立相关搜索，保留其他搜索功能。
// @notes      1.10: 搜索快捷栏扩展为四分类、24 个入口。
// @notes      1.9: 新增左侧搜索引擎快捷切换，保留当前关键词，手机折叠入口。
// @notes      1.8: 恢复百度移动端自动翻页、跨域兜底与追加结果二次净化。
// @notes      1.7: 百度真实网页路由与深度净化。
// @notes      1.6: 百度移动端结果识别、广告净化、样式兜底与运行诊断。
// @notes      1.5: Stay 匹配规则、PNG 图标、GM API 兼容及百度百科布局保护。
// ==/UserScript==

// Search Clean / 搜索净化 — LuQiRay（陆柒）维护
// Copyright 2015-2026 AC; modified by LuQiRay, 2026. GPL-3.0-only.
// 原版：https://greasyfork.org/zh-TW/scripts/14178
// 原版源码：https://github.com/langren1353/GM_script
// 改版：https://github.com/LuQiRay/Luqi-UserScripts

~(async () => {
  // V2.3: Baidu Baike article cleanup. Independent from search result layout and GM APIs.
  // The three stable IDs were verified against the user's saved Baike HTML.
  if (location.hostname === 'baike.baidu.com' && location.pathname.startsWith('/item/')) {
    const styleId = 'ac-baike-article-clean';
    const css = `
#J-lemma-main-wrapper #side #J-union-wrapper,
#J-lemma-main-wrapper #side [id^="cpro_u"],
#J-lemma-main-wrapper #side iframe[id^="iframeu"],
#J-lemma-main-wrapper #J-bottom-recommend-wrapper,
#J-lemma-main-wrapper #J-related-search,
#J-lemma-main-wrapper [class^="guessLike_"],
#J-lemma-main-wrapper [class^="relatedSearch_"] {
  display: none !important;
}
`;
    const ensureStyle = () => {
      if (document.getElementById(styleId)) return;
      const style = document.createElement('style');
      style.id = styleId;
      style.textContent = css;
      (document.head || document.documentElement).appendChild(style);
    };
    ensureStyle();
    // CSS also matches lazy-loaded and replaced ad/recommendation containers.
    // Reinsert only if the site's head is replaced or the stylesheet is removed.
    const observer = new MutationObserver(ensureStyle);
    observer.observe(document.documentElement, {childList: true});
    if (document.head) observer.observe(document.head, {childList: true});
    return;
  }
  Object.defineProperty(console, 'mylog', {
    value: function () {
      if (typeof CONST !== 'undefined' && CONST.curConfig) {
        if (CONST.curConfig.isDevMode) {
          const error = new Error();
          const stackTrace = error.stack.split('\n')[2].trim(); // 获取调用栈信息
          try {
            const [targetLink] = /chrome-extension:\/\/(.*)/.exec(stackTrace) // 提取文件名和行号
            const data = [...arguments].join(' ').padEnd(60, ' ')
            console.log(data, `\t\t ${targetLink}`); // 结合自定义输出和调用栈信息
          } catch (e) {
            // console.error(error.stack)
            console.log('[log] -', ...arguments); // 如果没有匹配到文件名和行号，则只输出自定义信息
          }
        }
      } else {
        console.log.apply(this, arguments);
      }
    },
  })

  // V1.5: optional manager APIs. Never let a missing optional API abort startup.
  const acPageWindow = typeof unsafeWindow !== 'undefined' && unsafeWindow ? unsafeWindow : window;
  const acGM = typeof GM !== 'undefined' && GM ? GM : {};
  const acStorage = {
    async getValue(key, fallback) {
      let value;
      if (typeof acGM.getValue === 'function') value = await acGM.getValue(key, fallback);
      else if (typeof GM_getValue === 'function') value = await GM_getValue(key, fallback);
      else return fallback;
      return value === undefined ? fallback : value;
    },
    async setValue(key, value) {
      if (typeof acGM.setValue === 'function') return await acGM.setValue(key, value);
      if (typeof GM_setValue === 'function') return await GM_setValue(key, value);
      throw new Error('脚本管理器未提供存储权限，无法保存设置');
    }
  };
  function acListen(...args) {
    try {
      const fn = typeof GM_addValueChangeListener === 'function' ? GM_addValueChangeListener : acGM.addValueChangeListener?.bind(acGM);
      if (fn) Promise.resolve(fn(...args)).catch(()=>{});
    } catch(e) { console.debug('[搜索净化] 跨标签同步不可用',e); }
  }
  function acMenu(...args) {
    try {
      const fn = typeof GM_registerMenuCommand === 'function' ? GM_registerMenuCommand : acGM.registerMenuCommand?.bind(acGM);
      if (fn) Promise.resolve(fn(...args)).catch(()=>{});
    } catch(e) { console.debug('[搜索净化] 扩展菜单不可用',e); }
  }
  async function acResourceText(name) {
    if (typeof GM_getResourceText === 'function') return await GM_getResourceText(name);
    if (typeof acGM.getResourceText === 'function') return await acGM.getResourceText(name);
    const getURL = typeof GM_getResourceURL === 'function' ? GM_getResourceURL : acGM.getResourceUrl?.bind(acGM);
    if (!getURL) return '';
    const url=await getURL(name); if (!url) return '';
    const response=await fetch(url); return response.ok ? await response.text() : '';
  }
  function acRequest(options) {
    const fn = typeof GM_xmlhttpRequest === 'function' ? GM_xmlhttpRequest : acGM.xmlHttpRequest?.bind(acGM);
    if (fn) { try { return fn(options); } catch(e) { queueMicrotask(()=>options.onerror?.(e)); return null; } }
    queueMicrotask(()=>options.onerror?.(new Error('GM 请求接口不可用'))); return null;
  }
  // V2.4: local release notes. No startup requests or update popups.
  const AC_RELEASES = [
  ["2.6.2", "百度简洁首页广告净化", ["屏蔽百度首页新增 guide-bub 推广浮层，兼容动态类名后缀，沿用首页净化开关。"]],
  ["2.6.1", "切换栏全量内嵌 SVG 图标", ["29 个服务入口全部使用本地 SVG（含部分简化文字标识），不再请求第三方 favicon，不等待图片网络加载。", "保留现有分类、快捷工具、深色模式及净化规则。"]],
  ["2.6.0", "版本升级", ["版本号升级至 2.6.0；本次仅更新版本标识，现有功能、净化规则与配置保持不变。"]],
  ["2.5.10", "修复侧边栏初始化故障", ["修复快捷工具图标初始化时引用尚未声明的 tools 变量，导致 bindSearchSwitcher 中断、侧边栏整体不显示的问题。", "调整初始化顺序：先获取快捷工具容器，再统一注入操作图标；保留 V2.5.9 的品牌图标和工具图标。"]],
  ["2.5.9", "服务入口与快捷操作图标", ["搜索引擎、论坛、内容平台和 AI 服务入口改为显示品牌 favicon；图标加载失败时自动回退到彩色文字标识。", "分类导航和二维码、刷新、复制、截图、图片提取、自动滚动等操作增加统一线框图标。"]],
  ["2.5.8", "搜索引擎与 AI 入口增强", ["修复 Brave、Yahoo 未识别导致净化与悬浮切换栏不运行的问题。", "修复 DuckDuckGo 桌面单列居中；AI 搜索新增 Kimi、GLM、混元、Gemini、Muse、Claude，并分为中国 AI 与海外 AI。"]],
  ["2.5.7", "百度手机首页净化", ["隐藏百度手机首页新闻、热搜、推荐文章和图文信息流，以及顶部运营推广横幅。", "沿用移动端隐藏搜索推荐开关，仅作用于百度首页，保留搜索表单、Logo、个人中心和搜索结果。"]],
  ["2.5.6", "百度首页净化", ["隐藏百度桌面首页我的常用、热搜榜、下方推荐区域及搜索框推广占位文字，保留搜索框。", "沿用百度桌面深度净化开关，不改变搜索结果规则。"]],
  ["2.5.5", "移除 GitHub 汉化与重复声明清理", ["移除 GitHub 页面汉化模块、网站匹配规则及设置开关。", "清理重复的 @homepageURL、@supportURL 和冗余 @homepage 声明；保留 GitHub 仓库链接与手动检查更新。"]],
  ["2.5.3", "百家号专项屏蔽", ["新增百度百家号独立开关，默认开启，支持桌面与移动端搜索结果。", "按目标域名、百度模板标记及来源标签识别，兼容动态加载；不误伤普通网页中提及百家号的内容。"]],
  ["2.5.2", "百度新版结果卡片修复", ["识别百度新版 www_index 原生站点卡片，避免普通卡片样式和 favicon 伪元素破坏其内部布局。", "修复图标、标题与摘要错位；不改变搜索框、顶部导航、移动端翻页及其他搜索引擎规则。"]],
  ["2.5.1", "百度顶部布局修复", ["修复桌面单列居中时分类导航与首条搜索结果重叠。", "恢复导航正常高度计算并增加20px底部留白，保留原有搜索框居中及滚动固定导航。"]],
  ["2.5", "GitHub 界面汉化", ["新增 GitHub 常见导航、操作按钮、发行版本及设置页面的本地简体中文汉化。", "动态页面增量汉化；独立开关默认开启，保留仓库内容、代码及用户输入。"]],
  ["2.4.7", "搜索入口与百度居中布局优化", ["从综合搜索快捷栏移除搜狗入口。", "修复百度桌面单列居中模式下，搜索框及顶部分类导航未与结果列对齐的问题。"]],
  ["2.4.6", "移动端翻页与百度域名适配", ["新增 Bing 手机搜索自动翻页，支持原生下一页及更多结果。", "适配 mc.baidu.com 和编码后的搜索路径，恢复净化、快捷切换与百度翻页。"]],
  ["2.4.5", "Google 移动端自动翻页", ["补充 Google 手机搜索自动翻页，支持可识别的下一页链接及原生更多结果按钮。", "追加结果重新净化，保留百度翻页及原有权限。"]],
  ["2.4.4", "性能与稳定性优化", ["后台暂停常规净化扫描，减少重复 DOM 查询和无效属性写入。", "优化移动端嵌套结果识别及批处理，保留原有功能。"]],
  ["2.4.3", "百度桌面追加净化", ["隐藏百度桌面搜索页右侧“下载百度App”推广模块。", "补充匹配 tpl=app/qrcode 及相关右侧二维码下载组件，不影响正常搜索结果。"]],
  ["2.4.2", "网页工具增强", ["新增网页长图、图片提取及自动滚动。", "精简旧版历史注释，保留原作者版权及开源许可。"]],
  ["2.4.1", "快捷工具", ["新增网页二维码（本地生成）、网页自动刷新、标题及链接复制。", "自动刷新默认关闭，仅当前标签页及网址，保留原有搜索及净化功能。"]],
  [
    "2.4",
    "关于与更新日志",
    [
      "设置面板新增「关于」，内置历史版本记录，可展开查看。",
      "新增手动检查 GitHub 更新、安装更新入口及项目、反馈、许可证链接。",
      "不新增任何更新弹窗，不自动检查或安装更新。"
    ]
  ],
  [
    "2.3",
    "百度百科净化",
    [
      "隐藏百科右侧广告、底部猜你喜欢及相关搜索。",
      "保留词条正文、目录、图册、统计与参考资料。"
    ]
  ],
  [
    "2.2",
    "AI 搜索入口调整",
    [
      "保留 ChatGPT，新增豆包、千问、DeepSeek；移除 Perplexity、秘塔、纳米 AI。",
      "新增 AI 关键词复制兜底，保留 24 个快捷入口。"
    ]
  ],
  [
    "2.1",
    "百度桌面深度净化",
    [
      "隐藏右侧热搜、推广、信息流及独立相关搜索。",
      "修复宽屏右栏重新显示，保留居中布局和移动端翻页。"
    ]
  ],
  [
    "1.10",
    "全场景聚合搜索",
    [
      "快捷栏扩展至综合、社区、内容、AI 四类共 24 个入口。",
      "新增分类切换及滚动面板。"
    ]
  ],
  [
    "1.9",
    "搜索快捷切换",
    [
      "新增左侧搜索快捷栏，同步当前关键词，移动端折叠；不加入 360 快捷入口。"
    ]
  ],
  [
    "1.8",
    "移动端自动翻页",
    [
      "新增百度移动端连续加载、重复检测、跨域兜底、追加结果二次净化。"
    ]
  ],
  [
    "1.7",
    "百度移动端深度净化",
    [
      "修复 /from=…/s 特殊路由；增强竞价广告、推荐、视频和 App 推广过滤。"
    ]
  ],
  [
    "1.6",
    "百度移动端专项优化",
    [
      "增强广告识别、移动端卡片样式、本地样式兜底及运行诊断。"
    ]
  ],
  [
    "1.5",
    "Stay 兼容与布局保护",
    [
      "完善匹配规则、PNG 图标、GM API 兼容及百度百科搜索结果布局保护。"
    ]
  ],
  [
    "1.4",
    "桌面居中布局",
    [
      "优化桌面单列居中，本地 CSS 修复旧版偏移。"
    ]
  ],
  [
    "1.3",
    "移动端适配",
    [
      "新增移动端独立布局、触屏交互及动态结果识别。"
    ]
  ],
  [
    "1.2",
    "本地设置体验",
    [
      "重新组织设置分类、页面统计、首次使用引导及撤销屏蔽功能。"
    ]
  ],
  [
    "1.1",
    "Modern 改版发布",
    [
      "使用独立版本号、GitHub 安装更新地址及 Modern 本地设置界面。"
    ]
  ]
];
  const AC_VERSION = AC_RELEASES[0][0];
  const AC_UPDATE_URL = 'https://raw.githubusercontent.com/LuQiRay/UserScripts/main/AC-Search-Modern.user.js';
  function acCompareVersions(a,b) {
    const x=a.split('.').map(Number), y=b.split('.').map(Number);
    for(let i=0;i<Math.max(x.length,y.length);i++){
      const d=(x[i]||0)-(y[i]||0); if(d) return Math.sign(d);
    }
    return 0;
  }
  function acReadRemoteVersion(text) {
    const header=String(text||'').match(/^\uFEFF?\s*\/\/[^\S\r\n]*==UserScript==[^\S\r\n]*\r?\n([\s\S]*?)\r?\n\/\/[^\S\r\n]*==\/UserScript==/);
    const version=header?.[1].match(/^[^\S\r\n]*\/\/[^\S\r\n]*@version[^\S\r\n]+(\d+(?:\.\d+){0,5})[^\S\r\n]*\r?$/m)?.[1];
    if(!version || version.split('.').some(x=>!Number.isSafeInteger(Number(x)))) throw new Error('无法识别远程脚本版本');
    return version;
  }
  async function acCheckRelease() {
    // Only called by the user pressing Check. Never executes downloaded code.
    const request = typeof GM_xmlhttpRequest === 'function' ? GM_xmlhttpRequest : acGM.xmlHttpRequest?.bind(acGM);
    if(request) {
      try {
        const text=await new Promise((resolve,reject)=>{
          let handle, done=false;
          const finish=(err,value)=>{if(done)return;done=true;clearTimeout(timer);err?reject(err):resolve(value);};
          const timer=setTimeout(()=>{finish(new Error('请求超时'));try{handle?.abort?.();}catch{}},8000);
          const loaded=r=>{if(r?.status===200)finish(null,r.responseText);else finish(new Error('HTTP '+(r?.status||0)));};
          const failed=()=>finish(new Error('GitHub 请求失败'));
          try{handle=request({method:'GET',url:AC_UPDATE_URL,anonymous:true,timeout:7500,onload:loaded,onerror:failed,ontimeout:failed,onabort:failed});if(handle?.then)handle.then(loaded,failed);}catch(e){finish(e);}
        });
        return acReadRemoteVersion(text);
      } catch(e) { /* Stay/browser fetch fallback below. */ }
    }
    const controller=new AbortController();
    const timer=setTimeout(()=>controller.abort(),8000);
    try {
      const r=await fetch(AC_UPDATE_URL,{cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',signal:controller.signal});
      if(!r.ok)throw new Error('HTTP '+r.status);
      return acReadRemoteVersion(await r.text());
    } finally {clearTimeout(timer);}
  }
  // Mobile code does not require Vue. Desktop fallback watches local reactive state if Vue failed to load.
  const acWatchers = new WeakMap();
  function fallbackReactive(obj) {
    const callbacks = new Set(), seen = new WeakMap(); let pending=false;
    const changed=()=>{if(pending)return;pending=true;queueMicrotask(()=>{pending=false;for(const cb of callbacks)Promise.resolve().then(cb).catch(console.warn);});};
    function wrap(x){if(!x || typeof x!=='object')return x;if(seen.has(x))return seen.get(x);
      const p=new Proxy(x,{get(t,k,r){return wrap(Reflect.get(t,k,r));},set(t,k,v,r){const old=t[k];const ok=Reflect.set(t,k,v,r);if(ok && old!==v)changed();return ok;},deleteProperty(t,k){const had=Object.hasOwn(t,k);const ok=Reflect.deleteProperty(t,k);if(had && ok)changed();return ok;}});seen.set(x,p);return p;}
    const proxy=wrap(obj);acWatchers.set(proxy,callbacks);return proxy;
  }
  const { reactive, watch } = typeof Vue !== 'undefined' && Vue?.reactive && Vue?.watch ? Vue : {reactive:fallbackReactive,watch:(obj,cb)=>acWatchers.get(obj)?.add(cb)};
  // Mobile mode is determined once per document; saved desktop layout remains intact.
  if (/(^|\.)baike\.baidu\.com$/i.test(location.hostname)) return; // Other Baike routes are not handled by the search engine module.
  const acMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) ||
    (navigator.maxTouchPoints > 1 && /Mac/i.test(navigator.platform || '')) ||
    /^(?:m|mc)\.baidu\.com$/i.test(location.hostname) || (/(^|\.)baidu\.com$/i.test(location.hostname) && document.body?.classList.contains('cos-wise')) || matchMedia('(max-width: 700px)').matches;
  const acMobileEngines = ['google','bing','baidu','duck','brave','yahoo'];
  const MyApi = (() => {
    /**
     * @param cssText CSS的内容，如果是less的话，需要编译后的
     * @param className 新增的类名，或者是一堆类名（空格隔开）
     */
    function addStyle(cssText, className = '', dataName) { // 添加CSS代码，不考虑文本载入时间，带有className
      if (className) {
        const selectorName = (' ' + className).split(' ').join('.')

        let oldNode = document.querySelector(selectorName)
        if (!oldNode) {
          oldNode = document.createElement("style");
          oldNode.className = className;
          oldNode.dataset.name = dataName
          MyApi.safeFunc(() => {
            (document.head || document.documentElement).appendChild(oldNode);
          })
        }
        oldNode.textContent = cssText;
      }
    }

    /**
     * 脚本一般来说只需要插入一次的，所以不加入重载功能
     * @param scriptText 新增的脚本的名字
     */
    function addScript(scriptText) {
      const scriptNode = document.createElement('script')
      scriptNode.innerText = scriptText
      document.head.appendChild(scriptNode)
    }

    /**
     * 安全脚本执行
     * @param callback 回调函数
     * @param catchCallback 异常的回调函数
     */
    const safeFunc = (callback, catchCallback = () => {
    }) => {
      try {
        return callback()
      } catch (e) {
        console.mylog(e)
        return catchCallback()
      }
    }

    const safeGetNodeFunc = (selector, callbackFunc) => {
      const node = document.querySelector(selector)
      if (node) {
        callbackFunc(node)
      }
    }

    /**
     * 等待元素后，执行的函数
     * @param selector 选择器 | 选择的函数
     * @param callbackFunc 回调函数
     * @param findTick 查询周期，默认200
     * @param clearAfterFind 查询完成后自动结束？
     * @param timeout 查询超时，超时后停止
     * @param errCallback 查询超时后，回调
     */
    const safeWaitFunc = async (selector, callbackFunc = node => {
    }, findTick = 200, clearAfterFind = true, timeout = 20000 * 1000, errCallback) => {
      if (findTick < 20) findTick = 20
      let count = timeout / findTick
      let t_id = null, busy = false, expired = false
      const firstSuccess = await mainRunFunc()
      if (!expired && (!clearAfterFind || !firstSuccess)) {
        t_id = setInterval(mainRunFunc, findTick);
      }

      async function strRun() {
        const selectRes = document.querySelector(selector);
        const hasFind = !!selectRes;

        if (clearAfterFind && hasFind) {
          clearId();
          await callbackFunc(selectRes)
        }
        return hasFind
      }

      async function funcRun() {
        let hasFind = false
        const res = selector()
        if (res && res.length > 0) {
          hasFind = true
          if (clearAfterFind && hasFind) clearId();
          await callbackFunc(res[0]);
        } else if (res) {
          hasFind = true
          if (clearAfterFind && hasFind) clearId();
          await callbackFunc();
        }
        return hasFind
      }

      async function mainRunFunc() {
        if (busy || expired) return false;
        if (count-- < 0) {
          expired = true;
          clearId();
          errCallback?.();
          return false;
        }
        busy = true;
        try {
          if (typeof selector === 'string') return await strRun();
          if (typeof selector === 'function') return await funcRun();
        } finally { busy = false; }
      }

      function clearId() {
        if (t_id) clearInterval(t_id)
      }
    }

    /**
     * 提取URL参数数据
     * @param attribute 参数Key
     * @param needDecode 是否需要解码，默认解码
     * @param baseUrl 默认网址来源
     * @returns {string} 变量结果Value
     */
    function getUrlAttribute(baseUrl = location.href, attribute, needDecode = true) {
      const [, search = ''] = baseUrl.split("?");
      var searchValue = search.split("&");
      for (var i = 0; i < searchValue.length; i++) {
        var key_value = searchValue[i].split("=");
        var reg = new RegExp("^" + attribute + "$");
        if (reg.test(key_value[0])) {
          var searchWords = key_value[1];
          return needDecode ? decodeURIComponent(searchWords) : searchWords;
        }
      }
    }

    const http = {
      async get(url) {
        return new Promise((resolve, reject) => {
          const timeout = 10000
          acRequest({
            url,
            fetch: true,
            method: 'GET',
            timeout: timeout,
            onload: resp => {
              resolve([null, resp.responseText, resp.responseHeaders])
            },
            onerror: resp => {
              reject([resp, '', {}])
            }
          })
        })
      },
      async post(url, data) {
        return new Promise((resolve, reject) => {
          acRequest({
            url,
            data,
            method: 'POST',
            timeout: 10000,
            onload: resp => resolve([null, resp.responseText, resp.responseHeaders]),
            onerror: resp => reject([resp, {}])
          })
        })
      }
    }

    /**
     * 等待多久后，重新加载网页
     * @param timeout
     */
    const refreshAfter = () => {
      let id = null
      return (timeout) => {
        clearTimeout(id)
        id = setTimeout(() => {
          location.reload()
        }, timeout)
      }
    }

    /**
     * 等待多少ms后执行
     * @param ms 毫秒
     * @returns {Promise<unknown>}
     */
    const waitTime = (ms) => {
      return new Promise(resolve => {
        setTimeout(resolve, ms);
      });
    }

    const debounce = (fn, delay) => {
      let timer = null;

      return function () {
        clearTimeout(timer);
        timer = setTimeout(() => {
          fn.apply(this, arguments);
        }, delay);
      };
    }

    const throttle = (fn, delay) => {
      let timer = null;
      let startTime = Date.now();

      return function () {
        const curTime = Date.now();
        const remaining = delay - (curTime - startTime);

        clearTimeout(timer);

        if (remaining <= 0) {
          fn.apply(this, arguments);
          startTime = Date.now();
        } else {
          timer = setTimeout(() => {
            fn.apply(this, arguments);
            startTime = Date.now();
          }, remaining);
        }
      };
    }

    /**
     *
     * @param callback 回调函数
     * @param timeout 定时周期
     * @param mustWaitEnd 必须等待上次执行结束？true = 等待；false=标准Interval
     * @constructor
     */
    const setIntervalRun = (callback, timeout, mustWaitEnd = true) => {
      let isLocked = false
      return setInterval(async () => {
        if (mustWaitEnd && isLocked) return;
        isLocked = true;
        try { await callback(); } catch(e) { console.mylog(e); }
        finally { isLocked = false; }
      }, timeout)
    }

    function Reg_Get(HTML, reg) {
      let RegE = new RegExp(reg);
      try {
        return RegE.exec(HTML)[1];
      } catch (e) {
        return "";
      }
    }

    function getElementByXpath(e, t, r = document) {
      t = t || r;
      try {
        return r.evaluate(e, t, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
      } catch (t) {
        return void console.error("无效的xpath");
      }
    }

    function getAllElementsByXpath(xpath, contextNode, doc = document) {
      contextNode = contextNode || doc;
      const result = [];

      try {
        const query = doc.evaluate(xpath, contextNode, null, XPathResult.ORDERED_NODE_SNAPSHOT_TYPE, null);

        for (let i = 0; i < query.snapshotLength; i++) {
          const node = query.snapshotItem(i); //if node is an element node

          if (node.nodeType === 1) result.push(node);
        }
      } catch (err) {
        throw new Error(`Invalid xpath: ${xpath}`);
      }
      return result;
    }

    // 翻页用的获取器
    const getAllElements = (selector, contextNode, doc = document, win = window, _cplink = undefined) => {
      if (!selector) return []; //@ts-ignore

      contextNode = contextNode || doc;

      if (typeof selector === 'string') {
        if (selector.search(/^css;/i) === 0) {
          return contextNode.querySelectorAll(selector.slice(4))
        } else {
          return getAllElementsByXpath(selector, contextNode, doc);
        }
      } else {
        const query = selector(doc, win, _cplink);

        if (!Array.isArray(query)) {
          throw new Error('Wrong type is returned by getAllElements');
        } else {
          return query;
        }
      }
    }

    function hideNode(node) {
      if (node.hasAttribute('ac-ad-hide')) return
      node.setAttribute('ac-ad-hide', '1')
      node.style = 'display: none !important;'
    }

    function safeRemove_xpath(xpathSelector, useHide) {
      safeFunc(() => {
        let removeNodes = getAllElements(xpathSelector);
        if (useHide) {
          for (let i = 0; i < removeNodes.length; i++) {
            hideNode(removeNodes[i])
          }
        } else {
          for (let i = 0; i < removeNodes.length; i++) {
            removeNodes[i].remove() // 避免卡顿现象
          }
        }
      })
    }

    function safeRemoveAd(selector) {
      [...document.querySelectorAll(selector)].map(one => safeFunc(() => one.remove()))
    }

    return {
      addStyle,
      addScript,
      safeFunc,
      safeGetNodeFunc,
      safeWaitFunc,
      getUrlAttribute,
      http,
      refreshAfter: refreshAfter(),
      waitTime,
      debounce,
      throttle,
      setIntervalRun,
      Reg_Get,
      getElementByXpath,
      getAllElementsByXpath,
      getAllElements,
      safeRemoveAd,
      safeRemove_xpath
    }
  })()
  const setHostBind = () => {
    // 避免多个脚本，重复执行
    if (acPageWindow.isACBaiduInit) {
      throw new Error('已经有脚本在运行了，疑似重复安装')
    } else {
      acPageWindow.isACBaiduInit = true
    }
    acListen('ACBlockRules', (key, oldVal, newVal = '[]', remote) => {
      if (acPageWindow.webInterface) { acPageWindow.webInterface.update(); return; }
      try {
        const rules = JSON.parse(newVal);
        if (Array.isArray(rules) && typeof PageBlockFunc !== 'undefined') {
          CONST.blockRuleList = rules.filter(x => typeof x === 'string');
          PageBlockFunc._updateRegListRule();
          PageBlockFunc.start();
        }
      } catch(e) { console.warn('[AC Modern] 规则同步失败', e); }
    })
    if (location.host.includes('tujidu.com') || location.host.includes('90dao.com') || location.host.includes('localhost')) {
      acPageWindow.AC_GM_Interface = {
        async get(key, dataStr) {
          if (key.includes('op_')) {
            const trueKey = trueKeyFix(key)
            const config = JSON.parse(await acStorage.getValue('ACConfig', '{}'))
            let res = config[trueKey] || JSON.parse(dataStr)
            if (key.includes('common')) {
              res.version = '1.6'
            }
            return res
          } else {
            return JSON.parse(await acStorage.getValue(key, dataStr))
          }
        },
        async save(key, dataObj) {
          if (key.includes('op_')) {
            const trueKey = trueKeyFix(key)
            const config = JSON.parse(await acStorage.getValue('ACConfig', '{}'))
            config[trueKey] = dataObj
            acStorage.setValue('ACConfig', JSON.stringify(config))
            acStorage.setValue('SyncConfig', JSON.stringify({ refreshUrl: true })) // 触发到Sync上，通过Sync通信
          } else {
            console.log('设置save函数')
            acStorage.setValue(key, JSON.stringify(dataObj)) // 需要是string了
          }
        },
        async change(key, dataObj) {
          const trueKey = trueKeyFix(key)
          const Sync = JSON.parse(await acStorage.getValue('ACConfig', '{}'))
          Sync[trueKey] = dataObj
          acStorage.setValue('SyncConfig', JSON.stringify(Sync)) // 触发到Sync上，通过Sync通信
        },
      }

      function trueKeyFix(key) {
        return key.replace(/^op_/, '').replace('duckgo', '')
      }

      if (location.host.includes('localhost')) {
        acPageWindow.isDevMode = true
      }

      throw new Error('90dao不需要执行其他函数，抛出异常表示结束')
    }
  }

  try {
    setHostBind()
  } catch (e) {
    // Duplicate instance or legacy configuration bridge.
    console.debug('[搜索净化] 初始化终止:', e?.message || e);
    return;
  }

  class SiteOptions {
    constructor(_gmInstance) {
      this.gmInstance = _gmInstance
      // 名字自动映射的
      this.siteName = this.gmInstance._getSiteName()
      this.useItem = {
        SiteTypeID: 0,
        MainType: "",
        Stype_Normal: "",
        FaviconType: "",
        FaviconAddTo: "",
        CounterType: "",
        BlockType: "",
        MultiPageType: "",
        pager: {
          nextLink: "",
          pageElement: "",
          HT_insert: ["", 2], // 1 = beforebegin; 2 = beforeend
          replaceE: "",
          stylish: "",
          afertPagerAutoCallFunc: (pageElements, scriptElements) => {
          } // 执行完脚本后，执行这个函数
        }
      }

      if (this['_s_' + this.siteName]) {
        this.useItem = Object.assign({
          pageNum: 1, // 页码
          pageUrl: '', // 下一页的地址
        }, this['_s_' + this.siteName]())
      } else {
        this.siteName = ''
      }

      // 作为静态参数用
      this.baidu = this._s_baidu()
      this.google = this._s_google()
      this.bing = this._s_bing()
      this.haosou = this._s_haosou()
      this.duck = this._s_duck()
      this.brave = this._s_brave()
      this.yahoo = this._s_yahoo()
      this.baidu_xueshu = this._s_baidu_xueshu()
      this.google_scholar = this._s_google_scholar()
    }

    _s_baidu() {
      if (this.useItem.SiteTypeID === 1) {
        if (location.href.search(/(&|\?)(wd|word)=/) < 0) {
          console.mylog('禁用CSS的')
          this.gmInstance.curConfig.enableCSS = false
        }
      }

      return {
        SiteTypeID: 1,
        MainType: "#content_left > .c-container, #content_left > #double > .c-container",
        Stype_Normal: "h3.t>a, .c-container article a",
        FaviconType: "h3 a",
        FaviconAddTo: "h3",
        CounterType: "#content_left>#double>div[srcid] *[class~=t]>a:first-child,[class~=op_best_answer_question],#content_left>div[srcid] *[class~=t]>a:first-child,[class~=op_best_answer_question]",
        BlockType: "h3 a",
        MultiPageType: "#container #content_left, body[news] #container #content_left>div:not([class]):not([id])",
        pager: {
          nextLink: '//div[@id="page"]//a[contains(span/text(), "下一页")]',
          pageElement: "css;div#content_left > *",
          HT_insert: ["css;div#content_left", 2], // 1 = beforebegin; 2 = beforeend
          replaceE: "css;#page",
          stylish: ".autopagerize_page_info, div.sp-separator {margin-bottom: 10px !important;}.c-container:not([data-ac-rich-result]) .c-img-border{display:none}",
        }
      }
    }

    _s_bing() {
      // 图片站 、地图站、购物站
      if (this.useItem.SiteTypeID === 5) {
        if (location.href.search(/images\/search/) > 0) {
          console.mylog("特殊站,不加载样式，不添加menu");
          this.gmInstance.curConfig.enableCSS = false
        } else if (location.href.search(/search/) > 0) {
          this.gmInstance.curConfig.enableCSS = true // 仅在搜索结果页，展示背景图即可
        } else {
          this.gmInstance.curConfig.enableCSS = false
        }
      }

      return {
        SiteTypeID: 5,
        MainType: "#b_results>li",
        Stype_Normal: "h2>a",
        FaviconType: ".b_attribution>cite",
        FaviconAddTo: "h2",
        CounterType: "#b_results>li[class~=b_ans] h2,#b_results>li[class~=b_algo] h2",
        BlockType: "h2 a",
        MultiPageType: "#b_content #b_results",
        pager: {
          nextLink: "//a[contains(@class,\"sb_pagN\")]",
          pageElement: "id(\"b_results\")/li[not(contains(@class,\"b_pag\") or contains(@class,\"b_ans b_top\"))]",
          HT_insert: ["id(\"b_results\")/li[contains(@class,\"b_pag\")]", 1], // 1 = beforebegin; 2 = beforeend
          replaceE: "id(\"b_results\")//nav[@role=\"navigation\"]",
        }
      }
    }

    _s_google() {
      // 图片站 、地图站、购物站
      if (this.useItem.SiteTypeID === 4) {
        if (location.href.search(/tbm=(isch|lcl|shop|flm)/) > 0) {
          console.mylog("特殊站,不加载样式，不添加menu");
          this.gmInstance.curConfig.enableCSS = false
        }
      }

      return {
        SiteTypeID: 4,
        MainType: "#rso .vt6azd, div[data-micp-id='rso'] .vt6azd",
        FaviconType: ".zReHs",
        FaviconAddTo: "h3",
        CounterType: "#rso .vt6azd h3:not(table h3),._yE>div[class~=_kk] h3",
        BlockType: ".vt6azd h3", // 修复block翻页的问题
        MultiPageType: ".srg, #rso, div[two-father], #rso>div:not(.vt6azd), #kp-wp-tab-overview",
        pager: {
          nextLink: "id('pnnext')|id('navbar navcnt nav')//td[span]/following-sibling::td[1]/a|id('nn')/parent::a",
          pageElement: "id('rso')|id('center_col')/style[contains(.,'relative')][id('rso')]",
          HT_insert: ["id('botstuff')", 1], // 1 = beforebegin; 2 = beforeend
          replaceE: '//div[@id="navcnt"] | //div[@id="rcnt"]//div[@role="navigation"]',
          afertPagerAutoCallFunc: (pageElements, scriptElements, toElement) => {
            // 插入scripts & style - 保证js加载
            scriptElements.forEach((one) => {
              const newScript = document.createElement('script')
              newScript.textContent = one.textContent
              newScript.type = one.type
              newScript.nonce = one.nonce
              try {
                toElement.appendChild(newScript)
              } catch (e) {
              }
            })
          } // 执行完脚本后，执行这个函数
        }
      }
    }

    _s_haosou() {
      if (this.useItem.SiteTypeID === 3) {
      }
      return {
        SiteTypeID: 3,
        MainType: ".res-list",
        Stype_Normal: "h3>a",
        FaviconType: "cite",
        FaviconAddTo: "h3",
        CounterType: ".results>div",
        BlockType: "h3 a",
        // TODO 增加这个
        MultiPageType: ".result li", // 多列模式下，待选择的元素，未来再说
        pager: {
          nextLink: "//div[@id='page']//a[text()='下一页>'] | id('snext')",
          pageElement: "//div[@id='container']/div[@id='main']/ul[@class='result']/li",
          HT_insert: ["//div[@id='container']//ul[@class='result']", 2], // 1 = beforebegin; 2 = beforeend
          replaceE: "id('page')",
          afertPagerAutoCallFunc: (pageElements, scriptElements) => {
            So.web.lazyLoad.init() // 加载好搜图片的
          } // 执行完脚本后，执行这个函数
        }
      }
    }

    _s_duck() {
      if (this.useItem.SiteTypeID === 10) {
      }
      return {
        SiteTypeID: 10,
        MainType: "#react-layout li",
        FaviconType: ".nrn-react-div .result__url__domain",
        FaviconAddTo: "h2",
        CounterType: "#react-layout li h2 a",
        BlockType: "h2 a",
        MultiPageType: "#react-layout .react-results--main",
        pager: {
          nextLink: "//a[contains(@class,\"sb_pagN\")]",
          pageElement: "id(\"b_results\")/li[not(contains(@class,\"b_pag\") or contains(@class,\"b_ans b_top\"))]",
          HT_insert: ["id(\"b_results\")/li[@class=\"b_pag\"]", 1], // 1 = beforebegin; 2 = beforeend
          replaceE: "id(\"b_results\")//nav[@role=\"navigation\"]",
        }
      }
    }

    _s_brave() {
      return {
        SiteTypeID: 11,
        MainType: "#results > div:has(.snippet-title), #results .snippet",
        Stype_Normal: ".snippet-title a, a.snippet-title, h2 a",
        FaviconType: ".snippet-url, cite",
        FaviconAddTo: ".snippet-title, h2",
        CounterType: "#results .snippet-title, #results h2",
        BlockType: ".snippet-title, h2",
        MultiPageType: "#results",
      }
    }

    _s_yahoo() {
      return {
        SiteTypeID: 12,
        MainType: "#web .algo",
        Stype_Normal: ".compTitle a, h3 a, a[data-ylk*='slk:ttl']",
        FaviconType: ".compUrl, .fz-ms, cite",
        FaviconAddTo: ".compTitle, h3",
        CounterType: "#web .algo .compTitle, #web .algo h3",
        BlockType: ".compTitle, h3",
        MultiPageType: "#web",
      }
    }

    _s_baidu_xueshu() {
      if (this.useItem.SiteTypeID === 8) {
        console.warn('启动百度学术特殊设置')
        this.gmInstance.curConfig.adsStyleMode = 2
      }

      return {
        SiteTypeID: 8,
        MainType: "#content_left .result",
        Stype_Normal: "h3.t>a, #results .c-container>.c-blocka",
        FaviconType: "h3",
        FaviconAddTo: "h3",
        CounterType: "#content_left>#double>div[srcid] *[class~=t]>a,[class~=op_best_answer_question],#content_left>div[srcid] *[class~=t]>a,[class~=op_best_answer_question]",
        BlockType: "h3 a",
      }
    }

    _s_google_scholar() {
      if (this.useItem.SiteTypeID === 4.1) {
      }

      return {
        SiteTypeID: 4.1,
        MainType: "#rso .g, div[data-micp-id='rso'] .g",
        FaviconType: ".iUh30",
        FaviconAddTo: "h3",
        CounterType: "#rso .g h3:not(table h3),._yE>div[class~=_kk] h3",
        BlockType: "a:not([href*='translate.google.com'])", // 修复block翻页的问题
        pager: {
          nextLink: '//a[./span[@class="gs_ico gs_ico_nav_next"]]',
          pageElement: '//div[@class="gs_r gs_or gs_scl"]',
          HT_insert: null, // 1 = beforebegin; 2 = beforeend
          replaceE: '//div[@id="navcnt"] | //div[@id="rcnt"]//div[@role="navigation"]',
        }
      }
    }
  }

  class BaseConfig {
    constructor(isEngine = true) {
      this.commonStyleEnable = true // 是否开启默认效果优化
      this.commonStyleLink = ''
      this.commonStyleLess = ''

      // 搜索引擎的逻辑
      if (isEngine) {
        this.adsStyleEnable = true // 是否开启默认效果优化
        this.adsStyleMode = '2' // 0-不带css；1-单列靠左；2-单列居中；3-双列居中
        this.HuYanMode = false // 护眼模式
        this.HuYanMode_Color = '#ffffff' // 护眼模式-颜色

        this.BgEnable = false // 背景图-是否启用
        this.BgUseUrl = '' // 默认背景图
        this.BgFit = true // 背景图-是否适应
        this.BgBase64Image = '' // 这个KEY暂时不使用

        this.customStyleEnable = false
        this.customStyleLink = ''
        this.customStyleLess = ''
      }
    }
  }

  class CSSAutoInsert {
    constructor() {
      this.hasChanged = false
      this.cssInsertSet = {}
      this.isUpdating = false; // 是否已经调度了更新
      this.isFirstRun = true;  // 标记是否为首次运行
      this.updatePaused = false; // 是否暂停更新（用于批量原子更新）
    }

    _requestUpdate() {
      if (this.isUpdating || this.updatePaused) return;

      // 如果是首次运行，同步执行首次完整注入
      if (this.isFirstRun) {
        this.isFirstRun = false;
        this.hasChanged = false;
        this.doInsert();
        return;
      }

      this.isUpdating = true;
      requestAnimationFrame(() => {
        if (this.hasChanged) {
          this.hasChanged = false;
          this.doInsert();
        }
        this.isUpdating = false;
      });
    }

    pause() {
      this.updatePaused = true;
    }

    resume() {
      this.updatePaused = false;
      if (this.hasChanged) {
        this._requestUpdate();
      }
    }

    add(uniqueName, cssText) {
      uniqueName = 'AC-' + uniqueName // 加上特殊前缀，标志关键词

      // 如果有，并且数据还一模一样，那么跳过；如果数据不一样，那么覆盖
      if (this.cssInsertSet[uniqueName] === `\n/************${uniqueName}*********/\n` + cssText) {
        return
      }
      console.mylog('--->插入样式表:' + uniqueName)
      this.cssInsertSet[uniqueName] = `\n/************${uniqueName}*********/\n` + cssText
      this.hasChanged = true
      this._requestUpdate();
    }

    remove(uniqueName) {
      uniqueName = 'AC-' + uniqueName // 加上特殊前缀，标志关键词
      if (this.cssInsertSet[uniqueName]) {
        console.mylog('--->移除样式表:' + uniqueName)
        delete this.cssInsertSet[uniqueName]
        this.hasChanged = true
        this._requestUpdate();
      }
    }

    clear() {
      this.cssInsertSet = {}
      this.hasChanged = true
      this._requestUpdate();
    }

    doInsert() {
      const cssText = Object.values(this.cssInsertSet).join('\n')
      MyApi.addStyle(cssText, 'AC-CSSAutoInsertBase', Object.keys(this.cssInsertSet).join(' ')) // 方便排查css插入
      console.mylog('插入CSS完成')
    }
  }

  class ACGM {
    constructor() {
      this.initGM()
      this.bindGM()
    }

    async initACGM() {

      let ACConfig = {}
      this.blockRuleList = []
      const DefaultConfig = {
        common: {
          version: '', // 从代码中动态拉取，丢弃任何值
          isDevMode: false, // 是否为调试模式，从页面给出来的
          isLocalDevMode: false, // 是否为本地调试模式，从页面给出来的，用于加载本地CSS
          localDebugBaseUrl: '', // 本地调试模式，本地CSS的入口地址
          isRedirectEnable: false, // 是否开启重定向功能
          isAdsEnable: true, // 是否开启去广告模式
          isFaviconEnable: true, // 是否开启Favicon图标
          isAutopage: true, // 是否开启自动翻页功能

          isBlockEnable: true, // 是否开启去拦截模式
          isBlockResultDisplay: true, // 是否删除已拦截的条目
          isBlockBtnDisplay: true, // 是否显示block按钮

          isRightDisplayEnable: true, // 是否开启右侧边栏
          isCounterEnable: false, // 是否显示计数器
          isALineDisable: false, // 是否禁止下划线
          isDarkModeEnable: false,
          modernStyleEnable: true, // 极简卡片
          searchSwitcherEnable: true, // 左侧搜索引擎快捷栏
          desktopBaiduHideFeed: true, // 百度桌面：隐藏右侧信息流和独立搜索推荐
          baiduHideBaijiahao: true, // 百度搜索：独立屏蔽百家号来源结果，默认开启
          mobileBaiduHideAI: false, // 可选：隐藏百度移动端 AI 摘要
          mobileBaiduHideRecommendations: true, // 隐藏大家还在搜、相关搜索推荐
          mobileBaiduHideMedia: true, // 隐藏推荐视频、笔记及百科内嵌视频轮播

          ...new BaseConfig(false)
        },
        baidu: {
          doRemoveSug: true, // 删除移动预测
          doRemoveAIGen: false, // 移除百度AI搜索结果
          baiduLiteEnable: false, // 启用百度Lite样式表
          ...new BaseConfig()
        },
        google: {
          useBaiduLogo: false, // 默认不使用百度logo
          ...new BaseConfig()
        },
        bing: {
          optimizeBing: true,
          ...new BaseConfig()
        },
        duck: {
          optimizeDuck: true, // 是否开启优化
          ...new BaseConfig()
        },
        brave: { ...new BaseConfig() },
        yahoo: { ...new BaseConfig() },
        haosou: {
          ...new BaseConfig(false)
        }
      };
      try {
        let res = await acStorage.getValue("ACConfig", "{}")
        ACConfig = JSON.parse(res);

        res = await acStorage.getValue("ACBlockRules", "[]")
        this.blockRuleList = JSON.parse(res);
        if (!Array.isArray(this.blockRuleList)) this.blockRuleList = [];
        this.blockRuleList = this.blockRuleList.filter(x=>typeof x==='string');
      } catch (e) {
        console.error('出bug了')
        ACConfig = DefaultConfig
      }
      // 随便给一个值初始化，这个值，只是临时的值，如果需要写入，也是从另一端拉取，不是这个值来覆盖的
      this.curConfig = {
        ...DefaultConfig.common,
        ...DefaultConfig.baidu
      }

      this.sortIndex = 1
      this.bingScrollPos = 0
      this.ACConfig = Object.fromEntries(Object.entries(DefaultConfig).map(([key, value]) => [key, {...value, ...(ACConfig?.[key] || {})}])) // 作为临时修改用
      // this.enableCSS = true
      this.cssAutoInsert = new CSSAutoInsert()
      this.cssFavionList = reactive({
        list: []
      })

      this.adsCSSList = {
        baiduLiteStyle: '',

        leftCommonStyle: '',
        onePageStyle: '',
        twoPageStyle: '',
        multiPageStyle: '',
        expandPageStyle: '',

        customStyle: '', // 自定义样式表
        commonStyle: '', // 全局样式表

        huyanStyle: '',
        bgAutoFitStyle: '',
        darkModeStyle: '', // 暗黑护眼色

        faviconStyle: '', // 动态插入的favicon的数据
      }

      this.lock = {
        bodyLocked: true,
        headLocked: true,
        pageLoadingLocked: false,
        isBlockChecking: false,
        isFaviconChecking: false,
        isCounterChecking: false,
        afterBlockChangeChecked: true, // 数据刷新后，是否检查过了，用于减少reg判定
      }
      // 数据先初始化
      this.curConfig = reactive({
        enableCSS: true,
        ...this.ACConfig.common,
        ...this.ACConfig[({google_scholar:'google',baidu_xueshu:'baidu'})[this._getSiteName()] || this._getSiteName()]
      })
      // 再得到真实options，并调整config
      this.options = new SiteOptions(this)
      await this.loadSiteCSS().catch(e => console.warn('[AC Modern] 原版样式加载失败',e))
      this.waitBodyHead()
      this.openSeetingsUrl = ''
      this.check90daoConn()
    }

    initGM() { /* V1.5: use the manager API facade above. */ }

    bindGM() {
      acMenu('搜索净化 · 打开设置', function () {
        if (document.body && typeof PageFunc !== 'undefined') {
          const host = document.getElementById('ac-modern-ui');
          if (host) host.dispatchEvent(new Event('ac-open')); else PageFunc.InsertSettingMenu(true);
        }
      });
      acMenu('搜索净化 · 重置设置（保留屏蔽规则）', async function () {
        if (!confirm('恢复默认设置？屏蔽规则将保留。')) return;
        await acStorage.setValue('ACConfig', '{}');
        location.reload();
      });
    }

    check90daoConn() {
      this.openSeetingsUrl = 'https://ac-baidu.tujidu.com/pages/custom/#' + this.options.siteName;
    }

    saveConfig() {
      const commonConfig = this.ACConfig['common']
      const siteConfig = this.ACConfig[this.options.siteName]
      for (const key in siteConfig) {
        siteConfig[key] = this.curConfig[key]
      }
      for (const key in commonConfig) {
        commonConfig[key] = this.curConfig[key]
      }
      acStorage.setValue('ACConfig', JSON.stringify(this.ACConfig));
    }

    saveBlockRule() {
      acStorage.setValue('ACBlockRules', JSON.stringify(this.blockRuleList));
    }

    renewConfig(newConfig) {
      const chooseCfg = newConfig[this.options.siteName]
      const commonCfg = newConfig['common']
      if (chooseCfg) {
        Object.assign(this.curConfig, chooseCfg)
      }
      if (commonCfg) {
        Object.assign(this.curConfig, commonCfg)
      }
    }

    async loadStyleByName_WithLessCache(styleName) {
      if (CONST.curConfig.isDevMode && CONST.curConfig.isLocalDevMode && CONST.curConfig.localDebugBaseUrl) {
        const renderCSSKeyName = '__AC.RenderCSS__' + styleName
        return await setLocalLessData(renderCSSKeyName, getDebugStyle) // 不带缓存，随时刷新了
        // return await cacheStyle(renderCSSKeyName, getDebugStyle) // 带缓存，随时刷新了
      } else {
        return await cacheStyle(styleName, getRenderStyle).catch(e => { console.warn('[AC Modern] 样式资源不可用:',styleName,e); return ''; })
      }

      async function cacheStyle(styleName, getLessDataFunc) {
        const renderCSSKeyName = '__AC.RenderCSS__' + styleName
        const localData = localStorage.getItem(renderCSSKeyName)
        if (localData) {
          setTimeout(() => {
            console.mylog('*****有缓存了，但是在刷新了：' + styleName)
            setLocalLessData(renderCSSKeyName, getLessDataFunc).catch(()=>{})
          }, 2000)
          return localData
        } else {
          console.mylog('*****没有缓存' + styleName)
          return await setLocalLessData(renderCSSKeyName, getLessDataFunc)
        }
      }

      async function setLocalLessData(renderCSSKeyName, getLessDataFunc) {
        const { css = '' } = await less.render(await getLessDataFunc());
        localStorage.setItem(renderCSSKeyName, css)
        return css
      }

      async function getDebugStyle() {
        const dataUrl = `${CONST.curConfig.localDebugBaseUrl}${styleName}.less`
        const [err, text] = await MyApi.http.get(dataUrl)
        if (!err) {
          return text
        } else {
          console.error('加载失败', dataUrl)
        }
        return ''
      }

      async function getRenderStyle() {
        return acResourceText(styleName)
      }
    }

    async loadSiteCSS() {
      if (acMobile && acMobileEngines.includes(this.options.siteName)) return; // mobile uses local CSS, not desktop Less
      if (typeof less === 'undefined' || typeof less.render !== 'function') return; // local CSS still initializes
      console.mylog('CSS加载开始' + +this.curConfig.adsStyleMode)
      // 加载多列
      if (this.curConfig.adsStyleEnable && !(this.options.siteName === 'baidu' && +this.curConfig.adsStyleMode === 2)) {
        if (+this.curConfig.adsStyleMode >= 1) {
          this.adsCSSList.leftCommonStyle = await this.loadStyleByName_WithLessCache(this.options.siteName + 'CommonStyle') // 单列效果
        }
        if (+this.curConfig.adsStyleMode >= 2) {
          this.adsCSSList.onePageStyle = await this.loadStyleByName_WithLessCache(this.options.siteName + 'OnePageStyle') // 单列居中
        }
        if (+this.curConfig.adsStyleMode >= 3) {
          this.adsCSSList.twoPageStyle = await this.loadStyleByName_WithLessCache(this.options.siteName + 'TwoPageStyle') // 双列效果
        }
        if (+this.curConfig.adsStyleMode >= 4) {
          this.adsCSSList.multiPageStyle = await this.getMultiPageStyle() // 多列效果
        }
      }
      // 加载百度Lite
      if (this.curConfig.baiduLiteEnable) {
        this.adsCSSList.baiduLiteStyle = await this.loadStyleByName_WithLessCache('baiduLiteStyle')
      }
      // 加载背景图优化
      if (this.curConfig.BgEnable && this.curConfig.BgFit) {
        this.adsCSSList.bgAutoFitStyle = await this.loadStyleByName_WithLessCache('BgAutoFit')
      }
      // 加载护眼样式
      if (this.curConfig.HuYanMode) {
        this.adsCSSList.huyanStyle = await this.getHuyanStyle()
      }

      if (this.curConfig.isDarkModeEnable) {
        this.adsCSSList.darkModeStyle = await this.loadStyleByName_WithLessCache('HuaHua-ACDrakMode')
      }
      // 加载自定义样式
      if (this.curConfig.customStyleEnable) {
        console.mylog('触发custom更新')
        const { css = '' } = await less.render(this.curConfig.customStyleLess);
        this.adsCSSList.customStyle = css
      }
      // 加载其他样式
      if (this.curConfig.commonStyleEnable) {
        console.mylog('触发common更新')
        const { css = '' } = await less.render(this.curConfig.commonStyleLess);
        this.adsCSSList.commonStyle = css
      }
      console.mylog('CSS加载结束')
      // Modern: only load enabled styles; no eager fetching of unused resources.
    }

    getMultiPageStyle() {
      return this.options.useItem.MultiPageType +
        (+this.curConfig.adsStyleMode === 4 ?
          "{grid-template-columns: repeat(3, 33.3%); grid-template-areas:'xmain xmain xmain';}" :
          "{grid-template-columns: repeat(4, 25%); grid-template-areas:'xmain xmain xmain xmain';}")
    }

    async getHuyanStyle() {
      function Lighter(oriRGB, deltaY) {
        function clip255(value) {
          if (value > 255) return 255;
          if (value < 0) return 0;
          return value;
        }

        // 按比例缩放 + 1/deltaY
        // HEX 2 RGB
        let rgb = oriRGB.replace("#", "");
        let R = parseInt("0x" + rgb.substr(0, 2));
        let G = parseInt("0x" + rgb.substr(2, 2));
        let B = parseInt("0x" + rgb.substr(4, 2));
        // RGB 2 YUV
        let Y = ((66 * R + 129 * G + 25 * B + 128) >> 8) + 16;
        let U = ((-38 * R - 74 * G + 112 * B + 128) >> 8) + 128;
        let V = ((112 * R - 94 * G - 18 * B + 128) >> 8) + 128;
        Y = Y * (1 + 1.0 / deltaY);// 提高亮度
        // YUV 2 RGB
        R = clip255((298 * (Y - 16) + 409 * (V - 128) + 128) >> 8);
        G = clip255((298 * (Y - 16) - 100 * (U - 128) - 208 * (V - 128) + 128) >> 8);
        B = clip255((298 * (Y - 16) + 516 * (U - 128) + 128) >> 8);
        return "#" + ((R << 16) + (G << 8) + B).toString(16);
      }

      let HuyanStyle = await this.loadStyleByName_WithLessCache('HuYanStyle')
      const huyanColor = this.curConfig.HuYanMode_Color

      return HuyanStyle
        .replace(/#aaa(a*)/igm, huyanColor)
        .replace(/#bbb(b*)/igm, Lighter(huyanColor, -40))
        .replace(/#ccc(c*)/igm, Lighter(huyanColor, 45));
    }

    async loadAllStyle() {
      if (!this.adsCSSList.leftCommonStyle) this.adsCSSList.leftCommonStyle = await this.loadStyleByName_WithLessCache(this.options.siteName + 'CommonStyle') // 单列效果
      if (!this.adsCSSList.onePageStyle) this.adsCSSList.onePageStyle = await this.loadStyleByName_WithLessCache(this.options.siteName + 'OnePageStyle') // 单列居中
      if (!this.adsCSSList.twoPageStyle) this.adsCSSList.twoPageStyle = await this.loadStyleByName_WithLessCache(this.options.siteName + 'TwoPageStyle') // 双列效果
      if (!this.adsCSSList.baiduLiteStyle) this.adsCSSList.baiduLiteStyle = await this.loadStyleByName_WithLessCache('baiduLiteStyle')
      if (!this.adsCSSList.bgAutoFitStyle) this.adsCSSList.bgAutoFitStyle = await this.loadStyleByName_WithLessCache('BgAutoFit')
      if (!this.adsCSSList.darkModeStyle) this.adsCSSList.darkModeStyle = await this.loadStyleByName_WithLessCache('HuaHua-ACDrakMode')
    }

    waitBodyHead() {
      // 永远执行
      MyApi.safeWaitFunc(() => {
        return document.head
      }, () => {
        console.mylog('解锁head')
        this.lock.headLocked = false
      })
      MyApi.safeWaitFunc(() => {
        return document.body
      }, () => {
        console.mylog('解锁body')
        this.lock.bodyLocked = false
      })
    }

    addIntervalTrigger(site = '', waitAt = 'now', callback, interval_time = 0, runTimes = 1) {
      console.mylog('addIntervalTrigger', site, "------------", this.options.siteName)
      if (site !== 'all' && this.options.siteName !== site) return

      let count = runTimes
      const intId = MyApi.setIntervalRun(async () => {
        if (runTimes > 1 && document.hidden) return;
        if (
          !((waitAt === 'now') ||
            (waitAt === 'body' && !this.lock.bodyLocked) ||
            (waitAt === 'head' && !this.lock.headLocked))
        ) {
          return
        }
        if (count-- > 0) {
          await callback(count)
        } else {
          clearInterval(intId)
        }
      }, interval_time)
    }

    _getSiteName() {
      const specialRule = {
        'search.brave.com': 'brave',
        'search.yahoo.com': 'yahoo',
        'search.yahoo.co.jp': 'yahoo',
        'xueshu.baidu.com': 'baidu_xueshu',
        'scholar.google.com': 'google_scholar',
        'so.com': 'haosou',
      }
      let useRule = Object.keys(specialRule).find(one => location.host.includes(one))
      if (!useRule) {
        useRule = location.host.replace(/.*(baidu|google|bing|duck|brave|yahoo).*/, '$1')
      } else {
        return specialRule[useRule]
      }
      return useRule
    }
  }

  const CONST = new ACGM()
  await CONST.initACGM()
  if (!CONST.options.useItem.SiteTypeID) return;

  class PageFuncClass {
    constructor() {
      this.removeAds = this.removeAdFunc()
    }

    GoogleInBaiduMode() {
      MyApi.safeGetNodeFunc("#logo img, #logocont img", function (node) {
        let faNode = node.parentNode.parentNode;
        if (faNode.hasAttribute('xchanged')) return
        faNode.classList.add("baidu");
        faNode.setAttribute('xchanged', 1)
        node.removeAttribute("src");
        node.src = "https://www.baidu.com/img/flexible/logo/pc/result.png";
        node.width = "125";
        node.removeAttribute("height");
      });
      MyApi.safeGetNodeFunc("a#logo", function (node) {
        let faNode = node.parentNode.parentNode;
        if (faNode.hasAttribute('xchanged')) return
        faNode.classList.add("baidu");
        faNode.setAttribute('xchanged', 1)
        node.querySelector('svg').style.display = 'none'
        const newImage = document.createElement('img')
        newImage.src = "https://www.baidu.com/img/flexible/logo/pc/result.png"
        newImage.width = "125"
        node.appendChild(newImage)
      });
      MyApi.safeGetNodeFunc("img[alt='Google']", function (node) {
        if (node.hasAttribute('xchanged')) return
        node.setAttribute('xchanged', 1)
        node.removeAttribute("srcset");
        node.src = "https://www.baidu.com/img/flexible/logo/pc/result.png";
        node.style.height = '72px'
        // node.style.marginTop = '-10px'
      });
      MyApi.safeGetNodeFunc("form[role='search'] .logo img", function (node) {
        if (node.hasAttribute('xchanged')) return
        node.setAttribute('xchanged', 1)
        node.removeAttribute("srcset");
        node.src = "https://www.baidu.com/img/flexible/logo/pc/result.png";
        node.setAttribute("height", "30");
        // node.style.marginTop = '-10px'
      });
      if (!document.title.includes('百度')) {
        document.title = document.title.replace(/^Google/, "百度一下，你就知道")
          .replace(/ - Google 搜索/, "_百度搜索")
          .replace(/ - Google Search/, "_百度搜索");
      }
      MyApi.safeGetNodeFunc("head", function () {
        let linkTarget = document.querySelector("link[type='image/x-icon']");
        if (linkTarget && linkTarget.href.includes('baidu')) {
          return
        }
        linkTarget = document.createElement('link')
        linkTarget.type = 'image/x-icon';
        linkTarget.rel = 'shortcut icon';
        linkTarget.href = 'https://www.baidu.com/favicon.ico';
        document.head.appendChild(linkTarget);
        document.querySelector('link[rel="icon"]').href = 'https://www.baidu.com/favicon.ico'
      })
    }

    removeAdFunc() {
      function removeBaiduAd() {
        // 移除右侧栏广告
        MyApi.safeRemove_xpath("id('content_right')/div[.//a[starts-with(text(), '广告')]]");
        // 移除标准广告
        MyApi.safeRemove_xpath("id('content_left')/div[.//span[contains(@class, 'tuiguang') or contains(@class, 'brand')][contains(text(), '广告')]]");
        // 移除标准广告 - 新
        MyApi.safeRemove_xpath("id('content_left')/div[.//a[text()='广告']]");
        // 移除右侧栏顶部-底部无用广告
        MyApi.safeRemove_xpath("id('content_right')/br");
        MyApi.safeRemove_xpath("id('content_right')/div[not(@id)]");
        // 移除顶部可能出现的 "为您推荐"
        MyApi.safeRemove_xpath("id('content_left')//div[contains(@class, '_rs')]");

        /****移除Mobile模式上的部分广告****/
        MyApi.safeRemove_xpath("id('page-bd')/div[not(contains(@class, 'result'))]");
        MyApi.safeRemove_xpath("id('page-bd')/div[not(@class)]");
        MyApi.safeRemove_xpath("//div[@class='na-like-container']");
      }

      function removeGoogleAd() {
        MyApi.safeRemoveAd("#bottomads");
        MyApi.safeRemoveAd('div[aria-label="广告"]');
        MyApi.safeRemoveAd('div[aria-label="Ads"]');
      }

      function removeBingAd() {
        MyApi.safeRemoveAd(".b_ad");
        MyApi.safeRemove_xpath("id('b_results')/li[./div[@class='ad_fls']]");

        // 移除特殊tag，带url标记的广告类 -- 新版的bing似乎比较特殊，无法判定了
        const resList = [...document.querySelectorAll("ol>li")].filter(one => one.querySelector('p')) // 定位到所有包含p标签的li
        const removeWith = [
          'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADoAAAALCAYAAAAunZ4gAAAAAXNSR0IArs4c6QAAAl5JREFUSEvlVrtuE0EUPXdW8lqWgA8A8QHJByBBTZDShiiUSMmu3FhRSB9IPgAKd7t2T2SgjAw9rz5AD/kBQLLWtnYOuquZ1cTYMpQGV+ur2fs459wzK/hPfuLnTJJkS0ReBHOfZln2YJVw6HQ6V4uiOAPwLM/zl2Hv1aDtdvu6tfYdyUd6IPjfz/P8ZFWGXTpomqa3RGRAcjvLso/hYDo0ySHJ1wAOAXwHcE/P+cQicsfH4zj+MplMzkheANjRXCTvK4BaB4DmuRbm8cACuAngqzHmtntP634DsK4xkrskj11/teLSNH2utUTknKTWezKXUX0xSZIjEamSkHzsmQyaeK9S1nMANprN5uZ4PM70vIur9J8qCCR7InIx7zzJz5rb1VuL4zh1cnvj45pfRPYUFJKVqnS1ABxoXa3pJarPWleBsNbecO/sLhzUsxiiq0xEUfTBMbqnLDr2e8q+iPSstdU+eOZFZJ/kibXWN75ljDloNBqbRVHcdT5QqyJQzKX8xpiHZVm+8usUEhH6iH9WUJdKd94OesSNMYfW2iGAuhEAPQDbypxffAfQ0BizX5al7nU9qGei2+3+CNVD8q1jbjCbP4qieYOuzRqkk22lqqWDOsft+93zzRhjVBZ9Z1ReQkfGmA1laJF0HdO/MarnSQ5UAVpTmW61Wjuj0eg0UECVn6SXbmWQYY/eBxRMa+2nv5Kul4Yus0hlxtWyBw78U0TW/8SMZnau3q3pdHpFQXOmc0m+Qbw2o/Am8OADOA7707g3IwDnzmMWm9GiK2T26lmVq2a2z/qD4V8f9BciyTQqHtmLjAAAAABJRU5ErkJggg==',
          // ''
        ]
        const adList = resList.filter(one => {
          const url = window.getComputedStyle(one.querySelector('p'), '::before').getPropertyValue('content')
          return removeWith.some(remove => url.includes(remove))
        }) // 检查每一个p标签，里面存在before伪元素，且伪元素中是链接的，均为广告
        adList.forEach(one => one.remove())
      }

      function removeBraveAd() {
        document.querySelectorAll('#results > div[data-type="ad"], #results .snippet[data-type="ad"], #results [data-testid="ad"], #results .ad-result').forEach(node=>node.remove());
      }

      function removeYahooAd() {
        document.querySelectorAll('#web .algo[data-ad], #web .algo:has(.adLabel), #web .algo:has(.compSponsored), #web .compSponsored').forEach(node=>node.remove());
      }

      function removeHaosouAd() {
        MyApi.safeRemoveAd("#so_kw-ad");
        MyApi.safeRemoveAd("#m-spread-left");
        // 移除搜索中底部广告
        MyApi.safeRemoveAd("#m-spread-bottom");
        // 移除右侧栏顶部广告
        MyApi.safeRemove_xpath("id('righttop_box')//li[.//span[contains(text(), '广告')]]");
      }

      return {
        removeBaiduAd,
        removeGoogleAd,
        removeBingAd,
        removeBraveAd,
        removeYahooAd,
        removeHaosouAd
      }
    }

    // Modern UI: local controls in a Shadow DOM, isolated from search engine CSS.
    InsertSettingMenu(open = false) {
      if (!document.body || !CONST.options.useItem.SiteTypeID) return;
      if (!document.querySelector('style.AC-ModernLocal')) {
        MyApi.addStyle(`/* Modern: visual enhancement only, preserving native result content/layout. */
.ac-modern-theme {
  --ac-modern-line: color-mix(in srgb, currentColor 13%, transparent);
  --ac-modern-fill: color-mix(in srgb, currentColor 2%, transparent);
  --ac-modern-hover: color-mix(in srgb, currentColor 5%, transparent);
}
.ac-modern-theme [data-ac-modern-result]:not([data-ac-rich-result]):not([data-ac-modern-blocked]) {
  box-sizing:border-box!important; border:1px solid var(--ac-modern-line)!important;
  border-radius:15px!important; background:var(--ac-modern-fill)!important;
  padding:17px 19px!important; margin-bottom:13px!important; min-width:0;
  box-shadow:none!important; transition:border-color .15s,background-color .15s;
}
.ac-modern-theme [data-ac-modern-result]:not([data-ac-rich-result]):not([data-ac-modern-blocked]):hover {
  background:var(--ac-modern-hover)!important;
  border-color:color-mix(in srgb,currentColor 24%,transparent)!important;
}
.ac-modern-theme [data-ac-modern-result]:not([data-ac-rich-result]) :is(h2,h3) {font-weight:600!important;letter-spacing:-.015em;line-height:1.4!important;overflow-wrap:anywhere;}
.ac-modern-theme [data-ac-modern-result]:not([data-ac-rich-result]) :is(h2,h3) a {text-decoration-thickness:1px;text-underline-offset:3px;}
.ac-modern-theme [data-ac-modern-result]:not([data-ac-rich-result]) :is(cite,.b_caption p,.VwiC3b,.c-abstract,.result__snippet) {line-height:1.65!important;overflow-wrap:anywhere;}
.ac-modern-theme [data-ac-modern-result]:not([data-ac-rich-result]) :is(cite,.b_attribution,.zReHs) {font-size:12px!important;}
.ac-modern-theme .AC-CounterT {background:color-mix(in srgb,currentColor 8%,transparent)!important;color:inherit!important;border:1px solid var(--ac-modern-line);font-size:11px!important;border-radius:6px!important;width:auto!important;min-width:22px;padding:0 5px;line-height:20px!important;font-variant-numeric:tabular-nums;}
.ac-modern-theme .sp-separator {min-width:0!important;border:1px solid var(--ac-modern-line)!important;background:var(--ac-modern-fill)!important;border-radius:12px!important;box-shadow:none!important;margin:14px 0!important;padding:9px!important;color:inherit!important;}
.ac-modern-theme .sp-separator a,.ac-modern-theme .sp-separator a span {color:inherit!important;text-shadow:none!important;}
.ac-loading-spinner {display:none!important;}
.ac-modern-theme .ac-entry-ani {animation:none!important;}
#ac-pager-loader {border-radius:12px!important;background:rgba(25,32,44,.9)!important;box-shadow:0 5px 20px #0002;}
button.ac-modern-block {appearance:none!important;display:inline-flex!important;align-items:center!important;gap:4px!important;vertical-align:middle!important;margin:4px 0 0 8px!important;padding:3px 7px!important;border:1px solid color-mix(in srgb,currentColor 15%,transparent)!important;border-radius:7px!important;background:transparent!important;color:inherit!important;font:11px/1.3 system-ui,sans-serif!important;cursor:pointer!important;opacity:0;transition:opacity .12s,background .12s;}
[data-ac-modern-result]:hover button.ac-modern-block, [data-ac-modern-result]:focus-within button.ac-modern-block,button.ac-modern-block:focus-visible {opacity:1;}
button.ac-modern-block:hover {background:color-mix(in srgb,#dc2626 10%,transparent)!important;color:#d14c4c!important;}
button.ac-modern-block[hidden] {display:none!important;}
[data-ac-modern-blocked="hidden"] {display:none!important;}
[data-ac-modern-blocked="collapsed"] {display:block!important;min-height:0!important;height:auto!important;padding:0!important;margin:8px 0!important;background:transparent!important;border:0!important;box-shadow:none!important;}
[data-ac-modern-blocked="collapsed"] > :not(.ac-modern-reveal) {display:none!important;}
button.ac-modern-reveal {display:block!important;text-align:left!important;width:100%!important;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;border:1px dashed color-mix(in srgb,currentColor 24%,transparent)!important;border-radius:10px!important;background:transparent!important;color:inherit!important;opacity:.72;padding:10px 14px!important;cursor:pointer;font:12px/1.5 system-ui,sans-serif!important;}
button.ac-modern-reveal[hidden]{display:none!important;}
@media(hover:none){button.ac-modern-block{opacity:1;}}
@media(max-width:700px){.ac-modern-theme [data-ac-modern-result]:not([data-ac-rich-result]):not([data-ac-modern-blocked]){padding:12px 13px!important;border-radius:12px!important;}}
@media(prefers-reduced-motion:reduce){.ac-modern-theme [data-ac-modern-result],button.ac-modern-block{transition:none!important;animation:none!important;}}
`, 'AC-ModernLocal');
      }
      const existing = document.getElementById('ac-modern-ui');
      if (existing) {
        const dialog = existing.shadowRoot?.querySelector('dialog');
        if (open && dialog && !dialog.open) existing.dispatchEvent(new Event('ac-open'));
        return;
      }
      const host = document.createElement('div');
      host.id = 'ac-modern-ui';
      if (acMobile && acMobileEngines.includes(CONST.options.siteName)) host.setAttribute('data-mobile','');
      const shadow = host.attachShadow({ mode: 'open' });
      shadow.innerHTML = `
        <style>
          :host{all:initial;position:fixed;right:20px;bottom:22px;z-index:2147483000;display:block;color-scheme:light dark;font:14px/1.5 system-ui,-apple-system,"Segoe UI","Microsoft YaHei",sans-serif;--bg:#fff;--fg:#20242c;--muted:#687281;--line:#e5e8ee;--surface:#f5f7fa;--accent:#2563eb;--accent-fg:#fff;--shadow:0 18px 64px #17203328}
          @media(prefers-color-scheme:dark){:host{--bg:#202329;--fg:#e8eaf0;--muted:#a9b1bf;--line:#393e48;--surface:#292e36;--accent:#91b4ff;--accent-fg:#101c35;--shadow:0 18px 64px #0008}}
          :host([data-dark]){--bg:#202329;--fg:#e8eaf0;--muted:#a9b1bf;--line:#393e48;--surface:#292e36;--accent:#91b4ff;--accent-fg:#101c35;--shadow:0 18px 64px #0008;color-scheme:dark}
          *,*::before,*::after{box-sizing:border-box}button,input,textarea,select{font:inherit}button{cursor:pointer;color:inherit}button:focus-visible,a:focus-visible,textarea:focus-visible,select:focus-visible,input:focus-visible{outline:2px solid var(--accent);outline-offset:3px}button:disabled{opacity:.5;cursor:wait}
          .launcher{display:flex;align-items:center;gap:8px;border:1px solid var(--line);border-radius:16px;padding:11px 14px;background:var(--bg);color:var(--fg);box-shadow:0 4px 18px #0002;font-weight:650;transition:transform .15s,box-shadow .15s}.launcher:hover{transform:translateY(-2px);box-shadow:var(--shadow)}svg{flex:none;width:17px;height:17px}.dot{width:6px;height:6px;background:var(--accent);border-radius:50%}
          dialog{color:var(--fg);background:var(--bg);border:1px solid var(--line);border-radius:22px;padding:0;width:min(480px,calc(100vw - 28px));max-height:min(760px,calc(100dvh - 32px));box-shadow:var(--shadow);overflow:auto;font:inherit;margin:auto}dialog::backdrop{background:#11182766;backdrop-filter:blur(3px)}
          .head{display:flex;justify-content:space-between;align-items:flex-start;padding:22px 22px 16px;border-bottom:1px solid var(--line)}.eyebrow{font-size:11px;letter-spacing:.14em;color:var(--muted);font-weight:700}.head h2{font-size:22px;letter-spacing:-.03em;margin:3px 0 2px}.sub{font-size:12px;color:var(--muted)}.close{border:0;background:var(--surface);border-radius:10px;width:34px;height:34px;font-size:22px;line-height:1}.body{padding:16px 22px}.section{margin-bottom:20px}.section:last-child{margin-bottom:0}.section h3{font-size:12px;color:var(--muted);margin:0 0 9px;font-weight:650;letter-spacing:.04em}.group{border:1px solid var(--line);border-radius:14px;overflow:hidden}.setting{padding:11px 13px;display:flex;align-items:center;justify-content:space-between;gap:14px}.setting+.setting{border-top:1px solid var(--line)}.setting strong{font-size:13px;display:block;font-weight:600}.setting small{display:block;color:var(--muted);font-size:11px;margin-top:2px}.switch{appearance:none;flex:none;width:36px;height:21px;margin:0;position:relative;border-radius:20px;background:var(--line);cursor:pointer;transition:background .15s}.switch::before{content:'';position:absolute;width:15px;height:15px;background:white;border-radius:50%;left:3px;top:3px;box-shadow:0 1px 3px #0003;transition:transform .15s}.switch:checked{background:var(--accent)}.switch:checked::before{transform:translateX(15px)}
          select,textarea{background:var(--surface);color:var(--fg);border:1px solid var(--line);border-radius:10px;padding:8px 10px}select{max-width:55%}textarea{display:block;width:100%;resize:vertical;min-height:96px;line-height:1.6;font:12px/1.6 ui-monospace,Consolas,monospace}.hint{color:var(--muted);font-size:11px;margin:7px 0 0}.rulehead{display:flex;align-items:center;justify-content:space-between}.count{font-size:11px;color:var(--muted)}.foot{position:sticky;bottom:0;background:var(--bg);border-top:1px solid var(--line);padding:14px 22px;display:flex;align-items:center;gap:10px;flex-wrap:wrap}.foot a{color:var(--muted);font-size:12px;text-decoration:none;margin-right:auto}.foot a:hover{text-decoration:underline}.save{background:var(--accent);color:var(--accent-fg);border:0;border-radius:10px;padding:10px 16px;font-weight:650}.error{color:#d34f4f;font-size:12px;width:100%;margin:0}.error:empty{display:none}@media(max-width:500px){:host{right:12px;bottom:14px}.launcher{padding:9px 11px}.head,.body{padding:15px}.foot{padding:12px 15px}}@media(prefers-reduced-motion:reduce){*{transition:none!important}}
          .launcher{border-radius:999px;padding:10px 14px;gap:8px;font-size:13px}.launcher .live{display:none;border-left:1px solid var(--line);padding-left:8px;font-size:11px;color:var(--muted);font-variant-numeric:tabular-nums}.launcher .live:not(:empty){display:inline}.head{padding:20px 24px 16px}.head h2{font-size:23px}.head .eyebrow{letter-spacing:.08em}dialog{width:min(520px,calc(100vw - 28px));max-height:min(780px,calc(100dvh - 28px))}.tabs{display:flex;gap:4px;margin:14px 22px 0;padding:4px;background:var(--surface);border-radius:12px}.tab{flex:1;min-width:0;border:0;border-radius:8px;background:transparent;padding:8px 4px;color:var(--muted);font-size:12px;font-weight:600}.tab[aria-pressed="true"]{background:var(--bg);color:var(--fg);box-shadow:0 1px 4px #0001}.pane[hidden]{display:none!important}.body{min-height:0;padding:16px 22px 20px}.summary{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:0 0 16px}.metric{border:1px solid var(--line);padding:12px 10px;border-radius:12px}.metric b{display:block;font-size:23px;line-height:1.25;letter-spacing:-.05em;font-variant-numeric:tabular-nums}.metric span{font-size:11px;color:var(--muted)}.intro{color:var(--muted);font-size:12px;margin:0 0 16px}.quick{display:grid;gap:8px}.shortcut{display:flex;text-align:left;align-items:center;justify-content:space-between;gap:10px;padding:12px;border:1px solid var(--line);border-radius:12px;background:var(--bg)}.shortcut:hover{background:var(--surface)}.shortcut strong{display:block;font-size:13px}.shortcut small{display:block;color:var(--muted);font-size:11px;margin-top:3px}.shortcut i{font-style:normal;color:var(--muted);font-size:17px}.note{font-size:11px;color:var(--muted);margin:13px 0 0}.foot{padding:12px 22px;justify-content:flex-end}.foot .links{margin-right:auto;display:flex;gap:10px;flex-wrap:wrap}.foot a{margin:0;font-size:11px}.secondary{background:var(--surface);color:var(--fg);border:1px solid var(--line);border-radius:9px;padding:9px 12px;font-weight:600;font-size:12px}.toast{position:absolute;right:0;bottom:56px;display:flex;align-items:center;gap:10px;width:max-content;max-width:min(350px,calc(100vw - 32px));padding:12px 14px;background:var(--bg);color:var(--fg);border:1px solid var(--line);border-radius:13px;box-shadow:var(--shadow);font-size:12px}.toast[hidden],.toast button[hidden]{display:none!important}.toast .message{overflow-wrap:anywhere}.toast button{border:0;background:var(--surface);border-radius:7px;white-space:nowrap;padding:5px 8px;font-size:12px;color:var(--accent);font-weight:650}.toast .dismiss{color:var(--muted);font-size:16px;padding:3px 7px}.rule-actions{display:flex;justify-content:flex-end;margin-top:8px}.rule-actions button{font-size:11px}.status-label{font-size:11px;color:var(--muted);margin:0 0 8px}.save:disabled{cursor:not-allowed}@media(max-width:500px){.tabs{margin:12px 15px 0}.body{padding:15px}.foot{padding:10px 15px}.head{padding:15px}.metric{padding:10px 7px}.metric b{font-size:20px}.launcher .live{display:none!important}}
          .about-head{display:grid;gap:4px;margin-bottom:14px}.about-head strong{font-size:17px}.about-head #aboutVersion{font-size:24px;font-weight:700;color:var(--accent)}.about-head small{color:var(--muted);font-size:11px}.about-links a{color:var(--fg);text-decoration:none;font-size:13px}.about-links a:hover{background:var(--surface);color:var(--accent)}.about-links .setting{border-top:1px solid var(--line)}.about-links .setting:first-child{border-top:0}.update-result{padding:0 13px 11px;color:var(--muted);font-size:12px;overflow-wrap:anywhere}.update-result p{margin:0 0 4px}.update-result a{color:var(--accent);font-size:12px}.update-result a[hidden]{display:none!important}#releaseHistory details+details{border-top:1px solid var(--line)}#releaseHistory summary{padding:12px 13px;cursor:pointer;font-size:13px;font-weight:600}#releaseHistory details[open] summary{background:var(--surface)}#releaseHistory ul{margin:9px 14px 13px 30px;padding:0;color:var(--muted);font-size:12px;line-height:1.7}#releaseHistory li+li{margin-top:4px}.foot .save[hidden]{display:none!important}
          :host([data-mobile]){right:max(12px,env(safe-area-inset-right));bottom:calc(12px + env(safe-area-inset-bottom,0px));max-width:calc(100vw - 24px)}
          :host([data-mobile]) .launcher{min-height:44px;padding:10px 15px;touch-action:manipulation}
          :host([data-mobile]) .toast{max-width:min(350px,calc(100vw - 24px))}
          :host([data-mobile]) dialog{position:fixed;inset:auto 0 0 0;margin:0;width:100%;max-width:100%;max-height:calc(100vh - 16px);max-height:calc(100dvh - 16px);border-radius:22px 22px 0 0;border-bottom:0;overscroll-behavior:contain}
          :host([data-mobile]) .head{padding:18px 16px 12px}:host([data-mobile]) .tabs{margin:12px 14px 0}:host([data-mobile]) .body{padding:16px 14px}
          :host([data-mobile]) .foot{padding:12px 14px calc(12px + env(safe-area-inset-bottom,0px))}:host([data-mobile]) .close,:host([data-mobile]) .tab,:host([data-mobile]) .save,:host([data-mobile]) .secondary{min-height:44px}
          :host([data-mobile]) .setting{min-height:60px;padding:10px 12px}:host([data-mobile]) .setting strong{font-size:14px}:host([data-mobile]) .setting small{font-size:12px}
          :host([data-mobile]) textarea,:host([data-mobile]) select{font-size:16px}:host([data-mobile]) textarea{min-height:150px}
          :host([data-mobile]) .switch{width:42px;height:26px}:host([data-mobile]) .switch::before{width:20px;height:20px}:host([data-mobile]) .switch:checked::before{transform:translateX(16px)}
          :host([data-mobile]) .switch:disabled{opacity:.45}:host([data-mobile]) .action,:host([data-mobile]) .dismiss{min-height:44px}
        </style>
        <div class="toast" hidden><span class="message" role="status" aria-live="polite"></span><button class="action" type="button" hidden></button><button class="dismiss" type="button" aria-label="关闭提示">×</button></div>
        <button class="launcher" type="button" aria-label="搜索净化设置" aria-haspopup="dialog"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16M7 12h10M10 18h4"/><circle cx="8" cy="6" r="2" fill="var(--bg)"/><circle cx="15" cy="12" r="2" fill="var(--bg)"/></svg>搜索净化<span class="live" aria-hidden="true"></span></button>
        <dialog aria-labelledby="ac-modern-title">
          <div class="head"><div><div class="eyebrow">AC SEARCH / MODERN</div><h2 id="ac-modern-title">搜索净化</h2><div class="sub" id="engine"></div></div><button type="button" class="close" aria-label="关闭">×</button></div>
          <nav class="tabs" aria-label="设置分类"><button class="tab" type="button" data-tab="overview" aria-pressed="true">概览</button><button class="tab" type="button" data-tab="looks" aria-pressed="false">外观</button><button class="tab" type="button" data-tab="filter" aria-pressed="false">净化</button><button class="tab" type="button" data-tab="domains" aria-pressed="false">规则</button><button class="tab" type="button" data-tab="about" aria-pressed="false">关于</button></nav>
          <div class="body">
            <section class="pane" data-pane="overview"><p class="status-label">当前页面 · 已识别结果</p><div class="summary"><div class="metric"><b id="visible">0</b><span>未屏蔽</span></div><div class="metric"><b id="blocked">0</b><span>已屏蔽</span></div><div class="metric"><b id="totalRules">0</b><span>已保存规则</span></div></div><p id="mobileStatus" class="status-label" hidden></p><p class="intro">悬停搜索结果即可屏蔽网站；屏蔽后可从提示中撤销，或在规则页长期管理。</p><div class="quick"><button type="button" class="shortcut" data-go="looks"><span><strong>个性化外观</strong><small id="layoutSummary">调整结果布局与视觉样式</small></span><i>›</i></button><button type="button" class="shortcut" data-go="filter"><span><strong>净化功能</strong><small id="filterSummary">管理广告过滤、链接直达等</small></span><i>›</i></button><button type="button" class="shortcut" data-go="domains"><span><strong>管理屏蔽规则</strong><small>添加、移除或复制域名规则</small></span><i>›</i></button></div><button type="button" class="shortcut" data-go="about" style="width:100%;margin-top:8px"><span><strong>关于与更新日志</strong><small>查看当前版本、历史记录及检查更新</small></span><i>›</i></button><p class="note">统计仅包含本页已识别结果，不含已移除的广告，也不是累计历史。设置变更需保存并刷新。</p></section>
            <section class="pane" data-pane="looks" hidden><h3 class="status-label">外观设置 · 布局按站点保存</h3><div class="group" id="appearance"><label class="setting"><span><strong>结果布局</strong><small>单列居中：结果对齐屏幕中心，宽度自适应</small></span><select id="layout"><option value="0">原生布局</option><option value="1">单列靠左</option><option value="2">单列居中（推荐）</option><option value="3">双列居中</option><option value="4">三列居中</option><option value="5">四列居中</option></select></label></div></section>
            <section class="pane" data-pane="filter" hidden><h3 class="status-label">净化功能 · 全局设置</h3><div class="group" id="features"></div></section>
            <section class="pane" data-pane="domains" hidden><div class="rulehead"><h3 class="status-label">屏蔽规则 · 全局共享</h3><span class="count" id="count"></span></div><textarea id="rules" aria-label="屏蔽域名，每行一条" spellcheck="false" placeholder="example.com\n*.example.net"></textarea><p class="hint">每行一条；域名匹配自身与子域名，支持 * 通配符，保留已有正则规则。删除对应行并保存即可解除屏蔽。</p><div class="rule-actions"><button class="secondary" id="copyRules" type="button">复制规则</button></div></section>
            <section class="pane" data-pane="about" hidden>
              <div class="about-head"><strong>搜索净化 · Search Clean</strong><span id="aboutVersion"></span><small>原作者 AC · 维护者 LuQiRay（陆柒） · GPL-3.0-only</small></div>
              <div class="group about-links">
                <div class="setting"><span><strong>手动检查更新</strong><small>仅点击时连接 GitHub，不自动安装</small></span><button class="secondary" id="checkRelease" type="button">检查更新</button></div>
                <div class="update-result"><p id="releaseStatus" role="status" aria-live="polite">尚未检查更新</p><a id="releaseInstall" hidden href="https://raw.githubusercontent.com/LuQiRay/UserScripts/main/AC-Search-Modern.user.js" target="_blank" rel="noopener noreferrer">打开新版安装地址 ↗</a></div>
                <a class="setting" href="https://github.com/LuQiRay/UserScripts" target="_blank" rel="noopener noreferrer">GitHub 项目主页 <span>↗</span></a>
                <a class="setting" href="https://github.com/LuQiRay/UserScripts/releases" target="_blank" rel="noopener noreferrer">发行版本 Releases <span>↗</span></a>
                <a class="setting" href="https://github.com/LuQiRay/UserScripts/blob/main/CHANGELOG.md" target="_blank" rel="noopener noreferrer">在线更新日志 <span>↗</span></a>
                <a class="setting" href="https://github.com/LuQiRay/UserScripts/issues" target="_blank" rel="noopener noreferrer">问题反馈 <span>↗</span></a>
                <a class="setting" href="https://github.com/LuQiRay/UserScripts/blob/main/LICENSE" target="_blank" rel="noopener noreferrer">开源许可证 <span>↗</span></a>
              </div>
              <h3 class="status-label" style="margin-top:18px">历史更新日志 · 本地内置</h3><div id="releaseHistory" class="group"></div>
              <p class="note">改版版本记录（非 AC 原版版本号）。不自动显示更新提示；更新由脚本管理器或用户确认。</p>
            </section>
          </div>
          <div class="foot"><p class="error" role="alert"></p><div class="links"><a href="https://github.com/LuQiRay/UserScripts" target="_blank" rel="noopener noreferrer">项目主页 ↗</a><a id="advanced" target="_blank" rel="noopener noreferrer">原版高级设置 ↗</a></div><button class="save" type="button">保存并刷新</button></div>
        </dialog>`;
      const $ = selector => shadow.querySelector(selector);
      const dialog = $('dialog');
      const switches = [
        ['appearance', 'modernStyleEnable', '极简卡片', '轻边框、圆角与留白'],
        ['appearance', 'searchSwitcherEnable', '搜索引擎快捷栏', '左侧悬浮切换，手机端折叠显示'],
        ['appearance', 'isDarkModeEnable', '暗色模式', '使用原脚本暗色样式'],
        ['appearance', 'isFaviconEnable', '网站图标', '补充缺失图标（通过第三方图标服务）'],
        ['appearance', 'isCounterEnable', '结果编号', '显示搜索结果序号'],
        ['appearance', 'isRightDisplayEnable', '右侧信息栏', '居中时仅在有足够空间的宽屏显示'],
        ['features', 'isAdsEnable', '广告过滤', '移除已识别的搜索广告及百度移动端 App 推广'],
        ...(CONST.options.siteName === 'baidu' ? [['features','baiduHideBaijiahao','屏蔽百家号','隐藏来源或链接属于百家号的搜索结果，不影响普通网页结果']] : []),
        ...(!acMobile && CONST.options.siteName === 'baidu' ? [['features','desktopBaiduHideFeed','百度桌面深度净化','隐藏首页常用及热搜、结果右栏、推广及独立相关搜索；优先于右侧信息栏设置']] : []),
        ...(acMobile && CONST.options.siteName === 'baidu' ? [['features','mobileBaiduHideAI','隐藏百度 AI 摘要','可选，不属于广告过滤'],['features','mobileBaiduHideRecommendations','隐藏搜索推荐','隐藏首页信息流及顶部推广、大家还在搜及内嵌推荐'],['features','mobileBaiduHideMedia','隐藏视频与笔记推荐','隐藏独立视频、笔记及百科视频轮播，保留词条正文']] : []),
        ['features', 'isRedirectEnable', '链接直达', '尽量还原目标网址'],
        ['features', 'isBlockEnable', '域名拦截', '使用下方的屏蔽规则'],
        ['features', 'isBlockBtnDisplay', '结果屏蔽按钮', '触屏直接显示；桌面悬停或聚焦时显示'],
        ['features', 'isBlockResultDisplay', '彻底隐藏已屏蔽结果', '关闭后可点击折叠条临时查看'],
        ['features', 'isAutopage', '自动翻页', '滚动到底部时尝试加载下一页']
      ];
      for (const [group, key, title, detail] of switches) {
        const row = document.createElement('label'); row.className = 'setting';
        const text = document.createElement('span');
        const strong = document.createElement('strong'); strong.textContent = title;
        const small = document.createElement('small'); small.textContent = detail;
        text.append(strong, small);
        const input = document.createElement('input'); input.type = 'checkbox'; input.className = 'switch'; input.id = key;
        row.append(text, input); $('#' + group).append(row);
      }
      const engine = CONST.options.siteName;
      if (acMobile) $('.intro').textContent='点击结果下方的屏蔽按钮即可屏蔽网站；屏蔽后可撤销，或在规则页管理。';
      const names = { baidu:'百度', google:'Google', bing:'Bing', duck:'DuckDuckGo', brave:'Brave', yahoo:'Yahoo', haosou:'360 搜索', baidu_xueshu:'百度学术', google_scholar:'Google 学术' };
      const siteKey = engine === 'google_scholar' ? 'google' : engine === 'baidu_xueshu' ? 'baidu' : engine;
      $('#engine').textContent = (names[engine] || engine) + ' · V' + AC_VERSION + ' · LuQi UserScripts' + (acMobile && acMobileEngines.includes(engine) ? ' · 移动端' : '');
      $('#aboutVersion').textContent='V'+AC_VERSION;
      for(const [version,title,items] of AC_RELEASES){
        const detail=document.createElement('details');detail.open=version===AC_VERSION;
        const summary=document.createElement('summary');summary.textContent='V'+version+' — '+title;
        const list=document.createElement('ul');for(const item of items){const li=document.createElement('li');li.textContent=item;list.append(li);}
        detail.append(summary,list);$('#releaseHistory').append(detail);
      }
      $('#checkRelease').addEventListener('click',async()=>{
        const button=$('#checkRelease'), status=$('#releaseStatus'), install=$('#releaseInstall');
        if(button.disabled)return;button.disabled=true;install.hidden=true;status.textContent='正在检查 GitHub main 分支…';
        try{
          const remote=await acCheckRelease(), cmp=acCompareVersions(remote,AC_VERSION);
          status.textContent=cmp>0?'发现新版 V'+remote+'，当前 V'+AC_VERSION+'。请通过脚本管理器确认更新。':cmp===0?'当前已是最新版本 V'+AC_VERSION+'。':'本地 V'+AC_VERSION+' 高于 GitHub main 的 V'+remote+'，无需降级。';
          install.hidden=cmp<=0;
        }catch(e){status.textContent='检查失败：GitHub 不可达或版本格式异常。可稍后重试，或打开项目主页查看。';}
        finally{button.disabled=false;}
      });
      $('#advanced').href = CONST.openSeetingsUrl || 'https://ac-baidu.tujidu.com/pages/custom/#' + engine;
      function countRules() { $('#count').textContent = $('#rules').value.split(/\r?\n/).filter(x => x.trim()).length + ' 条'; }
      let toastTimer, toastAction;
      const toast = $('.toast');
      const hideToast = () => { clearTimeout(toastTimer); toast.hidden = true; toastAction = null; };
      this.modernNotify = (message, actionText, action, duration = 8000) => {
        clearTimeout(toastTimer); $('.message').textContent = message;
        $('.action').hidden = !action; $('.action').textContent = actionText || '';
        $('.action').disabled = false; toastAction = action || null; toast.hidden = false;
        if (duration) toastTimer = setTimeout(hideToast, duration);
      };
      $('.dismiss').addEventListener('click', hideToast);
      $('.action').addEventListener('click', async () => {
        const action = toastAction; if (!action) return;
        clearTimeout(toastTimer); $('.action').disabled = true;
        try { await action(); } catch(e) { this.modernNotify('操作失败，请重试。'); }
      });
      function tab(name) {
        shadow.querySelectorAll('[data-tab]').forEach(x=>x.setAttribute('aria-pressed', String(x.dataset.tab===name)));
        shadow.querySelectorAll('[data-pane]').forEach(x=>x.hidden=x.dataset.pane!==name);
        $('.save').hidden=name==='about';
      }
      shadow.querySelectorAll('[data-tab]').forEach(x=>x.addEventListener('click',()=>tab(x.dataset.tab)));
      shadow.querySelectorAll('[data-go]').forEach(x=>x.addEventListener('click',()=>tab(x.dataset.go)));
      let welcomeChecked = false;
      const maybeWelcome = total => {
        if (welcomeChecked || !total) return;
        welcomeChecked = true;
        Promise.resolve(acStorage.getValue('ACModernWelcomeSeen',false)).then(async seen=>{
          if(seen) return;
          await acStorage.setValue('ACModernWelcomeSeen',true);
          if(!dialog.open && toast.hidden) this.modernNotify('搜索净化已启用。点击这里调整外观与过滤规则。','打开设置',show,12000);
        }).catch(()=>{});
      };
      this.modernStats = (total, blocked) => {
        maybeWelcome(total);
        const values = {visible:total-blocked, blocked, totalRules:CONST.blockRuleList.length};
        for(const [key,value] of Object.entries(values)) if($('#'+key).textContent!==String(value)) $('#'+key).textContent=String(value);
        const live = blocked ? '已屏蔽 '+blocked : '';
        if($('.live').textContent!==live) $('.live').textContent=live;
      };
      function updateSummary(){
        $('#layoutSummary').textContent=$('#layout').selectedOptions[0]?.textContent || '当前布局';
        const active=['isAdsEnable','isRedirectEnable','isBlockEnable','isAutopage'].filter(k=>$('#'+k).checked && !$('#'+k).disabled).length;
        $('#filterSummary').textContent=active+' / '+(acMobile && acMobileEngines.includes(engine) && !['baidu','google','bing'].includes(engine) ? 3 : 4)+' 项核心净化功能已开启';
      }
      function show() {
        if (dialog.open) return;
        hideToast(); tab('overview');
        for (const [, key] of switches) $('#' + key).checked = !!CONST.curConfig[key];
        $('#layout').value = CONST.curConfig.adsStyleEnable ? String(CONST.curConfig.adsStyleMode || '0') : '0';
        $('#layout').disabled = ['haosou','baidu_xueshu','google_scholar'].includes(engine) || (acMobile && acMobileEngines.includes(engine));
        if (acMobile && acMobileEngines.includes(engine)) {
          $('#layout').value = '2';
          $('#layout').closest('.setting').querySelector('small').textContent='移动端自适应单列，不改变桌面布局';
          if(['baidu','google','bing'].includes(engine)){
            $('#isAutopage').disabled=false;
            $('#isAutopage').closest('.setting').querySelector('small').textContent='下滑接近页尾，连续追加下一页搜索结果';
          }else{
            $('#isAutopage').disabled = true; $('#isAutopage').checked = false;
            $('#isAutopage').closest('.setting').querySelector('small').textContent='移动端使用搜索引擎原生翻页';
          }
          $('#isRightDisplayEnable').disabled = true; $('#isRightDisplayEnable').checked = false;
          $('#isRightDisplayEnable').closest('.setting').querySelector('small').textContent='移动端保留原生信息区域';
          $('#isDarkModeEnable').closest('.setting').querySelector('small').textContent='移动端启用轻量卡片暗色样式';
        }
        if (!acMobile && engine === 'baidu') {
          $('#isRightDisplayEnable').closest('.setting').querySelector('small').textContent='关闭百度桌面深度净化后，可恢复右侧信息栏；宽屏居中时显示';
        }
        $('#rules').value = CONST.blockRuleList.join('\n'); countRules();
        $('.error').textContent = ''; updateSummary(); if (typeof dialog.showModal === 'function') dialog.showModal(); else dialog.setAttribute('open','');
      }
      $('.launcher').addEventListener('click', show);
      $('.close').addEventListener('click', () => typeof dialog.close === 'function' ? dialog.close() : dialog.removeAttribute('open'));
      dialog.addEventListener('click', e => { if (e.target === dialog) { const r = dialog.getBoundingClientRect(); if(e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) { if (typeof dialog.close === 'function') dialog.close(); else dialog.removeAttribute('open'); } } });
      $('#rules').addEventListener('input', countRules);
      shadow.addEventListener('change',updateSummary);
      $('#copyRules').addEventListener('click', async () => {
        const btn=$('#copyRules');
        try { await navigator.clipboard.writeText($('#rules').value); btn.textContent='已复制'; }
        catch { tab('domains'); $('#rules').focus(); $('#rules').select(); btn.textContent=acMobile?'请长按选中文字复制':'请按 Ctrl+C 复制'; }
        setTimeout(()=>btn.textContent='复制规则',2000);
      });
      $('.save').addEventListener('click', async () => {
        $('.save').disabled = true; $('.error').textContent = '';
        try {
          const config = JSON.parse(await acStorage.getValue('ACConfig', '{}')) || {};
          config.common = { ...CONST.ACConfig.common, ...config.common };
          config[siteKey] = { ...CONST.ACConfig[siteKey], ...config[siteKey] };
          for (const [, key] of switches) if (!$('#' + key).disabled) config.common[key] = $('#' + key).checked;
          if (!$('#layout').disabled) {
            config[siteKey].adsStyleMode = $('#layout').value;
            config[siteKey].adsStyleEnable = $('#layout').value !== '0';
          }
          const rules = [...new Set($('#rules').value.split(/\r?\n/).map(x=>x.trim()).filter(Boolean))];
          await acStorage.setValue('ACBlockRules', JSON.stringify(rules));
          await acStorage.setValue('ACConfig', JSON.stringify(config));
          await acStorage.setValue('SyncConfig', JSON.stringify({refreshUrl:true, stamp:Date.now()}));
          location.reload();
        } catch(e) { $('.error').textContent = '保存失败：' + (e?.message || e); $('.save').disabled = false; }
      });
      if (CONST.curConfig.isDarkModeEnable) host.setAttribute('data-dark','');
      document.body.append(host);
      // Browser menu opens the same panel, including its current values.
      host.addEventListener('ac-open', show);
      if (open) show();

    }

    RedirectHandle() {
      // 处理主重定向
      if (CONST.options.useItem.SiteTypeID < 0) return;
      if (CONST.curConfig.isRedirectEnable) {

        if (CONST.options.useItem.Stype_Normal) { // 如果定义了，那么就去处理重定向
          resetURLNormal();
        }
        if (CONST.options.useItem.SiteTypeID === CONST.options.google.SiteTypeID) removeOnMouseDownFunc(); // 移除onMouseDown事件，谷歌去重定向
        if (location.host.includes('m.baidu.com')) removeMobileBaiduDirectLink(); // 处理百度手机版本的重定向地址
        remove_xueshuBaidu(); // 百度学术重定向问题
        MyApi.safeRemoveAd(".res_top_banner"); // 移除百度可能显示的劫持
      }

      function removeMobileBaiduDirectLink() {
        let nodes = document.querySelectorAll("#page #page-bd #results .result:not([ac_redirectStatus])");
        for (let i = 0; i < nodes.length; i++) {
          let curNode = nodes[i];
          MyApi.safeFunc(function () {
            let curData = JSON.parse(curNode.dataset.log.replace(/'/gm, "\""));
            let trueLink = curData.mu;
            curNode.querySelector("article").setAttribute("rl-link-href", trueLink);
            curNode.querySelectorAll("a").forEach(function (per) {
              per.setAttribute("href", trueLink);
            });
          });
          curNode.setAttribute("ac_redirectStatus", "1");
        }
      }

      function removeOnMouseDownFunc() {
        MyApi.safeFunc(() => {
          let resultNodes = document.querySelectorAll(".g .rc a, #rs, #rso .g a");
          for (let i = 0; i < resultNodes.length; i++) {
            let one = resultNodes[i];
            if (one.getAttribute("onmousedown") !== "") one.setAttribute("onmousedown", "");
            if (one.getAttribute("target") !== "_blank") one.setAttribute("target", "_blank");
            if (one.getAttribute("data-jsarwt") !== "0") one.setAttribute("data-jsarwt", "0");
          }
        })
      }

      function remove_xueshuBaidu() {
        if (CONST.options.useItem.SiteTypeID === CONST.options.baidu_xueshu.SiteTypeID) {
          let xnodes = document.querySelectorAll("a[href*='sc_vurl=http']");
          for (let j = 0; j < xnodes.length; j++) {
            let xurl = MyApi.getUrlAttribute(xnodes[j].href, "sc_vurl", true);
            xnodes[j].href = xurl;
          }
        }
      }

      function DealRedirect(request, curNodeHref, respText, RegText, hrefType) {
        if (respText === null || typeof (respText) === "undefined") return;
        let resultResponseUrl = "";
        if (RegText != null) {
          resultResponseUrl = MyApi.Reg_Get(respText, RegText);
        } else {
          resultResponseUrl = respText;
        }
        if (resultResponseUrl !== null && resultResponseUrl !== "" && !resultResponseUrl.includes("www.baidu.com/link")) {
          try {
            const parsed = new URL(resultResponseUrl);
            if (!/^https?:$/.test(parsed.protocol)) return;
            let host = parsed.hostname;

            document.querySelectorAll("a[href]").forEach(per => {
              if (per.href !== curNodeHref) return;
              let changeNode = per;

              changeNode.setAttribute("ac_redirectStatus", "2");
              changeNode.href = resultResponseUrl;
              // changeNode.setAttribute("data-orihref", changeNode.href);
              if (changeNode.hasAttribute("meta")) {
                changeNode.setAttribute("meta", host);
                changeNode.dataset.host = host;
              }

              if (hrefType === null || hrefType === undefined || hrefType === "title") {
                if (changeNode.text && changeNode.text.length < 10 && !changeNode.text.includes(host)
                  // 不能是redirect url 不能是h2\h3下直属链接
                  && !changeNode.parentElement.tagName.toLowerCase().includes("h")) {
                  changeNode.insertAdjacentHTML("beforeEnd", "&nbsp;-&nbsp;" + host);
                }
              }
            })
            request && request.abort();
          } catch (e) {
          }
        }
      }

      function resetURLNormal() {
        const mainList = document.querySelectorAll(CONST.options.useItem.MainType)

        // 注意有重复的地址，尽量对重复地址进行去重
        var hasDealHrefSet = new Set();
        for (let i = 0; i < mainList.length; i++) {
          // 此方法是异步，故在结束的时候使用i会出问题-严重!
          // 采用闭包的方法来进行数据的传递
          const curNode = mainList[i];

          if (curNode !== null && curNode.getAttribute("ac_redirectStatus") === null) {
            curNode.setAttribute("ac_redirectStatus", "0");

            const linkNode = curNode.querySelector(CONST.options.useItem.Stype_Normal);
            if (linkNode === null) {
              continue
            }

            // 跳过特殊链接的处理
            if (linkNode.href && (linkNode.href.startsWith('javascript') || linkNode.href.startsWith('#'))) {
              continue
            }

            let linkHref = linkNode.href;
            let len1 = hasDealHrefSet.size;
            hasDealHrefSet.add(linkHref);
            let len2 = hasDealHrefSet.size;
            if (len1 === len2) continue; // 说明数据已经处理过，存在相同的记录
            // 处理Bing重定向
            const handleBingRedirect = () => {
              if (linkHref.search("bing.com/(ck|a|aclick)") > 0) {
                const urlObj = new URL(linkHref);
                const uParam = urlObj.searchParams.get('u');
                if (uParam) {
                  // 去掉前缀a1，并解码Base64
                  const base64Str = uParam.substring(2).replace(/-/g, '+').replace(/_/g, '/');
                  const trueUrl = atob(base64Str);
                  DealRedirect(null, linkHref, trueUrl);
                  return true;
                }
              }
            }
            const isLinkNeedDeal = () => {
              // 如果当前节点存在mu参数，或者link节点存在data-mdurl，那么就算直接成功，不用重新请求一遍了
              let trueLink = curNode.getAttribute('mu') || linkNode.getAttribute('data-mdurl')
              if (trueLink && !trueLink.includes('nourl')) {
                trueLink = getBaiduEncodingHandle(trueLink)
                DealRedirect(null, linkHref, trueLink);
                return true
              }
            }
            const getBaiduEncodingHandle = (linkUrl) => {
              let resLink = linkUrl
              if (CONST.options.useItem.SiteTypeID === CONST.options.baidu.SiteTypeID && linkUrl.includes('baidu.com')) {
                const [, first = ''] = /(ie=[^&]+)/.exec(location.search) || []
                resLink = linkUrl.replace(/(ie=[^&]+)/, first)
              }
              return resLink
            }
            // 如果不需要处理，那么跳过后续逻辑
            if (handleBingRedirect() || isLinkNeedDeal()) {
              continue
            }
            // 走接口重定向处理
            if (linkHref.includes("www.baidu.com/link") ||
              linkHref.includes("m.baidu.com/from") ||
              linkHref.includes("www.sogou.com/link") ||
              linkHref.includes("so.com/link") ||
              linkHref.search("bing.com/(ck|a|aclick)") > 0 ||
              linkHref.search("e.so.com/(search|eclk)") > 0
            ) {
              (async function (c_curnode, c_curhref) {
                let url = c_curhref.replace(/^http:/, "https:");
                if (CONST.options.useItem.SiteTypeID === CONST.options.baidu.SiteTypeID && !url.includes("eqid")) {
                  // 如果是百度，并且没有带有解析参数，那么手动带上
                  url = url + "&wd=&eqid=";
                }

                let gmRequestNode = acRequest({
                  url: url,
                  headers: { "Accept": "*/*", "Referer": c_curhref.replace(/^http:/, "https:") },
                  method: "GET",
                  timeout: 8000,
                  onload: function (response) { // MARK 有时候这个函数根本不进来 - 调试的问题 - timeout
                    if (response.responseText || response.responseHeaders) {
                      // 由于是特殊返回-并且好搜-搜狗-百度都是这个格式，故提出
                      DealRedirect(gmRequestNode, c_curhref, response.responseText, "URL='([^']+)'")
                      // 这个是在上面无法处理的情况下，备用的 tm-finalurldhdg  tm-finalurlmfdh

                      if (response.responseHeaders.includes("tm-finalurl")) {
                        let relURL = MyApi.Reg_Get(response.responseHeaders, "tm-finalurl\\w+: ([^\\s]+)");
                        if (relURL === null || relURL === "" || relURL.includes("www.baidu.com/search/error")) return;
                        DealRedirect(gmRequestNode, c_curhref, relURL);
                      }
                    }
                  }
                });
              })(curNode, linkHref); //传递旧的网址过去，读作c_curhref
            }
          }
        }
        if (hasDealHrefSet.size > 0 && mainList.length - hasDealHrefSet.size > 0) console.mylog("丢弃掉", mainList.length - hasDealHrefSet.size, "个重复链接");
      }
    }

    getTextHost(sbefore) {
      sbefore = (sbefore && sbefore.trim()).replace(/\s-\s\d{4}-\d{1,2}-\d{1,2}/, "") || "";
      let send;
      let result = sbefore.split('-');
      // --搜狗百度专用；如果第一个是中文的话，地址就是第二个
      if ((result.length > 1 && new RegExp("[\\u4E00-\\u9FFF]+", "g").test(sbefore)) && CONST.options.useItem.SiteTypeID === CONST.options.baidu.SiteTypeID) {
        sbefore = result[1];
      } else {
        result = sbefore.split('\n');
        if (result.length > 1 && CONST.options.useItem.SiteTypeID === CONST.options.google.SiteTypeID) {
          sbefore = result[1];
        }
      }
      // 此时sbefore几乎是等于网址了，但是有时候会有多的空格，多的内容，多的前缀http，多余的路径
      let res = new RegExp(/(https?:\/\/)?([^/\s]+)/i).exec(sbefore);
      send = (res && res[2].trim()) || "";
      // send = sbefore.replace(/(\/[^/]*|\s*)/, "").replace(/<[^>]*>/g, "").replace(/https?:\/\//g, "").replace(/<\/?strong>/g, "").replace(/<\/?b>/g, "").replace(/<?>?/g, "").replace(/( |\/).*/g, "").replace(/\.\..*/, "");
      if (send === "") return null;
      if (send.indexOf(".") < 0) return null;
      if (send.indexOf("↵") >= 0) return null;
      return send.trim();
    }

    getNodeHost(sitetpNode) {
      if (!sitetpNode) return {}
      if (CONST.options.useItem.SiteTypeID === CONST.options.baidu.SiteTypeID) {
        const href = sitetpNode.getAttribute("href");
        if (href != null && !href.includes("baidu.com/link")) {
          // 已经解析出来了
          return { curHost: this.getTextHost(href), curUrl: href };
        } else {
          const host = this.getTextHost(sitetpNode.innerText || sitetpNode.textContent)
          return { curHost: host, curUrl: host, isBaiduLink: true }; // 未被解密
        }
      } else if (sitetpNode instanceof HTMLAnchorElement) {
        return { curHost: sitetpNode.host, curUrl: sitetpNode.href };
      } else {
        const host = this.getTextHost(sitetpNode.innerText || sitetpNode.textContent)
        return { curHost: host, curUrl: host };
      }
    }

    addFavicon(citeList) {
      if (CONST.lock.isFaviconChecking) return;
      citeList = citeList.filter(node => node.isConnected && !node.hasAttribute('ac_faviconStatus'));
      if (!citeList.length) return;
      if (CONST.options.useItem.SiteTypeID !== null) {
        if (CONST.lock.isFaviconChecking) return;
        CONST.lock.isFaviconChecking = true;

        const batchSize = 10; // 每一帧处理的数量，避免长时间锁定主线程
        let currentIndex = 0;

        const processBatch = () => {
          const limit = Math.min(currentIndex + batchSize, citeList.length);
          for (; currentIndex < limit; currentIndex++) {
            try {
            if (null === citeList[currentIndex].getAttribute("ac_faviconStatus")) {
              let curNode = citeList[currentIndex];
              let targetNode = curNode;
              let { curHost, curUrl = '' } = this.getNodeHost(targetNode);
              if (!curHost) continue; // 跳过解不出来的地址

              let II = 0;
              for (; II <= 5; II++) {
                targetNode = targetNode?.parentElement;
                 if (!targetNode) break;
                if (targetNode != null && targetNode.querySelector(CONST.options.useItem.FaviconAddTo) != null) {
                  break;
                }
              }
              if (!targetNode || !targetNode.parentNode) continue;
               if (targetNode.parentNode.hasAttribute('tpl') && targetNode.parentNode.getAttribute('tpl').includes('stock')) {
                curNode.setAttribute("ac_faviconStatus", "-3");
                continue
              }
              //console.mylog(index+"."+faviconUrl+"--"+II);
              if (II <= 5) {
                // 先用父节点判断一下是否存在img
                let tmpHTML = targetNode.innerHTML;
                let pos = tmpHTML.indexOf("fav-url")
                  & tmpHTML.indexOf("wr_fav")
                  & tmpHTML.indexOf("favurl")
                  & tmpHTML.indexOf("tit-ico")
                  & tmpHTML.indexOf("img_fav rms_img")
                  & tmpHTML.indexOf("c-tool-")
                  & tmpHTML.indexOf("span class=\"c-icon c-icon-")
                  & tmpHTML.indexOf("img class=\"xA33Gc")
                  & tmpHTML.indexOf("img class=\"XNo5Ab\""); // 谷歌图标
                //他自己已经做了favicon了
                if (pos > -1) {
                  curNode.setAttribute("ac_faviconStatus", "-2");
                  continue;
                }
                targetNode = targetNode.querySelector(CONST.options.useItem.FaviconAddTo);
                let host = curHost;

                if (!targetNode.hasAttribute("data-favicon-t") && host.length >= 3) {
                  let faviconUrl = curHost.toLowerCase();
                   if (!/^[a-z0-9.-]+$/i.test(faviconUrl)) continue;
                  if (CONST.options.useItem.SiteTypeID === CONST.options.baidu.SiteTypeID && faviconUrl.includes("baidu.com/link")) {
                    faviconUrl = host
                  }

                  targetNode.setAttribute('data-favicon-t', faviconUrl)
                  CONST.cssFavionList.list.push({
                    tagName: targetNode.tagName.toLowerCase(),
                    url: faviconUrl
                  })
                }
              }
              citeList[currentIndex].setAttribute("ac_faviconStatus", "1");
            }
            } catch(e) { console.mylog(e); }
          }
          if (currentIndex < citeList.length) {
            requestAnimationFrame(processBatch);
          } else { CONST.lock.isFaviconChecking = false; }
        };
        requestAnimationFrame(processBatch);
      } else {
        CONST.lock.isFaviconChecking = false;
      }
    }

    addCounter(citeList) {
      if (!citeList.length) return;
      if (CONST.lock.isCounterChecking) return;
      CONST.lock.isCounterChecking = true;

      const cssText = "font-style:normal;position:relative;z-index:1;margin-right:4px;display:inline-block;color:white;font-family:'微软雅黑';font-size:16px;text-align:center;width:22px;line-height:22px;border-radius:50%;";
      const batchSize = 20;
      let currentIndex = 0;

      const processBatch = () => {
        const limit = Math.min(currentIndex + batchSize, citeList.length);
        for (; currentIndex < limit; currentIndex++) {
          let cur = citeList[currentIndex];
          const index = cur.getAttribute('SortIndex');
          if (index === null || typeof (index) === "undefined") {
            cur.setAttribute('SortIndex', CONST.sortIndex);
            let ele = document.createElement('em');
            ele.className = 'AC-CounterT';
            ele.style = cssText;
            ele.innerText = CONST.sortIndex;
            let child = cur.firstElementChild;
            if (child && child.nodeName === 'DIV') {
              let emNode = child.querySelector('em');
              if (emNode) emNode.parentNode.insertAdjacentElement('afterBegin', ele)
            } else {
              cur.insertAdjacentElement('afterBegin', ele);
            }
            CONST.sortIndex++;
          } else {
            const curCounter = cur.querySelector(".AC-CounterT")
            if (!curCounter) continue
            const oriIndex = curCounter.innerText
            const checkValue = (currentIndex + 1) % 100;
            // 数据值不同
            // 数据没有被翻译
            if (+index !== checkValue && !/^\d+$/.test(oriIndex)) { // 按需更新
              curCounter.innerText = checkValue;
              cur.setAttribute('SortIndex', checkValue);
            }
          }
        }
        if (currentIndex < citeList.length) {
          requestAnimationFrame(processBatch);
        } else {
          CONST.lock.isCounterChecking = false;
        }
      };
      requestAnimationFrame(processBatch);
    }

    acSetCookie(cname, cvalue, domain, exdays) {
      MyApi.safeFunc(() => {
        exdays = exdays || 30;
        let d = new Date();
        domain = (domain ? "domain=" + domain : "") + ";";
        d.setTime(d.getTime() + (exdays * 24 * 60 * 60 * 1000));
        let expires = "expires=" + d.toUTCString();
        document.cookie = cname + "=" + cvalue + "; " + domain + expires + ";path=/;SameSite=None;Secure";
      })
    }

    dataChangeFireCallback() {
      // 数据有变更，暂停自动注入，开启批量原子更新
      CONST.cssAutoInsert.pause()
      CONST.cssAutoInsert.clear()

      if (!CONST.curConfig.enableCSS) {
        CONST.cssAutoInsert.resume();
        return
      }

      console.mylog('即将插入CSS1')
      if (CONST.curConfig.adsStyleEnable && !(CONST.options.siteName === 'baidu' && +CONST.curConfig.adsStyleMode === 2)) {
        console.mylog('即将插入CSS2')

        if (+CONST.curConfig.adsStyleMode === 1) {
          console.mylog('靠左优化模式')
          CONST.cssAutoInsert.add("expandPageStyle", CONST.adsCSSList.expandPageStyle)
          CONST.cssAutoInsert.add("leftCommonStyle", CONST.adsCSSList.leftCommonStyle)
        } else if (+CONST.curConfig.adsStyleMode === 2) {
          console.mylog('单列居中')
          CONST.cssAutoInsert.add("expandPageStyle", CONST.adsCSSList.expandPageStyle)
          CONST.cssAutoInsert.add("leftCommonStyle", CONST.adsCSSList.leftCommonStyle)
          CONST.cssAutoInsert.add("onePageStyle", CONST.adsCSSList.onePageStyle)
        } else if (+CONST.curConfig.adsStyleMode === 3) {
          console.mylog('双列居中')
          CONST.cssAutoInsert.add("leftCommonStyle", CONST.adsCSSList.leftCommonStyle)
          CONST.cssAutoInsert.add("twoPageStyle", CONST.adsCSSList.twoPageStyle)
        } else if (+CONST.curConfig.adsStyleMode === 4 || +CONST.curConfig.adsStyleMode === 5) {
          console.mylog('N列居中')
          CONST.cssAutoInsert.add("leftCommonStyle", CONST.adsCSSList.leftCommonStyle)
          CONST.cssAutoInsert.add("twoPageStyle", CONST.adsCSSList.twoPageStyle)
          CONST.cssAutoInsert.add("multiPageStyle", CONST.adsCSSList.multiPageStyle)
        }
      }

      CONST.cssAutoInsert.add("styleLogo", ".minidiv #logo img{width: 100px;height: unset;margin-top: 0.3rem;} body.purecss-mode:before{display: none;}")
      if (CONST.options.siteName === "baidu" && +CONST.curConfig.adsStyleMode === 2) {
        if (CONST.curConfig.isAdsEnable) CONST.cssAutoInsert.add("specialBAIDU", ".res_top_banner{display:none!important;}");
      } else CONST.cssAutoInsert.add("specialBAIDU", ".opr-recommends-merge-imgtext{display:none!important;}.res_top_banner{display:none!important;}.headBlock, body>div.result-op{display:none;}")
      CONST.cssAutoInsert.add("animationStyle", `
        @keyframes ani_leftToright {
          0% { opacity: 0; }
          100% { opacity: 1; }
        }
        @keyframes ac-bar-fast {
          0%, 100% { transform: scaleY(0.4); opacity: 0.5; }
          50% { transform: scaleY(1.4); opacity: 1; }
        }
        .ac-loading-spinner {
          position: fixed;
          top: 220px; /* 避开搜索栏，对齐结果区上方 */
          left: 0;
          right: 0;
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 100000;
          pointer-events: none;
        }
        .ac-loading-spinner div {
          width: 4px;
          height: 30px;
          background-color: #4e6ef2;
          border-radius: 2px;
          animation: ac-bar-fast 0.3s ease-in-out infinite;
        }
        .ac-loading-spinner div:nth-child(2) { animation-delay: 0.05s; }
        .ac-loading-spinner div:nth-child(3) { animation-delay: 0.1s; }
        .ac-loading-spinner div:nth-child(4) { animation-delay: 0.15s; }
        .ac-loading-spinner div:nth-child(5) { animation-delay: 0.20s; }
        /* 兜底隐藏（页面整体就绪） */
        .ac-ready .ac-loading-spinner { opacity: 0; transition: opacity 0.3s; pointer-events: none; }
        .ac-entry-ani {
          animation: ani_topTobuttom 0.4s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        #ac-pager-loader {
          position: fixed;
          bottom: 20px;
          left: 50%;
          transform: translateX(-50%);
          padding: 8px 16px;
          background: rgba(0, 0, 0, 0.7);
          color: white;
          border-radius: 20px;
          font-size: 12px;
          backdrop-filter: blur(5px);
          z-index: 99999;
          transition: opacity 0.3s;
          pointer-events: none;
        }
      `)
      CONST.cssAutoInsert.add("menuBtn", ".achide{display:none;} .newFuncHighLight{color:red;font-weight: 100;background-color: yellow;font-weight: 600;}#sp-ac-container label{display:inline;}#u{width:319px}#u #myuser{display:inline-block;margin: 13px -10px 0 24px;}.site-wrapper #myuser,.sogou-set-box #myuser,#gbw #myuser{margin-right:15px;} #gb #myuser{margin-top:7px;} #myuser,#myuser .myuserconfig{padding:0;margin:0}#myuser{display:inline-block;}#myuser .myuserconfig{display:inline-block;line-height:1.5;background:#4e6ef2;color:#fff;font-weight:700;text-align:center;padding:6px;border:2px solid #E5E5E5;}#myuser .myuserconfig{box-shadow:0 0 10px 3px rgba(0,0,0,.1);border-radius: 6px}#myuser .myuserconfig:hover{background:#4662d9 !important;color:#fff;cursor:pointer;border:2px solid #73A6F8;} body[haosou] #myuser{margin-top:-10px}")

      if (CONST.curConfig.baiduLiteEnable) {
        CONST.cssAutoInsert.add("baiduLiteStyle", CONST.adsCSSList.baiduLiteStyle)
      }

      if (CONST.curConfig.HuYanMode) {
        CONST.cssAutoInsert.add("huYanStyle", CONST.adsCSSList.huyanStyle)
      }
      if (CONST.curConfig.adsStyleEnable && CONST.curConfig.isAdsEnable && !(CONST.options.siteName === "baidu" && +CONST.curConfig.adsStyleMode === 2)) {
        CONST.cssAutoInsert.add("adsBlockStyle", "#bottomads{display:none;} #content_left>div:not([id])>div[cmatchid], #content_left>div[id*='300']:not([class*='result']),#content_right td>div:not([id]),#content_right>br{position:absolute;top:-6666px;}")
      }
      if (CONST.curConfig.BgEnable) {
        const imageUrl = CONST.curConfig.BgUseUrl
        if (imageUrl) {
          const bgCSS = `body:before{pointer-events: none;position: fixed;width: 100%;height: 100%;top: 0;left: 0;content: '';background-image: url('${imageUrl}');background-size: 100% auto;opacity: 0.6;}`
          CONST.cssAutoInsert.add("backGroundImage", bgCSS)
        }
        if (CONST.curConfig.BgFit) {
          CONST.cssAutoInsert.add("bgFitStyle", CONST.adsCSSList.bgAutoFitStyle)
        }
      }
      if (CONST.curConfig.isDarkModeEnable) {
        CONST.cssAutoInsert.add("darkModeStyle", CONST.adsCSSList.darkModeStyle)
      }
      if (CONST.curConfig.isAutopage) {
        const sepImgs = {
          top: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAAWCAYAAADEtGw7AAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAWtJREFUeNrclE0rRGEUx8c1GUpRJIVIZGdhZCVr38GGhaI0ZXwCkliglChZEcvJxhdgYWOjLEUpm/EyiLzze+o8dTzdO3PljoVTv7rPc8/5d+6555xYrEhWop6boda5+6l9wjWcWpF+WIbqCJJ9hFRcDr3QAIkIhKugz5PDfkSixkphz5aiAnqgE8rgWRxGoSOPyBkswQuUwyscw4HrmFCZL8Kt/JAg7mEFPEmo4FdPwk0BUcsdzIap0TQ8qMAPuICcEjLnd+VjSjcfJNgIc/DkZGSymYGsnK9EZMrxe4MFaNGiZjC2fT5zQ3p7QDK1dR2GSljziclAvRUe8nHYVA4jjvC43NfAuk/smB2QNqcsWxKcLbAKTFnS0hWD6n27Fd6FLqiDI5iQmQ9jpiVT0sNJ6aYd7dAE3QHBbinSAX5JWWaxuLo8F35jh/bBK9Y+/r/Cl6pLcnna8NvuDGMnslpbZRpXZYT/3r4EGACZL3ZL2afNFAAAAABJRU5ErkJggg==",
          bottom: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAAWCAYAAADEtGw7AAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAXFJREFUeNrM1c8rBGEcx/FdtCEkLqYtpdwkKSUHUhxwITdK+Z3yM2cOLnJ39Cc44SgHScmJwlFxsIdlCScO6/2t76Onp52dXTtbnno1M8+Pz84+zzMzkcg/KA3oRTzM0A4cI4VTdIUVPIM3pPGO5aABJTkGx1BqjYmFFZxW7nnBwXmXogWX6bEGc2jEIU7+kNWDUSSwZyqndSvJ3N1g2Bm0oLtB2j+w7rQP4MpqXzRT0YRaPW/BthMedYLs60HsoE2vq9BsPwAJa8XFLUa0fUrvROo/saT1Q9adGimdlt8yj6TT6Q6d2vaida9YRbtP6EqmBZC5fHA6X+AAz1bwEc6cfk9+oaZM4NoZJL70+J2hTaZtNpet041zK8yP/Mgl+rOF1emr0UM1xnAfEPyISd0Jno6vtx+QuM6PZ22lpO7dbEV2Siv6rPeIjNs1HdYC7ixfG+YBqdTVDqPIv6iIWvO7iXGUFxAqi72PraJ9IH8EGACQcYjYRd5GHwAAAABJRU5ErkJggg==",
          pre: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAAWCAYAAADEtGw7AAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAASlJREFUeNpiYBjOoBiIrwJxFRAzUsvQViD+CMT/gfgTEPdRy9BPUENh+AsQ91JiaAuSS9HxZ3INb8Hi0v+UurwF6qL/ROBvQNxDrKFfkTT+A+JnQPwBKfJA/L9Ian7ic7kMEHcC8Q80F3UAcRsQv4by30INaUJT9weaWhSQDRUB4uVYvLkYiAWAOBopvEFBlArEPEA8G4ue9UAsATM4EYuCJUgKMtAMLoSKCwPxXCx6c1igClTQgmUZVPNrHMEGy3mgYCkCYiYgTkCSV4UZvA2IjYBYDIgvQbPvOyJTECid5wHxbyA2BuL3QLwRWYEsEJvg0IweFEU41IEMlgcxWJAEH0MxJeAsjMFEq6Jw+Br8BimVfMCTDEkG7EBcA8T3oWUJx4DVYwABBgCannnSzbgwIQAAAABJRU5ErkJggg==",
          next: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAAWCAYAAADEtGw7AAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAT1JREFUeNrc1b1KA0EYheEl/iARFFEkKl6D0UK8CrEVrCwEexFCtBIlRWIjsfEiLL0FKzs7QUWxM2piFMUkvhPOwLAs2TGuCn7wkNll5jC7+w0Jgv9avdjAObbQn1TwCu7QwhWW4xakPIOHMKzxGCaSCm6ioXHLZ0Hqpz7KrwRPIvvNvBlM2zYyNY8cMjhDHo9fCBzErnIqKNjgRSxpvIABbOLes2MKWHfuXdhXcR2avKrJ4zGhI9gLhQbq9XaZgGO1kutIOzIHpKp7NawhjYOINSeY6lFwHacw17P6NTWHd4xqnNbcS83LObtsaCPbEW+gXUW8ODswC27xoOsn3ODDmfOGss9XLuE54jGjvPqGuuG1mFDzZIfdNHynnde7DbW1r5DwTstJHP2iE55YqD36ebXZDvr+7L/sU4ABAIpVZWnoA5GkAAAAAElFTkSuQmCC",
          next_gray: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAAWCAYAAADEtGw7AAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAtxJREFUeNrclc9L2mEcx7/6NbVZqRVj7pIOlIUuZ1HMgv0BDcqT7JrskH13ELPBF7eTvz10HznWQBlBRIfBXIfBLmqXscvYZWPKrMNIU9Apmrr34/w6i0ovMZjw+H0+z/N8Xt+Pn/fn80hR/+WHYRhBIpFwRKPRz/F4/KnD4RB28xH0Ah4cHHyoUCjsIpFIIZPJHkml0m9Yfn2ZD78XcL1eH6rValIMCmMUtqKbD7/HbNQxaq15oxcH/lXpcmXgtnh2u/2mXC6/DqE+sSxLlUqlniE0TVPBYJAqFot6+GV9Pt+PJthms80sLS2xEonkhlgs/jgwMOBcXV3N5fP5rlCcp9bX1yWLi4uecrk8U6lUshDY3wRbLJYFGKZsNksq4N78/LwY9hOn05k5Ojqi+PzTGePxeFwZUl6vd8hkMvkPDg6sZJ2M5eXlr1wqUu2kA5JOpy2IAO+oO9fW1n5mMpk2nDjmcjkKNU25XC652Wx2pVIp65mXJ2nyjUPpqakpNZxuA8Y5T87OzsobjcYHpVKpGhsbe1CtVkXYqxQKhTdqtfqL1Wr1JpPJxxyU5Lq/vz8aCoX8TTDatYiFhF6vxx5tAJwm8OPj48m5ubmKSqUaAWwSa9eQw6JGo/luNBoNh4eHbAe0JhAINsLh8LNAIJCiudhxB+Qh2ludTifDAQLvI3AIch+Rkl8jJlrhCbOqgfoLmDepOF/BfGNra2sFFZFtvqgzMbFYjAiyp9Vqh4VC4cTJyYmQ90epIQJtHRO1bA5aRhAvdnZ2GI/H87cEz5YPgeOS2RsfHx9B7u+gOi68yQAtYX9zd3eXgZCna/s8By5ypGUUzhOISHgO9BfWXwG6chZ6IbiVc6LwnsFgGIVAepLzjk4rYW1ze3ubcbvd53fjZV2FaqGQ63fT09PDMO9i9BEoon0J9Rm/339xm3dr2f39fVLX7wFvoMVvoYWfRyIRFndD/Z/8nf0WYAA8EC1Z/ZNm4gAAAABJRU5ErkJggg==",
          pre_gray: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAAWCAYAAADEtGw7AAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAslJREFUeNrclTtMWmEUxz/uvTzlIUhpNMR0aGNjrNHSmHTqRJyadujQDbSGRwJUaYCmDizqUEw6ODVNGgbpYCfSpFINCQzFR9oyMXRsXFCsAXkIKNL/R7gGWxOsSdPEk5zc3O+e87vn+59zv0vIpbSJiQmyubn5LBKJpNbX11+4XC5Buxy2XYDNZiMOh2OW4ziPTCbTi8XikeHh4SsSieQTXnIxsN1uJ1ardVYgEDgPDw+V9Xqd1Go1Mcuyg7AuuVy+sra29ndgVEnGx8dnhEKhs1qtKgE/eXZ8fCzC+q3+/n6tSqVaSSQS5wM7nU5iMplmsF1XpVI5BeXt6OhIBFkGAe9SKpV/wNmzKjWbzRT6tFwuK86CUqPrkIVWPjQwMKBWKBSn4Ozv0LGxsRmRSDSFSjua0Do8TRWAS+B5+B68g/IhixCNvQPN1WjuieZsS/f1aNQ0wzBuaCqlUCQRtVr9Es1K4kVDWJNhrQjAIiqMlkqle804FnkjBoOhEzv4vrGxkW2ALRaLFrq+QoAV2nE8tLe3dzEYDE5vb2939vX1PcBkiKVSaQ1jForFYq+NRqMum83ebsYzmJq7sGu4xhkKxsDfB/AxnO860ev1oeXlZU8gEMgmk0kFqmw8o9dUKiWfn58vhMPh54h7S+OpQXNSLBYfejyeR1yzw9dbRon09PS8W11dnfL5fJl8Pk+0Wi3hk5vyCNBY4vV6f0Im9+joKJNOp818o8G70ah4aWnpIzSKYCa/dXd3B+PxuHNycjKzs7NzAms1+qFQy+VydDRz0WjUpdPp3tB8TFM0FAqFGxXPzc19plJrNJqraMoXt9tNt3Suc+Tg4ICeJfmFhQVLoVAwoKG7fr//B8cHAL6Fy9ZFDinaG/r5w77ya8y/OhEvKRhjtIup2YMTeBb3mXY53HnAmNkP+/v7NzHTTwAO4f79f/ud/RJgAOLcRNZqLojMAAAAAElFTkSuQmCC",
        };
        const cssText = ".sp-separator{grid-column: 1 / -1; line-height:1.8 !important;opacity:1 !important;position:relative !important;float:none !important;top:0 !important;left:0 !important;min-width:366px;width:auto;text-align:center !important;font-size:14px !important;display:block !important;padding:3px 0 !important;margin:5px 10px 8px;clear:both !important;border-style:solid !important;border-color:#cccccc !important;border-width:1px !important;-moz-border-radius:30px !important;border-radius:30px !important;background-color:#ffffff !important;}.sp-separator:hover{box-shadow:0 0 11px rgba(33,33,33,0.2);}#sp-separator-hover{display:none;}.sp-separator:hover #sp-separator-hover{display:block;}.sp-separator .sp-someinfo{position:absolute !important;right:10px !important;font-size:12px !important;font-style:italic !important;background:none !important;}.sp-separator span{vertical-align: middle;cursor: pointer;padding: 0;margin: 0 5px;display: inline-block; width:22px;height:22px;}.sp-separator a{margin:0 20px 0 -6px !important;display:inline !important;text-shadow:#fff 0 1px 0 !important;background:none !important;color:#595959 !important;}.sp-separator input{padding:0 !important;line-height:23px !important;}.sp-separator .sp-md-span{font-weight:bold !important;margin:0 20px !important;}#sp-sp-md-number{width:6ch !important;vertical-align:middle !important;display:inline-block !important;text-align:left !important;}" +
          `.ac_sp_top{background-image:url('${sepImgs.top}')}` +
          `.ac_sp_pre{background-image:url('${sepImgs.pre}')}` +
          `.ac_sp_next{background-image:url('${sepImgs.next}')}` +
          `.ac_sp_bottom{background-image:url('${sepImgs.bottom}')}` +
          `.ac_sp_next_gray{background-image:url('${sepImgs.next_gray}')}` +
          `.ac_sp_pre_gray{background-image:url('${sepImgs.pre_gray}')}`
        CONST.cssAutoInsert.add("preloadAutoPage", cssText)
      }
      if (CONST.curConfig.isBlockEnable) {
        CONST.cssAutoInsert.add("customBlockStyle", "button.ghhider.ghhb[ac-user-alter='1']::before{content:'取消 - ';}#sp-ac-container .ac-block-item{color:#AAA;margin-left:48px;}#sp-ac-container .ac-block-itemdel{float:right;margin-left:0;padding:0 20px;cursor:pointer;}#sp-ac-container .ac-block-itemdel:hover{color:red;}#sp-ac-container .ac-block-high{color:#000;}.ac-blockList li:hover{background-color:#a3caff;color:white !important;cursor:pointer;} *[ac-needhide] *{display:none} *:not([ac-needhide]) .blockShow{display: none;} *[ac-needhide] .blockShow{display:unset;cursor:pointer;} *[ac-needhide] .blockShow:hover{border:1px solid #DDD}button.ghhider{color:#555;background-color:#fcfcfc;font-family:sans-serif;margin:auto 2px;border:1px solid #ccc;border-radius:4px;padding:2px 3px}button.ghhider{font-size:12px}button.ghhider:hover{color:#006aff;background:#fff} body[haosou] button.ghhider{vertical-align: super;} body[google] button.ghhider{vertical-align: top;}") // 公共自定义样式
      }

      if (CONST.curConfig.isFaviconEnable) {
        CONST.cssAutoInsert.add("faviconStyle", CONST.adsCSSList.faviconStyle) // 插入Favicon图标
      }

      if (CONST.curConfig.isBlockEnable || CONST.curConfig.isFaviconEnable) {
        CONST.cssAutoInsert.add("lineTitleFix", 'body[haosou] .res-title {display: inline-flex;}') // 插入Favicon图标
      }

      if (CONST.curConfig.isALineDisable) {
        CONST.cssAutoInsert.add("alinkEnable", "a,a em{text-decoration:none !important}")
      }

      if (CONST.curConfig.isCounterEnable) {
        CONST.cssAutoInsert.add("counterStyle", ".AC-CounterT{background:#FD9999}body  #sp-ac-container{position:fixed;top:3.9vw;right:8.8vw}")
      }

      // if(CONST.options.useItem.SiteTypeID === CONST.options.google.SiteTypeID && CONST.curConfig.useBaiduLogo) {
      //   CONST.cssAutoInsert.add("useBaiduLogo", "") // 谷歌使用百度LOGO
      // }

      /*****自定义样式最后加载*****/
      if (CONST.curConfig.commonStyleEnable) {
        CONST.cssAutoInsert.add("commonStyle", CONST.adsCSSList.commonStyle) // 公共自定义样式
      }
      if (CONST.curConfig.customStyleEnable) {
        CONST.cssAutoInsert.add("customStyle", CONST.adsCSSList.customStyle) // 站点自定义样式
      }

      // 批量处理完成，恢复并触发一次性同步/异步注入
      CONST.cssAutoInsert.resume()
    }

    pagerBind() {
      const that = this;
      const ShowPager = {
        getFullHref: function (e) {
          if (e === null) return '';
          "string" != typeof e && (e = e.getAttribute("href"));
          var t = this.getFullHref.a;
          return t || (this.getFullHref.a = t = document.createElement("a")), t.href = e, t.href;
        },
        createDocumentByString: function (str) {
          // string转为DOM
          if (!str) {
            console.error("[AC-Script]", 'No string found to be converted to DOM');
            return;
          }

          if (document.documentElement.nodeName !== 'HTML') {
            return new DOMParser().parseFromString(str, 'application/xhtml+xml');
          }
          var doc;

          MyApi.safeFunc(() => {
            // firefox and chrome 30+，Opera 12 会报错
            doc = new DOMParser().parseFromString(str, 'text/html');
            if (doc) {
              return doc;
            }
          })

          if (document.implementation.createHTMLDocument) {
            doc = document.implementation.createHTMLDocument('superPreloader');
          } else {
            MyApi.safeFunc(() => {
              doc = document.cloneNode(false);
              doc.appendChild(doc.importNode(document.documentElement, false));
              doc.documentElement.appendChild(doc.createElement('head'));
              doc.documentElement.appendChild(doc.createElement('body'));
            })
          }

          if (!doc) return;
          var range = document.createRange();
          range.selectNodeContents(document.body);
          var fragment = range.createContextualFragment(str);
          doc.body.appendChild(fragment);
          var headChildNames = {
            TITLE: true,
            META: true,
            LINK: true,
            STYLE: true,
            BASE: true
          };
          var child;
          var body = doc.body;
          var bchilds = body.childNodes;

          for (let i = bchilds.length - 1; i >= 0; i--) {
            // 移除head的子元素
            child = bchilds[i];
            if (headChildNames[child.nodeName]) body.removeChild(child);
          }

          return doc;
        },
        loadMorePage: async function () {
          if (CONST.options.useItem.pager) {
            let curPageEle = MyApi.getElementByXpath(CONST.options.useItem.pager.nextLink);
            var url = this.getFullHref(curPageEle);
            if (url === '') { CONST.lock.pageLoadingLocked = false; return; }
            if (CONST.options.useItem.pageUrl === url) {
              CONST.lock.pageLoadingLocked = false;
              console.error("[AC-Script]", "翻页到达底部了 - 或者异常 - 出现异常请直接反馈作者修改");
              return;
            }// 不会重复加载相同的页面
            console.log("加载翻页地址：" + url)
            CONST.options.useItem.pageUrl = url;
            // 注入加载指示器
            const loader = document.createElement('div');
            loader.id = 'ac-pager-loader';
            loader.innerText = '正在加载下一页...';
            document.body.appendChild(loader);

            function failPager() {
              document.getElementById('ac-pager-loader')?.remove();
              CONST.options.useItem.pageUrl = '';
              CONST.lock.pageLoadingLocked = false;
            }
            // 对url的数据进行读取
            CONST.options.useItem.pager.startFilter && curSite.pager.startFilter();
            acRequest({
              url: url,
              method: "GET",
              timeout: 5000,
              onload: function (response) {
                try {
                  const loader = document.getElementById('ac-pager-loader');
                  if (loader) {
                    loader.style.opacity = '0';
                    setTimeout(() => loader.remove(), 300);
                  }
                  var newBody = ShowPager.createDocumentByString(response.responseText);

                  const [Rule_insertTo = '', Rule_insertMode = 1] = CONST.options.useItem.pager.HT_insert || []
                  let pageElems = MyApi.getAllElements(CONST.options.useItem.pager.pageElement, newBody, newBody);
                  const scriptElems = MyApi.getAllElements('//script', newBody, newBody);

                  let toElement;

                  if (pageElems.length) {
                    const curPageElems = MyApi.getAllElements(CONST.options.useItem.pager.pageElement, document, document)
                    const pELast = curPageElems[curPageElems.length - 1];
                    toElement = pELast.nextSibling ? pELast.nextSibling : pELast.parentNode.appendChild(document.createTextNode(' '));
                  }
                  if (Rule_insertTo) {
                    toElement = MyApi.getAllElements(Rule_insertTo)[0];
                  }
                  if (pageElems.length > 0 && toElement) {
                    // 处理最后一个翻页按钮
                    let nextEs = document.querySelectorAll("#sp-sp-gonext");
                    if (nextEs.length > 0) {
                      let lastE = nextEs[nextEs.length - 1];
                      lastE.classList.replace("ac_sp_next_gray", "ac_sp_next");
                    }
                    // 插入翻页按钮元素
                    CONST.options.useItem.pageNum++;
                    let addTo = "beforeend";
                    if (Rule_insertMode === 1) addTo = "beforebegin";

                    const insertPager = document.createElement('div')
                    insertPager.id = "sp-separator-ACX".replace(/ACX/gm, CONST.options.useItem.pageNum)
                    insertPager.className = "sp-separator AC"
                    insertPager.innerHTML = `
                          <a class='sp-sp-nextlink' target='_blank'><b>第 <span style='color:#595959!important;'>ACX</span> 页</b></a>
                          <span id="sp-sp-gotop" class='ac_sp_top' title='去到顶部'></span>
                          <span id="sp-sp-gopre" class='${CONST.options.useItem.pageNum <= 2 ? "ac_sp_pre_gray" : "ac_sp_pre"}' title='上滚一页' ></span>
                          <span id="sp-sp-gonext" class='ac_sp_next_gray' title='下滚一页'></span>
                          <span id="sp-sp-gobottom" class='ac_sp_bottom' title='去到底部' ></span>`
                      .replace(/ACX/gm, CONST.options.useItem.pageNum);

                    if (Rule_insertMode === 1) {
                      toElement.parentNode.insertBefore(insertPager, toElement)
                      // 插入新页面元素
                      pageElems.forEach(function (one) {
                        toElement.parentNode.insertBefore(one, toElement)
                      });
                    } else {
                      toElement.appendChild(insertPager)

                      pageElems.forEach(function (one, idx) {
                        one.classList.add('ac-entry-ani');
                        one.style.animationDelay = (idx * 0.05) + 's';
                        toElement.appendChild(one)
                      });
                    }

                    document.querySelectorAll(".sp-separator.AC:not([bind])").forEach(function (per) {
                      per.setAttribute("bind", 1);
                      per.addEventListener("click", that.ac_spfunc.bind(that));
                    });

                    if (CONST.options.useItem.pager.afertPagerAutoCallFunc) {
                      CONST.options.useItem.pager.afertPagerAutoCallFunc(pageElems, scriptElems, toElement)
                    }

                    // 替换待替换元素 - 一般是替换翻页的按钮
                    try {
                      if (CONST.options.useItem.pager.replaceE) {
                        let oriE = MyApi.getAllElements(CONST.options.useItem.pager.replaceE);
                        let repE = MyApi.getAllElements(CONST.options.useItem.pager.replaceE, newBody, newBody);
                        if (oriE.length === repE.length) {
                          if (oriE.length === 0) {
                            throw "翻页-替换翻页元素 无 'replaceE' 待替换的";
                          }
                          for (let i = 0; i < oriE.length; i++) {
                            oriE[i].outerHTML = repE[i].outerHTML;
                          }
                        }
                      }
                    } catch (e) {
                      console.log(e);
                    }
                  }
                } catch (e) {
                  console.log(e);
                }

                CONST.lock.pageLoadingLocked = false;
              },
              onerror: failPager,
              ontimeout: failPager,
              onabort: failPager
            });
          }
        },
      };
      console.mylog('pager已绑定成功')
      this.windowscroll(async (direction, e) => {
        if (direction === "down") { // 下滑才准备翻页
          let spl = document.querySelector("#sp-fw-a_enable");
          // 开启后，且在非（suprepreloader启用）时均可
          if (CONST.curConfig.isAutopage === true && !(spl && spl.checked === true) && document.documentElement) {
            const scrollTop = document.documentElement.scrollTop || window.pageYOffset || document.body.scrollTop;
            let scrollDelta = 888;
            if (document.documentElement.scrollHeight <= document.documentElement.clientHeight + scrollTop + scrollDelta && CONST.lock.pageLoadingLocked === false) {
              console.mylog('开始进行翻页')
              CONST.lock.pageLoadingLocked = true;
              if (CONST.options.useItem.SiteTypeID === CONST.options.duck.SiteTypeID) { // 可以用已有的方法来实现了
                if (!CONST.curConfig.optimizeDuck || +CONST.curConfig.adsStyleMode >= 3) { // 如果没有开启，那么手动翻页 || 如果是双列的时候，似乎并不会自动触发翻页效果
                  const node = document.querySelector("#links .result--more a")
                  node && node.click();
                  setTimeout(function () {
                    CONST.lock.pageLoadingLocked = false;
                  }, 5000);
                }
              } else {
                await ShowPager.loadMorePage();
                if (CONST.options.useItem.pager && CONST.options.useItem.pager.stylish) {
                  CONST.cssAutoInsert.add('autoPager', CONST.options.useItem.pager.stylish)
                } else {
                  setTimeout(function () {
                    CONST.lock.pageLoadingLocked = false;
                  }, 5000);
                  console.mylog('当前站点没有配置pager')
                }
              }
            }
          }
        }
      });
    }

    windowscroll(fn = () => {
    }) {
      let beforeScrollTop = document.documentElement.scrollTop
      window.addEventListener("scroll", MyApi.throttle(function (e) {
        var afterScrollTop = document.documentElement.scrollTop,
          delta = afterScrollTop - beforeScrollTop;
        if (delta === 0) return false;
        fn(delta > 0 ? "down" : "up", e);
        beforeScrollTop = afterScrollTop;
      }, 50), false);
    }

    ac_spfunc(e) {
      console.error("这里有问题")
      e.stopPropagation();
      var t, r = e.currentTarget;
      const Tween = {
        Linear: function Linear(e, t, r, n) {
          return r * e / n + t;
        },
        Quad: {
          easeIn: function easeIn(e, t, r, n) {
            return r * (e /= n) * e + t;
          },
          easeOut: function easeOut(e, t, r, n) {
            return -r * (e /= n) * (e - 2) + t;
          },
          easeInOut: function easeInOut(e, t, r, n) {
            return (e /= n / 2) < 1 ? r / 2 * e * e + t : -r / 2 * (--e * (e - 2) - 1) + t;
          }
        },
        Cubic: {
          easeIn: function easeIn(e, t, r, n) {
            return r * (e /= n) * e * e + t;
          },
          easeOut: function easeOut(e, t, r, n) {
            return r * ((e = e / n - 1) * e * e + 1) + t;
          },
          easeInOut: function easeInOut(e, t, r, n) {
            return (e /= n / 2) < 1 ? r / 2 * e * e * e + t : r / 2 * ((e -= 2) * e * e + 2) + t;
          }
        },
        Quart: {
          easeIn: function easeIn(e, t, r, n) {
            return r * (e /= n) * e * e * e + t;
          },
          easeOut: function easeOut(e, t, r, n) {
            return -r * ((e = e / n - 1) * e * e * e - 1) + t;
          },
          easeInOut: function easeInOut(e, t, r, n) {
            return (e /= n / 2) < 1 ? r / 2 * e * e * e * e + t : -r / 2 * ((e -= 2) * e * e * e - 2) + t;
          }
        },
        Quint: {
          easeIn: function easeIn(e, t, r, n) {
            return r * (e /= n) * e * e * e * e + t;
          },
          easeOut: function easeOut(e, t, r, n) {
            return r * ((e = e / n - 1) * e * e * e * e + 1) + t;
          },
          easeInOut: function easeInOut(e, t, r, n) {
            return (e /= n / 2) < 1 ? r / 2 * e * e * e * e * e + t : r / 2 * ((e -= 2) * e * e * e * e + 2) + t;
          }
        },
        Sine: {
          easeIn: function easeIn(e, t, r, n) {
            return -r * Math.cos(e / n * (Math.PI / 2)) + r + t;
          },
          easeOut: function easeOut(e, t, r, n) {
            return r * Math.sin(e / n * (Math.PI / 2)) + t;
          },
          easeInOut: function easeInOut(e, t, r, n) {
            return -r / 2 * (Math.cos(Math.PI * e / n) - 1) + t;
          }
        },
        Expo: {
          easeIn: function easeIn(e, t, r, n) {
            return 0 == e ? t : r * Math.pow(2, 10 * (e / n - 1)) + t;
          },
          easeOut: function easeOut(e, t, r, n) {
            return e == n ? t + r : r * (1 - Math.pow(2, -10 * e / n)) + t;
          },
          easeInOut: function easeInOut(e, t, r, n) {
            return 0 == e ? t : e == n ? t + r : (e /= n / 2) < 1 ? r / 2 * Math.pow(2, 10 * (e - 1)) + t : r / 2 * (2 - Math.pow(2, -10 * --e)) + t;
          }
        },
        Circ: {
          easeIn: function easeIn(e, t, r, n) {
            return -r * (Math.sqrt(1 - (e /= n) * e) - 1) + t;
          },
          easeOut: function easeOut(e, t, r, n) {
            return r * Math.sqrt(1 - (e = e / n - 1) * e) + t;
          },
          easeInOut: function easeInOut(e, t, r, n) {
            return (e /= n / 2) < 1 ? -r / 2 * (Math.sqrt(1 - e * e) - 1) + t : r / 2 * (Math.sqrt(1 - (e -= 2) * e) + 1) + t;
          }
        },
        Elastic: {
          easeIn: function easeIn(e, t, r, n, a, o) {
            return 0 == e ? t : 1 == (e /= n) ? t + r : (o || (o = .3 * n), !a || a < Math.abs(r) ? (a = r,
              i = o / 4) : i = o / (2 * Math.PI) * Math.asin(r / a), -a * Math.pow(2, 10 * (e -= 1)) * Math.sin((e * n - i) * (2 * Math.PI) / o) + t);
            var i;
          },
          easeOut: function easeOut(e, t, r, n, a, o) {
            return 0 == e ? t : 1 == (e /= n) ? t + r : (o || (o = .3 * n), !a || a < Math.abs(r) ? (a = r,
              i = o / 4) : i = o / (2 * Math.PI) * Math.asin(r / a), a * Math.pow(2, -10 * e) * Math.sin((e * n - i) * (2 * Math.PI) / o) + r + t);
            var i;
          },
          easeInOut: function easeInOut(e, t, r, n, a, o) {
            return 0 == e ? t : 2 == (e /= n / 2) ? t + r : (o || (o = n * (.3 * 1.5)), !a || a < Math.abs(r) ? (a = r,
              i = o / 4) : i = o / (2 * Math.PI) * Math.asin(r / a), e < 1 ? a * Math.pow(2, 10 * (e -= 1)) * Math.sin((e * n - i) * (2 * Math.PI) / o) * -.5 + t : a * Math.pow(2, -10 * (e -= 1)) * Math.sin((e * n - i) * (2 * Math.PI) / o) * .5 + r + t);
            var i;
          }
        },
        Back: {
          easeIn: function easeIn(e, t, r, n, a) {
            return null == a && (a = 1.70158), r * (e /= n) * e * ((a + 1) * e - a) + t;
          },
          easeOut: function easeOut(e, t, r, n, a) {
            return null == a && (a = 1.70158), r * ((e = e / n - 1) * e * ((a + 1) * e + a) + 1) + t;
          },
          easeInOut: function easeInOut(e, t, r, n, a) {
            return null == a && (a = 1.70158), (e /= n / 2) < 1 ? r / 2 * (e * e * ((1 + (a *= 1.525)) * e - a)) + t : r / 2 * ((e -= 2) * e * ((1 + (a *= 1.525)) * e + a) + 2) + t;
          }
        },
        Bounce: {
          easeIn: function easeIn(e, t, r, n) {
            return r - Tween.Bounce.easeOut(n - e, 0, r, n) + t;
          },
          easeOut: function easeOut(e, t, r, n) {
            return (e /= n) < 1 / 2.75 ? r * (7.5625 * e * e) + t : e < 2 / 2.75 ? r * (7.5625 * (e -= 1.5 / 2.75) * e + .75) + t : e < 2.5 / 2.75 ? r * (7.5625 * (e -= 2.25 / 2.75) * e + .9375) + t : r * (7.5625 * (e -= 2.625 / 2.75) * e + .984375) + t;
          },
          easeInOut: function easeInOut(e, t, r, n) {
            return e < n / 2 ? .5 * Tween.Bounce.easeIn(2 * e, 0, r, n) + t : .5 * Tween.Bounce.easeOut(2 * e - n, 0, r, n) + .5 * r + t;
          }
        }
      };
      const TweenM = ["Linear", "Quad", "Cubic", "Quart", "Quint", "Sine", "Expo", "Circ", "Elastic", "Back", "Bounce"];
      const TweenEase = ["easeIn", "easeOut", "easeInOut"];
      var prefs = {
        s_method: 3,
        s_ease: 2,
        s_FPS: 60,
        s_duration: 333,
      };

      function getRelativeDiv(e) {
        var t = r.id;
        return (t = t.replace(/(sp-separator-)(.+)/, (function (t, r, n) {
          return r + String(Number(n) + ("pre" == e ? -1 : 1));
        }))) ? document.getElementById(t) : null;
      }

      function sp_transition(e, t) {
        var r = sp_transition.TweenF;
        r || (r = (r = Tween[TweenM[prefs.s_method]])[TweenEase[prefs.s_ease]] || r, sp_transition.TweenF = r);
        var n = 1e3 / prefs.s_FPS, a = 0, o = e, i = t - e, s = Math.ceil(prefs.s_duration / n),
          c = window.scrollX;

        function transition() {
          var e = Math.ceil(r(a, o, i, s));
          window.scroll(c, e);
          if (a < s) {
            a++;
            requestAnimationFrame(transition);
          }
        }
        requestAnimationFrame(transition);
      }

      function scrollIt(e, t) {
        sp_transition(e, t);
      }

      switch (e.target.id) {
        case "sp-sp-gotop":
          scrollIt(window.scrollY, 0);
          break;

        case "sp-sp-gopre":
          var n = getRelativeDiv("pre");
          if (!n) return;
          t = window.scrollY;
          var a = n.getBoundingClientRect().top;
          a = t - (r.getBoundingClientRect().top - a);
          scrollIt(t, a);
          break;

        case "sp-sp-gonext":
          var o = getRelativeDiv("next");
          if (!o) return;
          t = window.scrollY;
          var i = o.getBoundingClientRect().top;
          i = t + (-r.getBoundingClientRect().top + i);
          scrollIt(t, i);
          break;

        case "sp-sp-gobottom":
          scrollIt(window.scrollY, Math.max(document.documentElement.scrollHeight, document.body.scrollHeight));
      }
    }

    bingAutoScrollFix() {
      if (this.bingScrollBound) return;
      this.bingScrollBound = true;
      document.addEventListener('visibilitychange', function () {
        if (document.visibilityState === 'hidden') {
          CONST.bingScrollPos = document.documentElement.scrollTop;
        } else if (document.visibilityState === 'visible') {
          setTimeout(() => {
            if (CONST.bingScrollPos !== 0 && document.documentElement.scrollTop !== CONST.bingScrollPos) {
              console.error('触发滚动条变更：', CONST.bingScrollPos, document.documentElement.scrollTop)
              document.documentElement.scrollTop = CONST.bingScrollPos
            }
          }, 50)
        }
      });
    }

    bingFaviconPagerFix() {
      document.querySelectorAll('div.rms_iac').forEach(one => {
        const height = one.dataset.height
        const width = one.dataset.width
        const toClass = one.dataset.class
        const imgSrc = one.dataset.src
        const bm = one.dataset.bm
        if (imgSrc) {
          one.outerHTML = `<img src="${imgSrc}" height="${height}" width="${width}" data-priority="2" role="presentation" class="${toClass}" data-bm="${bm}">`
        }
      })
    }
  }

  // V2.5.3: identify Baijiahao result cards by destination URL, template metadata or source badge.
  // Avoid scanning arbitrary result text so ordinary pages mentioning Baijiahao remain visible.
  function acBaiduBaijiahaoURL(value) {
    if (typeof value !== 'string' || !value.trim()) return false;
    let current = value.trim();
    for (let depth = 0; depth < 3; depth++) {
      let u;
      try { u = new URL(current, location.href); } catch { return false; }
      if (!/^https?:$/.test(u.protocol)) return false;
      const host = u.hostname.toLowerCase().replace(/\.$/, '');
      if (host === 'baijiahao.baidu.com' || host.endsWith('.baijiahao.baidu.com')) return true;
      if (!/(^|\.)baidu\.com$/i.test(host) || !/^\/(?:link|from)(?:\/|$)/i.test(u.pathname)) return false;
      const next = ['url','target','mu','u','redirect','link'].map(key => u.searchParams.get(key)).find(v => v && /^https?:\/\//i.test(v));
      if (!next) return false;
      current = next;
    }
    return false;
  }
  function isBaiduBaijiahaoResult(node) {
    if (!node || !node.querySelectorAll) return false;
    const metadata = ['tpl','data-tpl','data-template','data-module','data-source','data-origin','data-platform','data-author-type']
      .map(key => node.getAttribute?.(key) || '').join(' ');
    if (/(?:baijiahao|bjh[_-]?(?:article|news)?)/i.test(metadata)) return true;
    const values = [node.getAttribute?.('mu'),node.getAttribute?.('data-mu'),node.getAttribute?.('data-url'),node.getAttribute?.('data-href'),node.getAttribute?.('rl-link-href')];
    const log = node.getAttribute?.('data-log');
    if (log) {
      try { const data = JSON.parse(log); values.push(data?.mu,data?.url,data?.target,data?.data?.mu); } catch {}
    }
    for (const value of values) if (acBaiduBaijiahaoURL(value)) return true;
    const links = node.querySelectorAll('a[href],[data-mdurl],[data-url],[data-href],article[rl-link-href]');
    let checked = 0;
    for (const link of links) {
      if (++checked > 40) break;
      for (const attr of ['href','data-mdurl','data-url','data-href','rl-link-href']) {
        if (acBaiduBaijiahaoURL(link.getAttribute?.(attr))) return true;
      }
    }
    const sourceNodes = node.querySelectorAll('cite,.c-showurl,.c-color-gray,.c-color-gray2,.b_attribution,.c-source,[class*="source" i],[class*="media-name" i],[class*="account-name" i],[class*="origin" i]');
    for (const el of sourceNodes) {
      const text = (el.textContent || '').replace(/\s+/g, ' ').trim();
      if (text.length <= 48 && /^(?:(?:来自|来源|作者|发布者)[:：]?\s*)?(?:百度)?百家号(?:$|[\s·|｜>»›—–-])/u.test(text)) return true;
      if (text.length <= 48 && /(?:^|[\s·|｜>»›—–-])百家号(?:$|[\s·|｜>»›—–-])/u.test(text)) return true;
    }
    if (node.querySelector('[aria-label*="百家号"],[title*="百家号"]')) return true;
    return false;
  }
  function markDesktopBaiduBaijiahaoResults() {
    const body = document.body;
    if (!body) return;
    const enabled = !acMobile && CONST.options.siteName === 'baidu' && CONST.curConfig.baiduHideBaijiahao !== false;
    body.toggleAttribute('data-ac-hide-baijiahao', enabled);
    if (!document.querySelector('style.AC-BaiduBaijiahao')) {
      MyApi.addStyle('body[data-ac-hide-baijiahao] [data-ac-baijiahao-result]{display:none!important}', 'AC-BaiduBaijiahao');
    }
    if (acMobile || CONST.options.siteName !== 'baidu') return;
    const cards = document.querySelectorAll('#content_left > .c-container,#content_left > #double > .c-container,#content_left > .result-op,#content_left > #double > .result-op');
    for (const node of cards) node.toggleAttribute('data-ac-baijiahao-result', enabled && isBaiduBaijiahaoResult(node));
  }

  // V1.5: preserve desktop Baidu encyclopedia and native rich-result templates.
  function isDesktopBaiduRich(node) {
    if (acMobile || CONST.options.siteName !== 'baidu' || !node) return false;
    const template = ['tpl','data-tpl','data-template','data-module'].map(k=>node.getAttribute(k)||'').join(' ');
    if (/baike|encyclop|knowledge|百科/i.test(template) || node.matches('.result-op,.c-result-op')) return true;
    // Baidu's newer desktop www_index cards use a native cosc-card title/summary layout.
    // Treat them as rich results so generic card padding and injected favicon pseudo-elements
    // cannot split the block title onto a new line and collide with the summary.
    if (/www_index/i.test(template) && node.querySelector('.cosc-card .cosc-title')) return true;
    if (node.querySelector('[class*="op_baike"],[class*="op-baike"],[data-tpl*="baike"],[tpl*="baike"]')) return true;
    const mainLinks = [node.getAttribute('mu'),node.querySelector('h3 a')?.getAttribute('href'),node.querySelector('h3 a')?.getAttribute('data-mdurl')];
    return mainLinks.some(value=>{try{return new URL(value,location.href).hostname==='baike.baidu.com';}catch{return false;}});
  }
  function markDesktopBaiduRich() {
    if (acMobile || CONST.options.siteName !== 'baidu') return;
    for (const node of document.querySelectorAll('#content_left > .c-container,#content_left > #double > .c-container')) {
      const wasRich=node.hasAttribute('data-ac-rich-result');
      const rich=isDesktopBaiduRich(node);
      if (rich && !wasRich) {
        // Clean any favicon/button already added before a dynamically inserted card was classified.
        node.querySelectorAll('[data-favicon-t]').forEach(el=>{el.removeAttribute('data-favicon-t');el.removeAttribute('ac_faviconstatus');});
        node.querySelectorAll('button.ac-modern-block').forEach(button=>button.remove());
      }
      if(rich!==wasRich)node.toggleAttribute('data-ac-rich-result',rich);
    }
    markDesktopBaiduBaijiahaoResults();
  }
  function isProtectedBaiduTitle(node) {
    return !!node.closest('[data-ac-rich-result]');
  }

  class PageBlockClass {
    constructor() {
      this.curSite = CONST.options.useItem;
      this.regListRule = [];
      this.revealed = new WeakMap();
      this._updateRegListRule();
    }

    // Prefer actual URLs; for opaque redirect links use the visible attribution.
    getHost(node) {
      if (node.hasAttribute('data-ac-mobile-card')) return acMobileHost(node);
      const heading = node.querySelector(this.curSite.BlockType || 'h3,h2');
      const link = node.querySelector(this.curSite.Stype_Normal || 'h3 a,h2 a') || heading?.closest('a') || heading?.querySelector('a');
      const fromUrl = value => {
        try {
          const u = new URL(value);
          if (!/^https?:$/.test(u.protocol)) return '';
          if ((/(^|\.)baidu\.com$/.test(u.hostname) && /^\/(link|from)(\/|$)/.test(u.pathname)) ||
              (/(^|\.)bing\.com$/.test(u.hostname) && /^\/(ck|aclick)(\/|$)/.test(u.pathname)) ||
              (/(^|\.)google\.[a-z.]+$/.test(u.hostname) && u.pathname === '/url') ||
              (/(^|\.)(so\.com|sogou\.com)$/.test(u.hostname) && /^\/(link|eclk)(\/|$)/.test(u.pathname)) ||
              (/(^|\.)duckduckgo\.com$/.test(u.hostname) && u.pathname.startsWith('/l/'))) return '';
          return u.hostname.toLowerCase().replace(/\.$/,'');
        } catch { return ''; }
      };
      const direct = fromUrl(node.getAttribute('mu')) || fromUrl(link?.getAttribute('data-mdurl')) || fromUrl(link?.href);
      if (direct) return direct;
      if (node.hasAttribute('data-ac-rich-result') && /baike|百科/i.test((node.getAttribute('tpl')||'')+' '+(node.getAttribute('data-tpl')||''))) return 'baike.baidu.com';
      const attributions = node.querySelectorAll('cite,.c-showurl,.c-color-gray,.result__url__domain' + (this.curSite.FaviconType ? ',' + this.curSite.FaviconType : ''));
      for (const attribution of attributions) {
        const match = (attribution.textContent || '').match(/(?:https?:\/\/)?((?:[\p{L}\d-]+\.)+[\p{L}]{2,63})(?=[:/\s›»|]|$)/u);
        if (match) { const host = fromUrl('https://' + match[1]); if (host) return host; }
      }
      return '';
    }

    _updateRegListRule() {
      this.revealed = new WeakMap();
      this.regListRule = CONST.blockRuleList.filter(x => typeof x === 'string' && x.trim()).flatMap(raw => {
        const rule = raw.trim().toLowerCase().replace(/\.$/,'');
        if (/^[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(rule)) {
          return [host => host === rule || host.endsWith('.' + rule)];
        }
        if (/^[a-z0-9.*-]+$/i.test(rule) && rule.includes('.')) {
          const pattern = rule.split('*').map(s => s.replace(/\./g,'\\.')).join('.*');
          const re = new RegExp('^' + pattern + '$','i');
          const base = rule.startsWith('*.') ? rule.slice(2) : '';
          return [host => host === base || re.test(host)];
        }
        try { const re = new RegExp(raw.replace('*','.*'),'i'); return [host => re.test(host)]; }
        catch { return []; }
      });
    }

    start(richAlreadyMarked = false) {
      if (!document.body || !this.curSite.MainType || !this.curSite.BlockType) return;
      document.body.classList.toggle('ac-modern-theme', !!CONST.curConfig.modernStyleEnable && (!!CONST.curConfig.enableCSS || document.body.classList.contains('ac-mobile')));
      if (!richAlreadyMarked) markDesktopBaiduRich();
      const enabled = !!CONST.curConfig.isBlockEnable;
      let total=0, blockedCount=0;
      for (const node of document.querySelectorAll(this.curSite.MainType)) {
        if (node.hasAttribute('data-ac-baijiahao-result')) continue;
        const heading = node.querySelector(this.curSite.BlockType);
        if (!heading || node.querySelector(this.curSite.MainType)) continue;
        total++;
        if (!node.hasAttribute('data-ac-modern-result')) node.setAttribute('data-ac-modern-result','');
        const host = this.getHost(node);
        const rich = node.hasAttribute('data-ac-rich-result');
        let button = node.querySelector('button.ac-modern-block');
        if (rich && button) { button.remove(); button=null; }
        if (!rich && enabled && host && !button) {
          button = document.createElement('button'); button.type = 'button';
          button.className = 'ac-modern-block'; button.textContent = '⊘ 屏蔽';
          const target = heading.closest('a') || heading;
          if (node.hasAttribute('data-ac-mobile-card')) node.append(button);
          else target.insertAdjacentElement('afterend',button);
          button.addEventListener('click', async e => {
            e.preventDefault(); e.stopPropagation();
            const domain = button.dataset.host;
            if (!domain || button.disabled) return;
            button.disabled = true;
            try {
              const raw = JSON.parse(await acStorage.getValue('ACBlockRules','[]'));
              const rules = Array.isArray(raw) ? raw.filter(x=>typeof x==='string') : [];
              const added = !rules.includes(domain);
              if (added) rules.push(domain);
              await acStorage.setValue('ACBlockRules',JSON.stringify(rules));
              CONST.blockRuleList = rules; this._updateRegListRule(); this.start();
              PageFunc.modernNotify?.('已屏蔽 '+domain, added?'撤销':null, added?async()=>{
                const latest=JSON.parse(await acStorage.getValue('ACBlockRules','[]'));
                const next=(Array.isArray(latest)?latest:[]).filter(rule=>rule!==domain);
                await acStorage.setValue('ACBlockRules',JSON.stringify(next));
                CONST.blockRuleList=next; this._updateRegListRule(); this.start();
                PageFunc.modernNotify?.('已撤销 '+domain+' 的屏蔽规则');
              }:null,10000);
            } catch (err) { console.error('[AC Modern] 屏蔽保存失败',err); button.title = '保存失败，请重试'; PageFunc.modernNotify?.('屏蔽保存失败，请重试'); }
            finally { button.disabled = false; }
          });
        }
        if (button) {
          const hidden = !(enabled && host && CONST.curConfig.isBlockBtnDisplay);
          if (button.hidden !== hidden) button.hidden = hidden;
          if (host && button.dataset.host !== host) { button.dataset.host = host; button.title = '屏蔽 ' + host; button.setAttribute('aria-label','屏蔽 ' + host); }
        }
        const matched = enabled && host && this.regListRule.some(fn => fn(host));
        const blocked = matched && this.revealed.get(node) !== host;
        if (blocked) blockedCount++;
        const mode = blocked ? (CONST.curConfig.isBlockResultDisplay ? 'hidden' : 'collapsed') : '';
        if (mode) {
          if (node.getAttribute('data-ac-modern-blocked') !== mode) node.setAttribute('data-ac-modern-blocked',mode);
        } else if (node.hasAttribute('data-ac-modern-blocked')) node.removeAttribute('data-ac-modern-blocked');
        let reveal = [...node.children].find(x=>x.classList.contains('ac-modern-reveal'));
        if (mode === 'collapsed') {
          if (!reveal) {
            reveal = document.createElement('button'); reveal.type = 'button'; reveal.className = 'ac-modern-reveal';
            reveal.addEventListener('click', e=>{ e.preventDefault(); e.stopPropagation(); this.revealed.set(node,this.getHost(node)); this.start(); });
            node.prepend(reveal);
          }
          const label = '已屏蔽 · ' + host + ' · 点击临时查看';
          if (reveal.textContent !== label) reveal.textContent = label;
          if (reveal.hidden) reveal.hidden = false;
        } else if (reveal && !reveal.hidden) reveal.hidden = true;
      }
      PageFunc.modernStats?.(total, blockedCount);
    }
  }

  const PageFunc = new PageFuncClass()
  const PageBlockFunc = new PageBlockClass()

  // V1.4: self-contained desktop center layout; no Less or external CSS needed.
  // V2.1: scope to Baidu desktop web results. Hide modules reversibly with CSS,
  // including dynamically inserted right-rail descendants, without touching rich organic cards.
  function updateDesktopBaiduFeed() {
    const body = document.body;
    if (!body) return false;
    const params = new URLSearchParams(location.search);
    const homeEnabled = !acMobile && location.hostname === 'www.baidu.com' &&
      location.pathname === '/' && !params.has('wd') && !params.has('word') &&
      CONST.curConfig.desktopBaiduHideFeed !== false;
    if (homeEnabled && !document.querySelector('style.AC-BaiduHomeClean')) {
      MyApi.addStyle(`html body[data-ac-baidu-home-clean] #head > #s_wrap {display:none!important;}
html body[data-ac-baidu-home-clean] [class*="panel-sample_"][class*="panel_"][class*="guide-bub_"] {display:none!important;}
html body[data-ac-baidu-home-clean] #chat-textarea::placeholder {color:transparent!important;opacity:0!important;}`, 'AC-BaiduHomeClean');
    }
    if (body.hasAttribute('data-ac-baidu-home-clean') !== homeEnabled) body.toggleAttribute('data-ac-baidu-home-clean',homeEnabled);
    const enabled = !acMobile && CONST.options.siteName === 'baidu' &&
      CONST.curConfig.desktopBaiduHideFeed !== false &&
      (/^\/(?:[a-zA-Z][a-zA-Z0-9_]*=[^/]+\/)*s\/?$/.test(location.pathname) || !!document.querySelector('#content_left')) &&
      (params.has('wd') || params.has('word') || !!document.querySelector('#content_left')) && params.get('tn') !== 'news';
    if (enabled && !document.querySelector('style.AC-DesktopBaiduFeed')) {
      MyApi.addStyle(`
/* Higher specificity than the wide-screen sidebar restoration rule. */
html body[data-ac-baidu-desktop-clean] #container #content_right,
html body[data-ac-baidu-desktop-clean] #content_right,
html body[data-ac-baidu-desktop-clean] #con-right-bottom,
html body[data-ac-baidu-desktop-clean] #container > [tpl="app/qrcode"],
html body[data-ac-baidu-desktop-clean] #container > .result-molecule[tpl="app/qrcode"],
html body[data-ac-baidu-desktop-clean] .result-molecule[tpl="app/qrcode"],
html body[data-ac-baidu-desktop-clean] [m-name*="app/qrcode"],
html body[data-ac-baidu-desktop-clean] .right-aside-qrcode-accessibility_8B8su,
html body[data-ac-baidu-desktop-clean] #container > [tpl="app/rs"],
html body[data-ac-baidu-desktop-clean] #container > #rs,
html body[data-ac-baidu-desktop-clean] #container > #rs_new,
html body[data-ac-baidu-desktop-clean] #content_left > :is([tpl="recommend_list"],[tpl="recommend_list_san"],[tpl="app/rs"],#rs,#rs_new),
html body[data-ac-baidu-desktop-clean] #content_left > #double > :is([tpl="recommend_list"],[tpl="recommend_list_san"],[tpl="app/rs"],#rs,#rs_new),
html body[data-ac-baidu-desktop-clean] #content_bottom :is([tpl="app/rs"],#rs,#rs_new) {display:none!important;}
`, 'AC-DesktopBaiduFeed');
    }
    if (body.hasAttribute('data-ac-baidu-desktop-clean') !== enabled) body.toggleAttribute('data-ac-baidu-desktop-clean',enabled);
    return enabled;
  }

  function updateDesktopCenter(feedState) {
    const body = document.body;
    if (!body) return;
    const engine = CONST.options.siteName;
    const cfg = CONST.curConfig;
    const hideBaiduFeed = feedState === undefined ? updateDesktopBaiduFeed() : feedState;
    const params = new URLSearchParams(location.search);
    const isSearch = engine === 'google' ? location.pathname === '/search' && params.has('q') && !params.has('tbm') && (!params.has('udm') || ['14','web'].includes(params.get('udm'))) :
      engine === 'bing' ? location.pathname === '/search' && params.has('q') :
      engine === 'baidu' ? (params.has('wd') || params.has('word')) && params.get('tn') !== 'news' :
      engine === 'duck' ? params.has('q') && (!params.has('ia') || params.get('ia') === 'web') && (!params.has('iax') || params.get('iax') === 'web') : false;
    if (acMobile || !isSearch || !cfg.enableCSS || !cfg.adsStyleEnable || Number(cfg.adsStyleMode) !== 2) {
      body.removeAttribute('data-ac-desktop-center');
      body.removeAttribute('data-ac-center-sidebar');
      if (body.style.getPropertyValue('--ac-baidu-result-center')) body.style.removeProperty('--ac-baidu-result-center');
      return;
    }
    // Align the Baidu search field and tab row to the actual result-card column,
    // not to #content_left's wider wrapper. This matters on the fresh desktop layout,
    // where the visible result cards occupy only the left portion of that wrapper.
    if (engine === 'baidu') {
      const resultColumn = document.querySelector(
        '#content_left > .c-container, #content_left > #double > .c-container, #content_left > .result-op, #content_left > #double > .result-op'
      );
      if (resultColumn) {
        const rect = resultColumn.getBoundingClientRect();
        if (rect.width > 0) {
          const center = `${Math.round(rect.left + rect.width / 2)}px`;
          if (body.style.getPropertyValue('--ac-baidu-result-center') !== center) {
            body.style.setProperty('--ac-baidu-result-center', center);
          }
        }
      }
    } else if (body.style.getPropertyValue('--ac-baidu-result-center')) {
      body.style.removeProperty('--ac-baidu-result-center');
    }
    if (!document.querySelector('style.AC-DesktopCenter')) {
      MyApi.addStyle(`
body[data-ac-desktop-center]{--ac-center-width:800px;--ac-center-gap:24px;}
body[data-ac-desktop-center="google"] #cnt,
body[data-ac-desktop-center="google"] #main:has(#center_col),
body[data-ac-desktop-center="google"] #rcnt{box-sizing:border-box!important;display:block!important;width:100%!important;max-width:none!important;min-width:0!important;margin-inline:0!important;padding-inline:0!important;float:none!important;left:auto!important;right:auto!important;transform:none!important;grid-template-columns:none!important;}
body[data-ac-desktop-center="google"] #rcnt{position:relative!important;}
body[data-ac-desktop-center="google"] #center_col,
body[data-ac-desktop-center="google"] #rso:not(#center_col #rso){box-sizing:border-box!important;display:block!important;width:min(var(--ac-center-width),calc(100% - 2 * var(--ac-center-gap)))!important;max-width:none!important;min-width:0!important;margin-inline:auto!important;padding-inline:0!important;float:none!important;position:relative!important;left:auto!important;right:auto!important;transform:none!important;grid-template-columns:none!important;}
body[data-ac-desktop-center="google"] #center_col #search,
body[data-ac-desktop-center="google"] #center_col #rso,
body[data-ac-desktop-center="google"] #center_col #botstuff{box-sizing:border-box!important;display:block!important;width:100%!important;max-width:100%!important;min-width:0!important;margin-inline:0!important;padding-inline:0!important;float:none!important;left:auto!important;right:auto!important;transform:none!important;grid-template-columns:none!important;}
body[data-ac-desktop-center="google"] #rso [data-ac-modern-result],
body[data-ac-desktop-center="google"] #rso > .g,
body[data-ac-desktop-center="google"] #rso > .vt6azd{box-sizing:border-box!important;width:100%!important;max-width:100%!important;min-width:0!important;float:none!important;margin-inline:0!important;}
body[data-ac-desktop-center="google"] #rhs{display:none!important;}
body[data-ac-desktop-center="bing"] #b_content{box-sizing:border-box!important;display:block!important;width:100%!important;max-width:none!important;min-width:0!important;margin-inline:0!important;padding-inline:0!important;float:none!important;left:auto!important;right:auto!important;transform:none!important;grid-template-columns:none!important;}
body[data-ac-desktop-center="bing"] #b_content{position:relative!important;}
body[data-ac-desktop-center="bing"] #b_results{box-sizing:border-box!important;display:block!important;width:min(var(--ac-center-width),calc(100% - 2 * var(--ac-center-gap)))!important;max-width:none!important;min-width:0!important;margin-inline:auto!important;padding-inline:0!important;float:none!important;position:relative!important;left:auto!important;right:auto!important;transform:none!important;grid-template-columns:none!important;}
body[data-ac-desktop-center="bing"] #b_results > li.b_algo,
body[data-ac-desktop-center="bing"] #b_results > li[data-ac-modern-result]{box-sizing:border-box!important;width:100%!important;max-width:100%!important;min-width:0!important;float:none!important;margin-inline:0!important;}
body[data-ac-desktop-center="bing"] #b_context{display:none!important;}
body[data-ac-desktop-center="baidu"] #container,
body[data-ac-desktop-center="baidu"] #container #content:has(#content_left){box-sizing:border-box!important;display:block!important;width:100%!important;max-width:none!important;min-width:0!important;margin-inline:0!important;padding-inline:0!important;float:none!important;left:auto!important;right:auto!important;transform:none!important;grid-template-columns:none!important;}
body[data-ac-desktop-center="baidu"] #container{position:relative!important;}
body[data-ac-desktop-center="baidu"] #content_left{box-sizing:border-box!important;display:block!important;width:min(var(--ac-center-width),calc(100% - 2 * var(--ac-center-gap)))!important;max-width:none!important;min-width:0!important;margin-inline:auto!important;padding-inline:0!important;float:none!important;position:relative!important;left:auto!important;right:auto!important;transform:none!important;grid-template-columns:none!important;}
body[data-ac-desktop-center="baidu"] #content_left > #double{box-sizing:border-box!important;display:block!important;width:100%!important;max-width:100%!important;min-width:0!important;margin-inline:0!important;padding-inline:0!important;float:none!important;left:auto!important;right:auto!important;transform:none!important;grid-template-columns:none!important;}
body[data-ac-desktop-center="baidu"] #content_left > .c-container:not([data-ac-rich-result]),
body[data-ac-desktop-center="baidu"] #content_left > #double > .c-container:not([data-ac-rich-result]){box-sizing:border-box!important;width:100%!important;max-width:100%!important;min-width:0!important;float:none!important;margin-inline:0!important;}
body[data-ac-desktop-center="baidu"] #content_left [data-ac-rich-result]{max-width:100%!important;}
/* Align Baidu's search box and tabs to the visible result-card column. Keep the logo at the left edge. */
body[data-ac-desktop-center="baidu"] #head .s_form.s_form_fresh,
body[data-ac-desktop-center="baidu"] #head .s_form_wrapper{box-sizing:border-box!important;width:100vw!important;max-width:100vw!important;padding:0!important;position:relative!important;}
body[data-ac-desktop-center="baidu"] #head #result_logo{position:absolute!important;left:13px!important;top:0!important;float:none!important;margin:17px 0 0!important;}
body[data-ac-desktop-center="baidu"] #head #main-wrapper{position:absolute!important;left:var(--ac-baidu-result-center,50vw)!important;top:0!important;transform:translateX(-50%)!important;float:none!important;margin:15px 0 8px!important;width:min(748px,calc(100vw - 48px))!important;max-width:calc(100vw - 48px)!important;}
body[data-ac-desktop-center="baidu"] #s_tab{box-sizing:border-box!important;width:100vw!important;max-width:100vw!important;padding-left:0!important;}
/* Keep the normal-flow tab row's height separate from its top padding.
   Baidu uses a 33px content height plus 65–68px header padding.
   Fixed tabs keep their native height/scroll behavior. */
body[data-ac-desktop-center="baidu"] #s_tab:not(.s-tab-fixed){box-sizing:content-box!important;height:auto!important;min-height:36px!important;padding-top:76px!important;padding-bottom:20px!important;}
body[data-ac-desktop-center="baidu"] #s_tab .s_tab_inner.s-old-tag{position:relative!important;left:var(--ac-baidu-result-center,50vw)!important;transform:translateX(-50%)!important;margin-left:0!important;}
/* Native rich cards keep their width, grid, flex and image/text geometry. */
body[data-ac-desktop-center="baidu"] #content_right{display:none!important;}
body[data-ac-desktop-center="duck"] #react-layout .serp__results:has(.react-results--main),
body[data-ac-desktop-center="duck"] #react-layout .serp__results-wrapper:has(.react-results--main),
body[data-ac-desktop-center="duck"] #react-layout .react-results:has(.react-results--main),
body[data-ac-desktop-center="duck"] #react-layout .results--main:has(.react-results--main){box-sizing:border-box!important;display:block!important;width:100%!important;max-width:none!important;min-width:0!important;margin-inline:0!important;padding-inline:0!important;float:none!important;left:auto!important;right:auto!important;transform:none!important;grid-template-columns:none!important;}
body[data-ac-desktop-center="duck"] #react-layout .react-results:has(.react-results--main){position:relative!important;}
body[data-ac-desktop-center="duck"] #react-layout .react-results--main,
body[data-ac-desktop-center="duck"] #links:not(.react-results--main #links){box-sizing:border-box!important;display:block!important;width:min(var(--ac-center-width),calc(100% - 2 * var(--ac-center-gap)))!important;max-width:none!important;min-width:0!important;margin-inline:auto!important;padding-inline:0!important;float:none!important;position:relative!important;left:auto!important;right:auto!important;transform:none!important;grid-template-columns:none!important;}
body[data-ac-desktop-center="duck"] .react-results--main #links{box-sizing:border-box!important;display:block!important;width:100%!important;max-width:100%!important;min-width:0!important;margin-inline:0!important;padding-inline:0!important;float:none!important;left:auto!important;right:auto!important;transform:none!important;grid-template-columns:none!important;}
body[data-ac-desktop-center="duck"] .react-results--main [data-ac-modern-result],
body[data-ac-desktop-center="duck"] #links [data-ac-modern-result]{box-sizing:border-box!important;width:100%!important;max-width:100%!important;min-width:0!important;float:none!important;margin-inline:0!important;}
body[data-ac-desktop-center="duck"] #react-layout .react-results--sidebar,
body[data-ac-desktop-center="duck"] #react-layout .sidebar--right,
body[data-ac-desktop-center="duck"] section[data-testid="sidebar"]{display:none!important;}
/* Current DuckDuckGo React layout: center the mainline column itself, not only its inner list. */
body[data-ac-desktop-center="duck"] #react-layout,
body[data-ac-desktop-center="duck"] #web_content_wrapper{box-sizing:border-box!important;width:100%!important;max-width:none!important;margin-inline:0!important;padding-inline:0!important;}
body[data-ac-desktop-center="duck"] #react-layout > div,
body[data-ac-desktop-center="duck"] #react-layout > div > div{box-sizing:border-box!important;display:block!important;width:100%!important;max-width:none!important;margin-inline:0!important;grid-template-columns:none!important;}
body[data-ac-desktop-center="duck"] #react-layout section[data-testid="mainline"],
body[data-ac-desktop-center="duck"] #react-layout [data-area="mainline"],
body[data-ac-desktop-center="duck"] #react-layout ol.react-results--main,
body[data-ac-desktop-center="duck"] #react-layout #links.results.js-results{box-sizing:border-box!important;display:block!important;width:min(var(--ac-center-width),calc(100% - 2 * var(--ac-center-gap)))!important;max-width:var(--ac-center-width)!important;min-width:0!important;margin-left:auto!important;margin-right:auto!important;float:none!important;position:relative!important;left:auto!important;right:auto!important;transform:none!important;}
body[data-ac-desktop-center="duck"] #react-layout ol.react-results--main > li,
body[data-ac-desktop-center="duck"] #react-layout #links.results.js-results > .result{box-sizing:border-box!important;width:100%!important;max-width:100%!important;margin-inline:0!important;}
@media (max-width:900px){body[data-ac-desktop-center]{--ac-center-gap:16px;}}
@media (min-width:1500px){
body[data-ac-desktop-center="google"][data-ac-center-sidebar="1"] #rhs{display:block!important;box-sizing:border-box!important;position:absolute!important;top:0!important;left:calc(50% + var(--ac-center-width) / 2 + var(--ac-center-gap))!important;right:auto!important;width:min(300px,calc((100% - var(--ac-center-width)) / 2 - 2 * var(--ac-center-gap)))!important;min-width:0!important;max-width:none!important;margin-inline:0!important;float:none!important;transform:none!important;}
body[data-ac-desktop-center="bing"][data-ac-center-sidebar="1"] #b_context{display:block!important;box-sizing:border-box!important;position:absolute!important;top:0!important;left:calc(50% + var(--ac-center-width) / 2 + var(--ac-center-gap))!important;right:auto!important;width:min(300px,calc((100% - var(--ac-center-width)) / 2 - 2 * var(--ac-center-gap)))!important;min-width:0!important;max-width:none!important;margin-inline:0!important;float:none!important;transform:none!important;}
body[data-ac-desktop-center="baidu"][data-ac-center-sidebar="1"] #content_right{display:block!important;box-sizing:border-box!important;position:absolute!important;top:0!important;left:calc(50% + var(--ac-center-width) / 2 + var(--ac-center-gap))!important;right:auto!important;width:min(300px,calc((100% - var(--ac-center-width)) / 2 - 2 * var(--ac-center-gap)))!important;min-width:0!important;max-width:none!important;margin-inline:0!important;float:none!important;transform:none!important;}
}
`, 'AC-DesktopCenter');
    }
    if (body.getAttribute('data-ac-desktop-center') !== engine) body.setAttribute('data-ac-desktop-center', engine);
    const side = cfg.isRightDisplayEnable && !hideBaiduFeed ? '1' : '0';
    if (body.getAttribute('data-ac-center-sidebar') !== side) body.setAttribute('data-ac-center-sidebar', side);
  }

  // V1.3 mobile adapters. Match known individual result containers, not whole result lists.
  const mobileProfiles = {
    google: {cards:'#rso :is(.vt6azd,.g,.MjjYud,.Gx5Zad,.tF2Cxc,.ZINbbc,.Ww4FFb), #main :is(.Gx5Zad,.ZINbbc,.MjjYud,.g,.vt6azd,.tF2Cxc), #search :is(.g,.vt6azd,.MjjYud)', title:'h3, [role="heading"][aria-level="3"], .vvjwJb, .BNeawe.vvjwJb', ads:'#tads,#bottomads,#tadsb,[aria-label="Ads"],[aria-label="广告"],[data-text-ad]'},
    bing: {cards:'#b_results :is(li.b_algo,.b_algo), #b_results > li.b_ans:has(h2 a)', title:'h2, h3', ads:'#b_results .b_ad,#b_results .b_adTop,#b_results .b_adBottom,#b_results > li:has(> .ad_fls)'},
    baidu: {cards:'#results > .c-result.result, #results :is(.result,.c-result,.c-container,.result-op,.c-result-op,[data-tpl],[tpl],[data-log]), #content_left > .c-container, #page-bd :is(.result,.c-result,.result-op,.c-result-op), #results > [data-lid], #results > [data-sid]', title:'h3,h2,.c-title,.c-title-text,[role="heading"], [class*="title-text"], [class*="titleText"]', ads:'#results [data-ad="1"],#results [data-is-ad="1"],#results [data-module="ad"]'},
    duck: {cards:'#react-layout :is([data-testid="result"],article[data-nrn="result"]), #links .result', title:'h2,h3,.result__a', ads:'[data-testid="ad"],#links .result--ad'}
  };
  const mobileCardData = new WeakMap();
  function acMobileURL(value) {
    if (typeof value !== 'string' || !value.trim() || /^[#]/.test(value.trim())) return null;
    try { const u = new URL(value, location.href); return /^https?:$/.test(u.protocol) && !u.username && !u.password ? u : null; } catch { return null; }
  }
  function acMobileIsWrapper(u) {
    if (!u) return false;
    const h=u.hostname, p=u.pathname;
    return (/(^|\.)google\.[a-z.]+$/i.test(h) && p==='/url') ||
      (/(^|\.)bing\.com$/i.test(h) && /^\/(ck|aclick)(\/|$)/.test(p)) ||
      (/(^|\.)baidu\.com$/i.test(h) && /^\/(?:link(?:\/|$)|from(?:[=/]|%3d|$))/i.test(p)) ||
      (/(^|\.)duckduckgo\.com$/i.test(h) && p.startsWith('/l/'));
  }
  function acMobileDirect(node, link) {
    const href=link?.getAttribute('href') || (node.getAttribute('rl-link-href') || node.querySelector('article[rl-link-href]')?.getAttribute('rl-link-href'));
    const u=href ? acMobileURL(href) : null;
    const safeExternal = v => { const a = typeof v==='string' && /^https?:\/\//i.test(v) ? acMobileURL(v) : null; return a && !acMobileIsWrapper(a) ? a : null; };
    if (u && !acMobileIsWrapper(u) && !/(^|\.)baidu\.com$/i.test(u.hostname)) return u;
    let meta = node.getAttribute('mu') || node.getAttribute('data-mu') || link?.getAttribute('data-mdurl');
    if (!meta && node.dataset.log) { try { meta=JSON.parse(node.dataset.log).mu; } catch { try{meta=JSON.parse(node.dataset.log.replace(/'/g,'"')).mu;}catch{} } }
    if (safeExternal(meta)) return safeExternal(meta);
    if (u && !acMobileIsWrapper(u)) return u;
    if (!u) return null;
    let candidate=null;
    if (/(^|\.)google\.[a-z.]+$/i.test(u.hostname)) candidate=u.searchParams.get('q') || u.searchParams.get('url');
    if (/(^|\.)duckduckgo\.com$/i.test(u.hostname)) candidate=u.searchParams.get('uddg');
    if (/(^|\.)bing\.com$/i.test(u.hostname)) { const v=u.searchParams.get('u'); if(v?.startsWith('a1')) {try { const b=v.slice(2).replace(/-/g,'+').replace(/_/g,'/'); candidate=new TextDecoder().decode(Uint8Array.from(atob(b),x=>x.charCodeAt(0))); } catch{}} }
    return safeExternal(candidate);
  }
  function acMobileHost(node) {
    const data=mobileCardData.get(node);
    const u=acMobileDirect(node,data?.link);
    if(u) return u.hostname.toLowerCase().replace(/\.$/,'');
    for (const el of node.querySelectorAll('cite,.c-showurl,.b_attribution,.qLRx3b,.BNeawe.UPmit,.result__url__domain,[data-testid="result-extras-url-link"]')) {
      const m=el.textContent.match(/(?:https?:\/\/)?((?:[\p{L}\d-]+\.)+[\p{L}]{2,63})(?=[:/\s›»|]|$)/u);
      if (m) {const v=acMobileURL('https://'+m[1]); if(v && !acMobileIsWrapper(v)) return v.hostname;}
    }
    return '';
  }
  // Normalize the route delimiter only, preserving encoded path values.
  function baiduSearchPath(path) {
    return /^\/(?:s|baidu|from)\/?$/.test(path) || /^\/(?:[a-zA-Z][a-zA-Z0-9_]*(?:=|%3d)[^/]+\/)+s\/?$/i.test(path);
  }
  function mobileSearchPage(engine) {
    const p=new URLSearchParams(location.search), path=location.pathname;
    if(engine==='google') return path==='/search' && p.has('q') && (!p.has('tbm') || p.get('tbm')==='') && (!p.has('udm') || p.get('udm')==='14');
    if(engine==='bing') return path==='/search' && p.has('q');
    if(engine==='baidu') {
      // Safari WebArchive actual URL: /from=844b/s?word=...
      const searchPath=baiduSearchPath(path);
      const results=document.querySelector('#results,#content_left,#page-bd .c-result');
      return searchPath && (p.has('wd')||p.has('word')||p.has('q')||!!results) && !/news|image|video/i.test(p.get('tn')||'');
    }
    return engine==='duck' && p.has('q') && (!p.has('ia') || p.get('ia')==='web') && !p.has('iax');
  }
  // V1.6: conservative mobile Baidu rules. Hide complete identified ad units,
  // not every result which happens to mention advertising in its text.
  const baiduMobileRoots = '#results,#content_left,#page-bd';
  const baiduMobileUnit = '.result,.c-result,.result-op,.c-result-op,.c-container,[data-tpl],[tpl],[data-lid]';
  const baiduMobileAdMarker = '[data-ad="1"],[data-is-ad="1"],[data-module="ad"],[data-tuiguang="1"],.ec-tuiguang,.ec_tuiguang,.ecom-result,.EC_result,.cos-pc-ad-container,[tpl="feed-ad"],[data-tpl="feed-ad"],[tpl="sp_hot_sale"],[tpl="b2b_prod"],[data-lp][data-placeid]';
  const baiduMobilePromo = '.box-navigator-new-root,.na-like-container,.res_top_banner,[class*="open-app-banner"],[class*="app-download-banner"],[class*="app-open-banner"],[class*="callapp-banner"],[class*="app-promo"],[class*="download-bar"],[class*="download-banner"]';
  function baiduMobileAdUnits(cfg) {
    const found=new Set();
    const rootOf=e=>e.closest(baiduMobileRoots);
    const unit=e=>{const r=rootOf(e);if(!r)return null;let x=e.closest(baiduMobileUnit);if(!x||x===r||!r.contains(x))return null;
      // Some badges live in nested presentation wrappers. Prefer the enclosing single result.
      for(let parent=x.parentElement;parent&&parent!==r;parent=parent.parentElement){if(parent.matches('.result,.c-result,.result-op,.c-result-op') && ![...parent.querySelectorAll('.result,.c-result,.result-op,.c-result-op')].some(n=>!n.contains(x)&&!x.contains(n)))x=parent;}
      return x;};
    if(cfg.isAdsEnable){
      // Real Baidu auction ad wrapper: direct #results children beginning ec_r_.
      for(const e of document.querySelectorAll('#results > div[class^="ec_r_"],#results > div[class*=" ec_r_"]'))found.add(e);
      for(const e of document.querySelectorAll(baiduMobileAdMarker)){const n=unit(e);if(n)found.add(n);}
      for(const r of document.querySelectorAll(baiduMobileRoots))for(const e of r.querySelectorAll('span,a,small,div[role="note"],div[class*="label"],div[class*="tag"]')){
        if(e.childElementCount>2 || e.textContent.length>12 || !/^(广告|推广|赞助|商业推广|广告推广|Sponsored|Ad)$/i.test(e.textContent.trim()))continue;
        if(e.closest('h1,h2,h3,h4,p,[role="heading"],.c-title,.c-title-text,.c-abstract,[class*="abstract"],[class*="snippet"]'))continue;
        const n=unit(e);if(n)found.add(n);
      }
      for(const e of document.querySelectorAll(baiduMobilePromo))if(!e.closest('h1,h2,h3'))found.add(e);
      // Unknown floating promotion containers: require both a fixed/sticky position and an explicit App CTA.
      for(const e of document.querySelectorAll('a,button,[role="button"]')){
        if(e.textContent.length>24||!/^(打开|下载|使用|立即打开|立即下载|前往|去)\s*百度\s*(APP|App|app|客户端)|^(打开APP|立即打开APP|下载APP|马上观看)$/.test(e.textContent.trim()))continue;
        for(let n=e.parentElement,i=0;n&&n!==document.body&&i<5;n=n.parentElement,i++){
          const pos=getComputedStyle(n).position;
          if((pos==='fixed'||pos==='sticky')&&!n.matches('header,nav,form,#results,#page-bd,#content_left')&&!n.querySelector('input[type="search"],input[name="wd"],input[name="word"]')&&n.textContent.length<450&&(!/^(马上观看)$/.test(e.textContent.trim())||/追.{0,2}剧|短剧|免费看|百度|APP|App/.test(n.textContent))){found.add(n);break;}
        }
      }
    }
    // These modules are not ads: keep independent settings and never hide whole
    // organic results merely because they contain an embedded recommendation.
    if(cfg.mobileBaiduHideRecommendations){
      for(const e of document.querySelectorAll('#results > [tpl="recommend_list_san"],#results > [data-tpl="recommend_list_san"],#results > #results-after,#results .c-atom-afterclick-recomm-wrap'))found.add(e);
    }
    if(cfg.mobileBaiduHideMedia){
      for(const e of document.querySelectorAll('#results > [tpl="vid_recommend"],#results > [tpl="note_lead"],#results > [data-tpl="vid_recommend"],#results > [data-tpl="note_lead"],#results > [tpl="sg_kg_entity_san"] .cosd-video-scroll'))found.add(e);
    }
    if(cfg.mobileBaiduHideAI){
      for(const r of document.querySelectorAll(baiduMobileRoots))for(const e of r.querySelectorAll('[tpl],[data-tpl],[class*="ai-summary"],[class*="ai-answer"],h2,h3,span')){
        const t=(e.getAttribute('tpl')||e.getAttribute('data-tpl')||'');
        if(/^(ai_summary|ai_answer|ai_search|aigc_answer|aigc_summary)$/i.test(t)||e.matches('[class*="ai-summary"],[class*="ai-answer"]')||(/^(百度AI[+＋✦]?|百度 AI[+＋✦]?|AI 摘要)$/i.test(e.textContent.trim())&&e.textContent.length<16)){const n=unit(e);if(n)found.add(n);}
      }
    }
    return new Set([...found].filter(n=>![...found].some(p=>p!==n&&p.contains(n))));
  }
  // V1.8: mobile Baidu incremental pager. Use only the site's actual next link;
  // do not execute scripts from fetched documents or replace the current page.
  function bindMobileBaiduPager(schedule) {
    const rootSelector='#results,#content_left';
    const unitSelector='.result,.c-result,.result-op,.c-result-op,.c-container,[tpl],[data-tpl],div[class^="ec_r_"],div[class*=" ec_r_"]';
    const query=u=>u.searchParams.get('word')??u.searchParams.get('wd')??u.searchParams.get('q')??'';
    const offset=u=>Number(u.searchParams.get('pn')||0);
    const valid=u=>u && /^https?:$/.test(u.protocol) && /^(www|m|mc|www1|ipv6)\.baidu\.com$|^baidu\.com$/i.test(u.hostname) && !u.username && !u.password && baiduSearchPath(u.pathname) && /\/s\/?$/.test(u.pathname) && Number.isSafeInteger(offset(u)) && offset(u)>=0;
    const urlOf=(raw,base)=>{try{return new URL(raw,base)}catch{return null}};
    function nextLink(doc,base,min){
      const candidates=doc.querySelectorAll('#page-controller a.new-nextpage-only[href],#page-controller a.new-nextpage[href],#page-controller a[href],#page a.n[href],a[rel="next"][href]');
      return [...candidates].map(a=>({a,u:urlOf(a.getAttribute('href'),base)})).filter(({a,u})=>valid(u)&&query(u)===query(new URL(base))&&offset(u)>min&&(a.matches('.new-nextpage-only,.new-nextpage,[rel="next"]')||/下一页|next/i.test(a.textContent+' '+(a.getAttribute('aria-label')||'')+' '+(a.parentElement?.textContent||'')))).sort((a,b)=>offset(a.u)-offset(b.u))[0]||null;
    }
    function fingerprint(n){
      const raw=n.querySelector('[data-click-info]')?.getAttribute('data-click-info');
      try{const k=JSON.parse(raw||'{}').clk_info?.urlsign;if(k)return 'sign:'+k}catch{}
      const heading=n.querySelector('h3,h2,.c-title,.c-title-text');
      const title=(heading?.textContent||'').replace(/\s+/g,'').slice(0,180);
      return title?'title:'+title:'';
    }
    function clean(node,base){
      const clone=node.cloneNode(true);
      clone.querySelectorAll('script,style,link,iframe,object,embed,base,meta,form,template,svg,video,audio').forEach(x=>x.remove());
      for(const n of [clone,...clone.querySelectorAll('*')]){
        for(const attr of [...n.attributes]){
          if(/^on/i.test(attr.name)||/^(srcdoc|srcset|ping|autoplay|autofocus)$/i.test(attr.name))n.removeAttribute(attr.name);
          else if(/^(href|src|rl-link-href|data-src|data-mdurl|mu|data-mu)$/i.test(attr.name)&&attr.value){
            const u=urlOf(attr.value,base);if(u&&/^https?:$/.test(u.protocol))n.setAttribute(attr.name,u.href);else n.removeAttribute(attr.name);
          }
        }
        if(n.id&&document.getElementById(n.id))n.removeAttribute('id');
      }
      clone.setAttribute('data-ac-paged','');
      // Baidu's mobile cards often use JS-managed article links instead of anchors.
      // Add a real title link to imported cards without relying on remote scripts.
      for(const article of clone.querySelectorAll('article[rl-link-href]')){
        const heading=article.querySelector('h3,h2,.c-title');
        if(!heading||heading.querySelector('a[href]')||heading.closest('a[href]'))continue;
        const direct=CONST.curConfig.isRedirectEnable?acMobileDirect(clone,null):null, target=direct||urlOf(article.getAttribute('rl-link-href'),base);
        if(!target||!/^https?:$/.test(target.protocol))continue;
        const a=clone.ownerDocument.createElement('a');a.href=target.href;a.textContent=heading.textContent.trim();
        if(a.textContent)heading.replaceChildren(a);
      }
      return document.importNode(clone,true);
    }
    async function request(u){
      const fetchPage=async target=>{const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),12000);try{const r=await fetch(target.href,{credentials:'same-origin',signal:controller.signal});if(!r.ok)throw Error('HTTP '+r.status);return {html:await r.text(),url:r.url||target.href};}finally{clearTimeout(timeout)}};
      if(u.origin===location.origin){try{return await fetchPage(u)}catch{/* try the manager request as fallback */}}
      // Cross-origin www -> m links need manager privileges. Fall back to the
      // same search path on the current Baidu host if the manager rejects it.
      try{return await new Promise((resolve,reject)=>{
        let done=false;const finish=(fn,value)=>{if(done)return;done=true;clearTimeout(timer);fn(value)};
        const timer=setTimeout(()=>finish(reject,Error('请求超时')),12000);
        const success=r=>{if(!r||r.status<200||r.status>=300||typeof r.responseText!=='string')finish(reject,Error('跨域请求失败'));else finish(resolve,{html:r.responseText,url:r.finalUrl||r.finalURL||u.href})};
        const failure=()=>finish(reject,Error('跨域请求失败'));
        try{const ret=acRequest({method:'GET',url:u.href,timeout:10000,onload:success,onerror:failure,ontimeout:failure,onabort:failure});if(ret&&typeof ret.then==='function')ret.then(r=>{if(r&&typeof r.responseText==='string')success(r)},failure)}catch{failure()}
      })}catch(e){if(u.origin===location.origin)throw e;const alias=new URL(u.href);alias.protocol=location.protocol;alias.host=location.host;return fetchPage(alias)}
    }
    let root=null, pageKey='', loaded=0, lastOffset=0, busy=false, failed=false, ended=false, next=null, previousY=window.scrollY, queued=false;
    let control=null, status=null, button=null, keys=new Set();
    const setState=(text,enabled)=>{if(status&&status.textContent!==text)status.textContent=text;if(button){button.hidden=!enabled;button.style.display=enabled?'block':'none'}};
    function init(){
      const current=new URL(location.href), currentRoot=document.querySelector(rootSelector), key=current.href;
      if(!CONST.curConfig.isAutopage||!mobileSearchPage('baidu')||!currentRoot){control?.remove();control=null;return false}
      if(root!==currentRoot||key!==pageKey){control?.remove();control=null;root=currentRoot;pageKey=key;loaded=0;lastOffset=offset(current);busy=false;failed=false;ended=false;next=null;keys=new Set([...root.children].filter(n=>n.matches(unitSelector)).map(fingerprint).filter(Boolean));}
      if(!next&&!ended)next=nextLink(document,current.href,lastOffset);
      if(!next&&!ended)return false;
      if(!control?.isConnected){
        control=document.createElement('div');control.id='ac-mobile-pager';control.style.cssText='text-align:center;padding:16px 12px;color:inherit;font:13px/1.6 system-ui,sans-serif;';
        status=document.createElement('span');status.setAttribute('role','status');status.setAttribute('aria-live','polite');
        button=document.createElement('button');button.type='button';button.textContent='加载下一页';button.style.cssText='display:block;margin:8px auto 0;padding:10px 18px;min-height:44px;border:1px solid #aeb8c8;border-radius:12px;background:transparent;color:inherit;font:inherit;';button.addEventListener('click',()=>load(true));control.append(status,button);root.after(control);
        setState(ended?'已到最后一页':'继续下滑，自动加载下一页',!ended);
      }
      return true;
    }
    async function load(manual=false){
      if(!init()||busy||ended||!next||(!manual&&failed))return;
      const target=next.u, localRoot=root, localKey=pageKey;busy=true;failed=false;setState('正在加载下一页…',false);
      try{
        const response=await request(target);
        if(localRoot!==document.querySelector(rootSelector)||localKey!==location.href)return;
        const final=urlOf(response.url,target.href);
        if(!valid(final)||query(final)!==query(target)||offset(final)!==offset(target))throw Error('下一页地址异常');
        const doc=new DOMParser().parseFromString(response.html,'text/html'), source=doc.querySelector(rootSelector);
        if(!source)throw Error('没有找到搜索结果');
        const nodes=[...source.children].filter(n=>n.matches(unitSelector));
        const fresh=[], newKeys=new Set();
        for(const node of nodes){const key=fingerprint(node);if(key&&(keys.has(key)||newKeys.has(key)))continue;if(key)newKeys.add(key);fresh.push(clean(node,final.href));}
        // Do not advance on a CAPTCHA, repeated first page or empty response.
        if(!fresh.some(n=>!n.matches('div[class^="ec_r_"],div[class*=" ec_r_"]')&&n.querySelector('h3,h2,.c-title,article[rl-link-href]')))throw Error('没有新的有效结果');
        const marker=document.createElement('div');marker.className='ac-mobile-page-divider';marker.textContent='第 '+(Math.floor(offset(target)/10)+1)+' 页';marker.style.cssText='text-align:center;font:12px/2 system-ui,sans-serif;opacity:.65;padding:8px 0;';
        const fragment=document.createDocumentFragment();fragment.append(marker,...fresh);root.insertBefore(fragment,root.querySelector(':scope > #results-after'));
        for(const k of newKeys)keys.add(k);loaded++;lastOffset=offset(target);const following=nextLink(doc,final.href,lastOffset);
        const native=nextLink(document,localKey,-1)?.a;
        if(native&&following){native.href=following.u.href;native.removeAttribute('data-ivk');}
        if(native&&!following){const controller=native.closest('#page-controller');if(controller){controller.hidden=true;controller.style.setProperty('display','none','important');}}
        next=following;ended=!following;button.textContent='加载下一页';setState(ended?'已到最后一页':'已追加 '+loaded+' 页 · 继续下滑加载',!ended);schedule();
      }catch(e){if(localKey===location.href&&localRoot===document.querySelector(rootSelector)){failed=true;button.textContent='重试加载';setState('加载失败，可重试或使用百度原生下一页',true);console.debug('[搜索净化] 自动翻页:',e);}}
      finally{if(localKey===pageKey&&localRoot===root)busy=false;}
    }
    window.addEventListener('scroll',()=>{const y=window.scrollY,down=y>previousY;previousY=y;if(!down||queued)return;queued=true;requestAnimationFrame(()=>{queued=false;if(!init()||busy||failed||ended||document.hidden)return;const r=control.getBoundingClientRect();if(r.top<=window.innerHeight+350&&(r.bottom>=-100||document.documentElement.scrollHeight-window.scrollY-window.innerHeight<100))load();});},{passive:true});
    return init;
  }

  // V2.4.5: Google mobile pager. Keep the original navigation available;
  // follow only verified same-origin web-search links or native More results controls.
  function bindMobileWebPager(schedule,engine='google') {
    const isBing=engine==='bing', brand=isBing?'Bing':'Google', pagerId='ac-mobile-'+engine+'-pager';
    const profile=mobileProfiles[engine];
    const cardSelector=isBing?'li.b_algo,.b_algo,li.b_ans:has(h2 a)': '.vt6azd,.g,.MjjYud,.Gx5Zad,.tF2Cxc,.ZINbbc,.Ww4FFb';
    const rootOf=doc=>isBing?doc.querySelector('#b_results'):(doc.querySelector('#rso')||doc.querySelector('#search')||doc.querySelector('#main'));
    const urlOf=(raw,base)=>{try{return raw?new URL(raw,base):null}catch{return null}};
    const offset=u=>Number(u?.searchParams.get(isBing?'first':'start')||(isBing?1:0));
    const valid=(u,base)=>!!u&&u.origin===base.origin&&!u.username&&!u.password&&u.pathname==='/search'&&u.searchParams.get('q')===base.searchParams.get('q')&&(isBing?(!u.searchParams.has('scope')||u.searchParams.get('scope')==='web'):(!u.searchParams.get('tbm')&&(!u.searchParams.has('udm')||u.searchParams.get('udm')==='14')))&&Number.isSafeInteger(offset(u))&&offset(u)>=(isBing?1:0);
    const moreLabel=/^(?:more (?:search )?results|see more (?:search )?results|show more (?:search )?results|load more (?:search )?results|next(?: page)?|更多(?:搜索)?结果|显示更多(?:搜索)?结果|查看更多(?:搜索)?结果|加载更多(?:搜索)?结果|下一页|下一頁|更多結果|顯示更多結果|查看更多結果|次へ|もっと見る|その他の検索結果)$/i;
    const label=n=>(n.getAttribute('aria-label')||n.textContent||'').trim().replace(/\s+/g,' ');
    const isMore=n=>moreLabel.test(label(n))||(isBing&&/^(更多|查看更多|下一页结果)$/i.test(label(n)));
    const controls='a[href],button,[role="button"],g-more-link';
    const navScope=isBing?'#b_results > .b_pag,#b_PagAboveFooter,.b_pag,.sb_pag,[role="navigation"]':'#botstuff,#foot,#bres,#navcnt,#navbar,#nav,#pnnext,#smb,[role="navigation"]';
    const nextSelector=isBing?'a.sb_pagN,a.sb_halfnext,a.sb_fullnpl,[rel="next"]':'#pnnext,[rel="next"]';
    const isNativeScope=n=>!isBing||!!n.closest(navScope)||n.matches('.sb_pagN,.sb_halfnext,.sb_fullnpl')||(/^(?:more (?:search )?results|load more (?:search )?results|show more (?:search )?results|see more (?:search )?results|更多(?:搜索)?结果|加载更多(?:搜索)?结果|查看更多(?:搜索)?结果|顯示更多結果|更多結果)$/i.test(label(n))&&!!n.closest('#b_content,#b_results,#b_footer'));
    function nextLink(doc,base,min){
      const b=new URL(base), candidates=new Map();
      for(const n of doc.querySelectorAll(controls)){
        if(n.closest(cardSelector)||n.closest('#'+pagerId))continue;
        const explicit=n.matches(nextSelector)||(isMore(n)&&isNativeScope(n));
        if(!explicit&&!n.closest(navScope))continue;
        if(!explicit&&!/^\d+$/.test(label(n)))continue;
        const u=urlOf(n.getAttribute('href')||n.getAttribute('data-url')||n.getAttribute('data-href'),base);
        if(valid(u,b)&&offset(u)>min)candidates.set(u.href,{node:n,url:u});
      }
      return [...candidates.values()].sort((a,b)=>offset(a.url)-offset(b.url))[0]||null;
    }
    function nativeMore(doc){
      for(const n of doc.querySelectorAll('button,[role="button"],a[href],g-more-link')){
        if(n.closest(cardSelector)||n.closest('#'+pagerId)||!isNativeScope(n)||!(isMore(n)||(isBing&&n.matches(nextSelector)))||n.disabled||n.getAttribute('aria-disabled')==='true'||n.getAttribute('aria-hidden')==='true'||!n.getClientRects().length)continue;
        // Do not automatically activate arbitrary links or consent/verification controls.
        const href=n.getAttribute('href');if(href&&href!=='#'&&!href.startsWith('#')&&!/^javascript:void\(0\);?$/i.test(href))continue;
        return n;
      }
      return null;
    }
    function cards(root){
      const result=[];
      if(!root)return result;
      if(isBing){
        for(const n of root.children){
          if(!n.matches('li.b_algo,li.b_ans:has(h2 a),.b_algo')||n.matches(profile.ads)||n.querySelector('.b_ad,.ad_fls'))continue;
          const h=n.querySelector(profile.title), a=h?.querySelector('a[href]')||h?.closest('a[href]');
          if(h&&a&&n.contains(a))result.push({node:n,heading:h,link:a});
        }
        return result;
      }
      const selected=new Set();
      for(const h of root.querySelectorAll(profile.title)){
        if(h.closest(profile.ads))continue;
        const a=h.closest('a[href]')||h.querySelector('a[href]');
        if(!a||!root.contains(a))continue;
        let n=h.closest(cardSelector);
        if(!n||n===root||!root.contains(n)||!n.contains(a))continue;
        for(let p=n.parentElement;p&&p!==root;p=p.parentElement){
          if(!p.matches(cardSelector))continue;
          if(p.querySelectorAll(profile.title).length!==1)break;
          n=p;
        }
        if(!selected.has(n)){selected.add(n);result.push({node:n,heading:h,link:a});}
      }
      return result;
    }
    function fingerprint(c,base){
      let u=urlOf(c.link.getAttribute('href'),base);
      if(u&&u.pathname==='/url'&&u.origin===new URL(base).origin)u=urlOf(u.searchParams.get('q')||u.searchParams.get('url'),base);
      if(isBing&&u&&/(^|\.)bing\.com$/i.test(u.hostname)&&/^\/(ck|aclick)(\/|$)/.test(u.pathname)){
        const v=u.searchParams.get('u');if(v?.startsWith('a1'))try{const direct=urlOf(new TextDecoder().decode(Uint8Array.from(atob(v.slice(2).replace(/-/g,'+').replace(/_/g,'/')),x=>x.charCodeAt(0))),base);if(direct&&/^https?:$/.test(direct.protocol))u=direct;}catch{}
      }
      if(!u||!/^https?:$/.test(u.protocol))return '';
      u.hash='';return u.href+'\n'+c.heading.textContent.trim().replace(/\s+/g,' ');
    }
    function clean(node,base){
      const copy=node.cloneNode(true);
      copy.querySelectorAll('script,style,link,iframe,object,embed,base,meta,form,template,svg,video,audio,noscript').forEach(n=>n.remove());
      for(const n of [copy,...copy.querySelectorAll('*')]){
        for(const a of [...n.attributes]){
          if(/^on/i.test(a.name)||/^(srcdoc|srcset|ping|autoplay|autofocus|style|is|jsaction|jscontroller|jsmodel)$/i.test(a.name))n.removeAttribute(a.name);
          else if(/^(href|src|data-src|data-mdurl)$/i.test(a.name)){
            const u=urlOf(a.value,base);if(u&&/^https?:$/.test(u.protocol)&&!u.username&&!u.password)n.setAttribute(a.name,u.href);else n.removeAttribute(a.name);
          }
        }
        if(n.id)n.removeAttribute('id');
        if(n.tagName==='IMG'&&!n.getAttribute('src')&&n.getAttribute('data-src'))n.setAttribute('src',n.getAttribute('data-src'));
      }
      copy.setAttribute('data-ac-paged','');return document.importNode(copy,true);
    }
    let state=null,control=null,status=null,button=null,previousY=window.scrollY,queued=false;
    const setStatus=(text,show=true,retry=false)=>{if(status&&status.textContent!==text)status.textContent=text;if(button){if(button.hidden===show)button.hidden=!show;const t=retry?'重试加载':'加载下一页';if(button.textContent!==t)button.textContent=t;}};
    function reset(){if(state?.abort)state.abort.abort();if(state?.timer)clearTimeout(state.timer);control?.remove();control=status=button=null;state=null;}
    function init(){
      const root=rootOf(document),key=location.href;
      if(!CONST.curConfig.isAutopage||!mobileSearchPage(engine)||!root){reset();return false;}
      if(!state||state.root!==root||state.key!==key){reset();state={root,key,last:offset(new URL(key)),loaded:0,next:null,native:null,busy:false,failed:false,ended:false,keys:new Set()};}
      const s=state;
      if(s.nativePending){
        const current=cards(root).map(c=>fingerprint(c,key)).filter(Boolean);
        if(current.some(k=>!s.keys.has(k))){current.forEach(k=>s.keys.add(k));clearTimeout(s.timer);s.timer=null;s.nativePending=false;s.busy=false;s.loaded++;s.next=null;s.native=null;setStatus('已追加 '+s.loaded+' 页 · 继续下滑加载');}
      }
      if(!s.busy&&!s.ended&&!s.next){s.next=nextLink(document,key,s.last);s.native=s.next?null:nativeMore(document);}
      if(!s.next&&!s.native&&!s.busy&&!s.ended){control?.remove();control=status=button=null;return false;}
      if(!control?.isConnected){
        control=document.createElement('div');control.id=pagerId;control.style.cssText='text-align:center;padding:16px 12px;color:inherit;font:13px/1.6 system-ui,sans-serif';
        status=document.createElement('span');status.setAttribute('role','status');status.setAttribute('aria-live','polite');
        button=document.createElement('button');button.type='button';button.style.cssText='display:block;margin:8px auto 0;padding:10px 18px;min-height:44px;border:1px solid #aeb8c8;border-radius:12px;background:transparent;color:inherit;font:inherit';
        // Explicit hidden rule is needed because Google styles some buttons with display:block.
        button.style.removeProperty('display');button.addEventListener('click',()=>load(true));control.append(status,button);root.after(control);
        setStatus(s.ended?'已到最后一页':s.failed?'加载失败，可重试或使用 '+brand+' 原生翻页':'继续下滑，自动加载下一页',!s.ended&&!s.busy,s.failed);
      }
      return true;
    }
    async function load(manual=false){
      if(document.hidden||!init()||state.busy||state.ended||(!manual&&state.failed))return;
      const s=state;
      const next=s.next;
      s.failed=false;s.busy=true;
      cards(s.root).forEach(c=>{const k=fingerprint(c,s.key);if(k)s.keys.add(k);});
      setStatus('正在加载下一页…',false);
      if(!next){
        const n=s.native;
        if(!n?.isConnected){s.busy=false;s.native=null;return;}
        s.nativePending=true;
        s.timer=setTimeout(()=>{if(state!==s)return;s.nativePending=false;s.busy=false;s.failed=true;setStatus('原生加载未返回新结果，可重试或直接使用 '+brand+' 翻页',true,true);},12000);
        try{n.click();}catch{clearTimeout(s.timer);s.nativePending=false;s.busy=false;s.failed=true;setStatus('无法触发原生加载，请直接使用 '+brand+' 翻页',true,true);}
        schedule();return;
      }
      const target=next.url,controller=new AbortController();s.abort=controller;
      const timeout=setTimeout(()=>controller.abort(),12000);
      try{
        const response=await fetch(target.href,{credentials:'same-origin',signal:controller.signal});
        if(!response.ok)throw Error('HTTP '+response.status);
        const final=urlOf(response.url||target.href,target.href);
        if(!valid(final,new URL(s.key))||offset(final)!==offset(target))throw Error('下一页地址异常');
        const doc=new DOMParser().parseFromString(await response.text(),'text/html');
        if(state!==s||s.key!==location.href||s.root!==rootOf(document)||!CONST.curConfig.isAutopage)return;
        const fresh=[],newKeys=new Set();
        for(const c of cards(rootOf(doc))){const k=fingerprint(c,final.href);if(!k||s.keys.has(k)||newKeys.has(k))continue;newKeys.add(k);fresh.push(clean(c.node,final.href));}
        if(!fresh.length)throw Error('没有新的有效结果');
        const fragment=document.createDocumentFragment();const marker=document.createElement(isBing&&s.root.matches('ol,ul')?'li':'div');marker.className='ac-mobile-page-divider';marker.textContent='已加载下一页';marker.style.cssText='text-align:center;font:12px/2 system-ui,sans-serif;opacity:.65;padding:8px 0';fragment.append(marker,...fresh);if(isBing)s.root.insertBefore(fragment,s.root.querySelector(':scope > .b_pag'));else s.root.append(fragment);
        newKeys.forEach(k=>s.keys.add(k));s.loaded++;s.last=offset(target);s.next=nextLink(doc,final.href,s.last);s.native=null;s.ended=!s.next;
        setStatus(s.ended?'已追加 '+s.loaded+' 页 · 无更多可识别页面':'已追加 '+s.loaded+' 页 · 继续下滑加载',!s.ended);schedule();
      }catch(e){if(state===s){s.failed=true;setStatus('加载失败，可重试或使用 '+brand+' 原生翻页',true,true);console.debug('[搜索净化] '+brand+' 自动翻页:',e);}}
      finally{clearTimeout(timeout);if(state===s){s.busy=false;s.abort=null;}}
    }
    window.addEventListener('scroll',()=>{const y=window.scrollY,down=y>previousY;previousY=y;if(!down||queued||document.hidden)return;queued=true;requestAnimationFrame(()=>{queued=false;if(!init()||state.busy||state.failed||state.ended)return;const r=control.getBoundingClientRect();if(r.top<=window.innerHeight+350&&(r.bottom>=-100||document.documentElement.scrollHeight-y-window.innerHeight<100))load();});},{passive:true});
    return init;
  }

  function startMobile() {
    const engine=CONST.options.siteName, profile=mobileProfiles[engine];
    // Reversible inline fallback for managers/pages where an injected stylesheet is overridden.
    const inlineOriginal=new WeakMap(), managedAds=new Set(), managedCards=new Set();
    function enforce(n,props){let saved=inlineOriginal.get(n);if(!saved){saved=new Map();inlineOriginal.set(n,saved);}for(const [k,v] of Object.entries(props)){if(!saved.has(k))saved.set(k,[n.style.getPropertyValue(k),n.style.getPropertyPriority(k)]);if(n.style.getPropertyValue(k)!==v||n.style.getPropertyPriority(k)!=='important')n.style.setProperty(k,v,'important');}}
    function restore(n){const saved=inlineOriginal.get(n);if(!saved)return;for(const [k,[v,p]] of saved){if(v)n.style.setProperty(k,v,p);else n.style.removeProperty(k);}inlineOriginal.delete(n);}
    const run = () => {
      if (!document.body) return;
      // Mobile home is intentionally handled before the search-results-only early return.
      const homeParams = new URLSearchParams(location.search);
      const cleanBaiduHome = engine === 'baidu' && /^(?:www\.|m\.|mc\.|www1\.|ipv6\.)?baidu\.com$/i.test(location.hostname) &&
        location.pathname === '/' && !['wd','word','q'].some(k=>homeParams.has(k)) &&
        CONST.curConfig.mobileBaiduHideRecommendations !== false;
      if (document.body.hasAttribute('data-ac-mobile-baidu-home-clean') !== cleanBaiduHome)
        document.body.toggleAttribute('data-ac-mobile-baidu-home-clean', cleanBaiduHome);
      if (!mobileSearchPage(engine)) {
        document.body.removeAttribute('data-ac-hide-baijiahao');
        document.querySelectorAll('[data-ac-baijiahao-result]').forEach(n=>n.removeAttribute('data-ac-baijiahao-result'));
        document.body.classList.remove('ac-mobile','ac-mobile-dark','ac-modern-theme');
        for (const n of document.querySelectorAll('[data-ac-mobile-card]')) cleanup(n);
        for(const n of managedAds){restore(n);n.removeAttribute('data-ac-mobile-ad');}managedAds.clear();
        const ui=document.getElementById('ac-modern-ui'); if(ui) ui.hidden=true;
        return;
      }
      document.body.classList.add('ac-mobile');
      document.body.classList.toggle('ac-mobile-dark',!!CONST.curConfig.isDarkModeEnable);
      document.body.classList.toggle('ac-modern-theme',!!CONST.curConfig.modernStyleEnable);
      const hideBaijiahao = engine === 'baidu' && CONST.curConfig.baiduHideBaijiahao !== false;
      document.body.toggleAttribute('data-ac-hide-baijiahao', hideBaijiahao);
      const ads=engine==='baidu'?baiduMobileAdUnits(CONST.curConfig):new Set(CONST.curConfig.isAdsEnable?document.querySelectorAll(profile.ads):[]);
      for(const n of managedAds)if(!ads.has(n)){restore(n);n.removeAttribute('data-ac-mobile-ad');managedAds.delete(n);}
      for(const n of ads){if(managedCards.has(n)){restore(n);managedCards.delete(n);}if(!n.hasAttribute('data-ac-mobile-ad'))n.setAttribute('data-ac-mobile-ad','');enforce(n,{display:'none'});managedAds.add(n);}
      const found=new Map();
      for(const node of document.querySelectorAll(profile.cards)) {
        if(node.closest('[data-ac-mobile-ad]')) continue;
        // Baidu templates sometimes have a tappable article or plain title, not an anchor.
        const heading=[...node.querySelectorAll(profile.title)].find(h=>!h.closest('[data-ac-mobile-ad]')) || null;
        if(!heading){if(engine==='baidu' && node.matches('.result,.c-result,.result-op,.c-result-op') && node.textContent.trim().length>15 && !node.querySelector('.result,.c-result,.result-op,.c-result-op'))found.set(node,{heading:null,link:null});continue;}
        let link=heading.closest('a[href]') || heading.querySelector('a[href]') || [...node.querySelectorAll('a[href]')].find(a=>a.querySelector('h3,h2,.c-title,.vvjwJb'));
        if(link && (!node.contains(link)||!acMobileURL(link.getAttribute('href'))))link=null;
        if(!link && engine!=='baidu')continue;
        if(engine==='baidu' && !node.matches('.result,.c-result,.result-op,.c-result-op,.c-container') && !node.parentElement?.matches(baiduMobileRoots) && !node.querySelector('article[rl-link-href]'))continue;
        found.set(node,{heading,link});
      }
      // Prefer the outermost wrapper of the same single result; never a wrapper containing different titles.
      const candidates = [...found];
      const nested = new Map();
      for (const [node] of candidates) {
        for (let parent = node.parentElement; parent; parent = parent.parentElement) {
          if (!found.has(parent)) continue;
          if (!nested.has(parent)) nested.set(parent, []);
          nested.get(parent).push(node);
        }
      }
      for (const [node,d] of candidates) {
        if ((nested.get(node) || []).some(other => found.has(other) && found.get(other).heading !== d.heading)) {found.delete(node); continue;}
        for (let parent = node.parentElement; parent; parent = parent.parentElement) {
          if (found.has(parent) && found.get(parent).heading === d.heading) {found.delete(node); break;}
        }
      }
      const hiddenBaijiahao = new Set();
      for (const [node] of found) {
        const hide = hideBaijiahao && isBaiduBaijiahaoResult(node);
        node.toggleAttribute('data-ac-baijiahao-result', hide);
        if (hide) hiddenBaijiahao.add(node);
      }
      for (const node of document.querySelectorAll('[data-ac-baijiahao-result]')) if (!hiddenBaijiahao.has(node)) node.removeAttribute('data-ac-baijiahao-result');
      for(const n of document.querySelectorAll('[data-ac-mobile-card]')) if(!found.has(n) || hiddenBaijiahao.has(n)) cleanup(n);
      for(const n of hiddenBaijiahao) found.delete(n);
      let index=0;
      for(const [node,d] of found) {
        const old=mobileCardData.get(node);
        if(old && old.heading!==d.heading) old.heading?.removeAttribute('data-ac-mobile-heading');
        mobileCardData.set(node,d);
        if(!node.hasAttribute('data-ac-mobile-card')) node.setAttribute('data-ac-mobile-card','');
        if(d.heading && !d.heading.hasAttribute('data-ac-mobile-heading')) d.heading.setAttribute('data-ac-mobile-heading','');
        if(engine==='baidu' && CONST.curConfig.modernStyleEnable && !node.hasAttribute('data-ac-modern-blocked')){enforce(node,{'box-sizing':'border-box','border-radius':'14px','border':CONST.curConfig.isDarkModeEnable?'1px solid #414651':'1px solid #dfe4ec','background-color':CONST.curConfig.isDarkModeEnable?'#202329':'#ffffff','margin':node.parentElement?.id==='results'?'8px auto 12px':'8px 0 12px','width':node.parentElement?.id==='results'?'calc(100% - 16px)':'auto','padding':'13px 14px','max-width':'100%','min-width':'0'});managedCards.add(node);}else if(managedCards.has(node)){restore(node);managedCards.delete(node);}
        const direct=acMobileDirect(node,d.link);
        if(CONST.curConfig.isRedirectEnable && direct) {
          if(d.link && acMobileIsWrapper(acMobileURL(d.link.getAttribute('href')))) d.link.href=direct.href;
          const article=engine==='baidu' && node.querySelector('article[rl-link-href]');
          if(article && acMobileIsWrapper(acMobileURL(article.getAttribute('rl-link-href')))) article.setAttribute('rl-link-href',direct.href);
        }
        index++;
        let badge=node.querySelector('.ac-mobile-index');
        if(CONST.curConfig.isCounterEnable) {if(!badge){badge=document.createElement('span');badge.className='ac-mobile-index';node.prepend(badge);}if(badge.textContent!==String(index)) badge.textContent=String(index);}
        else badge?.remove();
        let icon=node.querySelector('.ac-mobile-favicon');
        const host=acMobileHost(node);
        if(CONST.curConfig.isFaviconEnable && host && !node.querySelector('img:not(.ac-mobile-favicon)') && !d.heading?.closest('a')?.querySelector('img:not(.ac-mobile-favicon)')) {
          if(!icon){icon=document.createElement('img');icon.className='ac-mobile-favicon';icon.alt='';icon.loading='lazy';icon.referrerPolicy='no-referrer';node.prepend(icon);icon.addEventListener('error',()=>icon.hidden=true);}
          if(icon.dataset.host!==host){icon.dataset.host=host;icon.hidden=false;icon.src='https://favicon.yandex.net/favicon/v2/'+encodeURIComponent(host)+'?size=32';}
        } else icon?.remove();
      }
      try{PageFunc.InsertSettingMenu();}catch(e){console.warn('[搜索净化] 设置面板初始化失败，净化仍继续',e);}
      const ui=document.getElementById('ac-modern-ui');if(ui)ui.hidden=false;
      PageBlockFunc.start();
      for(const n of managedCards)if(n.hasAttribute('data-ac-modern-blocked')){restore(n);managedCards.delete(n);}
      const status=ui?.shadowRoot?.querySelector('#mobileStatus');
      if(status){const value='移动端 · 已识别 '+found.size+' 条 · 已隐藏 '+ads.size+' 个推广/筛选模块 · 卡片 '+(CONST.curConfig.modernStyleEnable?'开启':'关闭');if(status.textContent!==value)status.textContent=value;status.hidden=false;}
    };
    function cleanup(n){if(managedCards.has(n)){if(!managedAds.has(n))restore(n);managedCards.delete(n);}const d=mobileCardData.get(n);d?.heading?.removeAttribute('data-ac-mobile-heading');n.removeAttribute('data-ac-mobile-card');n.removeAttribute('data-ac-modern-result');n.removeAttribute('data-ac-modern-blocked');n.querySelectorAll('.ac-modern-block,.ac-modern-reveal,.ac-mobile-index,.ac-mobile-favicon').forEach(x=>x.remove());mobileCardData.delete(n);}
    const style= `
body[data-ac-mobile-baidu-home-clean] [class*="panel-sample_"][class*="panel_"][class*="guide-bub_"],
body[data-ac-mobile-baidu-home-clean] #wise-index-feed,
body[data-ac-mobile-baidu-home-clean] #index-card > .result-molecule:has(> #wise-index-feed),
body[data-ac-mobile-baidu-home-clean] #userinfo-wrap [m-name="__result_module_bubble/wise/static/index.san"],
body[data-ac-mobile-baidu-home-clean] #userinfo-wrap .has-background-userinfo-bubble,
body[data-ac-mobile-baidu-home-clean] #userinfo-wrap .index-banner {display:none!important}
body.ac-mobile [data-ac-mobile-ad]{display:none!important}
body[data-ac-hide-baijiahao] [data-ac-baijiahao-result]{display:none!important}
body.ac-mobile.ac-modern-theme.cos-wise #results{background-color:#f5f7fa!important}
body.ac-mobile.ac-mobile-dark.ac-modern-theme.cos-wise #results{background-color:#14161a!important}
body.ac-mobile.ac-modern-theme [data-ac-mobile-card]:not([data-ac-modern-blocked]){border:1px solid #dfe4ec!important;background-color:#fff!important;box-sizing:border-box!important;max-width:100%!important;min-width:0!important;padding:13px 14px!important;margin:8px 0 12px!important;border-radius:14px!important;overflow-wrap:anywhere;box-shadow:none!important}
body.ac-mobile [data-ac-mobile-card] :is(h2,h3,[data-ac-mobile-heading]){overflow-wrap:anywhere;max-width:100%}
body.ac-mobile.ac-modern-theme [data-ac-mobile-heading]{font-weight:600!important;line-height:1.4!important;text-underline-offset:3px}
body.ac-mobile button.ac-modern-block{display:flex!important;opacity:1!important;min-height:44px;min-width:64px;padding:8px 12px!important;margin:8px 0 0 auto!important;border-radius:10px!important;font-size:12px!important;touch-action:manipulation}
body.ac-mobile button.ac-modern-block[hidden]{display:none!important}body.ac-mobile button.ac-modern-reveal{min-height:44px;touch-action:manipulation}
body.ac-mobile .ac-mobile-index{display:inline-block;font-size:12px;font-weight:600;margin:0 7px 4px 0;padding:2px 7px;border-radius:6px;background:color-mix(in srgb,currentColor 8%,transparent)}
body.ac-mobile .ac-mobile-favicon{width:16px!important;height:16px!important;object-fit:contain;vertical-align:middle;margin:0 6px 4px 0;border-radius:3px}
body.ac-mobile .ac-mobile-favicon[hidden],#ac-modern-ui[hidden]{display:none!important}
body.ac-mobile.ac-mobile-dark.ac-modern-theme [data-ac-mobile-card]:not([data-ac-modern-blocked]){background:#202329!important;color:#e4e7ed!important;border-color:#414651!important;color-scheme:dark}
body.ac-mobile.ac-mobile-dark.ac-modern-theme [data-ac-mobile-card] :is(h2,h3,a,[data-ac-mobile-heading]){color:#a6c7ff!important}
body.ac-mobile.ac-mobile-dark.ac-modern-theme [data-ac-mobile-card] :is(p,cite,.b_caption,.b_attribution,.c-abstract,.VwiC3b,.BNeawe){color:#d1d5df!important}
`;
    const boot=()=>{
      MyApi.addStyle(style,'AC-MobileLocal');
      try {
        const probe=document.createElement('span');probe.setAttribute('data-ac-mobile-probe','');
        const marker='[data-ac-mobile-probe]{position:fixed!important;visibility:hidden!important;pointer-events:none!important;--ac-css-probe:ready}';
        MyApi.addStyle(marker,'AC-MobileProbe');document.body.append(probe);
        const applied=getComputedStyle(probe).getPropertyValue('--ac-css-probe').trim()==='ready';probe.remove();
        if(!applied){const inject=typeof GM_addStyle==='function'?GM_addStyle:acGM.addStyle?.bind(acGM);if(inject)Promise.resolve(inject(style)).catch(()=>{});}
      }catch(e){console.debug('[搜索净化] 移动样式检测:',e);}

      PageBlockFunc.curSite={...PageBlockFunc.curSite,MainType:'[data-ac-mobile-card]',BlockType:'[data-ac-mobile-heading]',Stype_Normal:'a[href]'};
      let timer=null;
      const schedule=()=>{if(document.hidden)return;if(timer===null)timer=setTimeout(()=>{timer=null;if(document.hidden)return;try{run();refreshPager()}catch(e){console.warn('[AC Mobile]',e)}},100);};
      // Observe native DOM updates without continuously polling or reacting to our own attributes.
      const refreshPager=engine==='baidu'?bindMobileBaiduPager(schedule):['google','bing'].includes(engine)?bindMobileWebPager(schedule,engine):()=>false;
      const observer=new MutationObserver(records=>{if(records.some(r=>!r.target.closest?.('#ac-modern-ui') &&
        (r.type!=='attributes'||!['style','class'].includes(r.attributeName)||
        (r.attributeName==='style'&&(managedAds.has(r.target)||managedCards.has(r.target)))||
        (r.attributeName==='class'&&(r.target.parentElement?.id==='results'||(engine==='bing'&&r.target.closest?.('.b_pag,#b_PagAboveFooter')))))))schedule();});
      observer.observe(document.body,{subtree:true,childList:true,attributes:true,characterData:true,attributeFilter:['href','mu','data-mu','data-mdurl','data-log','data-ad','data-is-ad','data-tpl','data-template','data-source','data-origin','data-platform','data-author-type','tpl','data-module','data-tuiguang','data-placeid','data-lp','data-ac-modern-blocked','style','class','aria-label','aria-disabled','data-url','data-href','disabled']});
      window.addEventListener('popstate',schedule);
      window.addEventListener('pageshow',schedule);
      document.addEventListener('visibilitychange',()=>{if(!document.hidden)schedule();});
      acListen('SyncConfig',(k,o,v,remote)=>{if(remote){try{if(JSON.parse(v).refreshUrl)location.reload();}catch{}}});
      schedule();
    };
    MyApi.safeWaitFunc('body',boot,20,true);
  }
  // V1.10: categorized search destinations; no new host permissions. No requests until user follows a link.

  /*
Bundled QR encoder: Kazuhiko Arase, QRCode for JavaScript (MIT), adapted by qrcode-terminal 0.12.0 (Apache-2.0). Browser module wrapper and UTF-8 input conversion added by LuQi UserScripts.

Copyright (c) 2009 Kazuhiko Arase
Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:
The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.


                                 Apache License
                           Version 2.0, January 2004
                        http://www.apache.org/licenses/

   TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION

   1. Definitions.

      "License" shall mean the terms and conditions for use, reproduction,
      and distribution as defined by Sections 1 through 9 of this document.

      "Licensor" shall mean the copyright owner or entity authorized by
      the copyright owner that is granting the License.

      "Legal Entity" shall mean the union of the acting entity and all
      other entities that control, are controlled by, or are under common
      control with that entity. For the purposes of this definition,
      "control" means (i) the power, direct or indirect, to cause the
      direction or management of such entity, whether by contract or
      otherwise, or (ii) ownership of fifty percent (50%) or more of the
      outstanding shares, or (iii) beneficial ownership of such entity.

      "You" (or "Your") shall mean an individual or Legal Entity
      exercising permissions granted by this License.

      "Source" form shall mean the preferred form for making modifications,
      including but not limited to software source code, documentation
      source, and configuration files.

      "Object" form shall mean any form resulting from mechanical
      transformation or translation of a Source form, including but
      not limited to compiled object code, generated documentation,
      and conversions to other media types.

      "Work" shall mean the work of authorship, whether in Source or
      Object form, made available under the License, as indicated by a
      copyright notice that is included in or attached to the work
      (an example is provided in the Appendix below).

      "Derivative Works" shall mean any work, whether in Source or Object
      form, that is based on (or derived from) the Work and for which the
      editorial revisions, annotations, elaborations, or other modifications
      represent, as a whole, an original work of authorship. For the purposes
      of this License, Derivative Works shall not include works that remain
      separable from, or merely link (or bind by name) to the interfaces of,
      the Work and Derivative Works thereof.

      "Contribution" shall mean any work of authorship, including
      the original version of the Work and any modifications or additions
      to that Work or Derivative Works thereof, that is intentionally
      submitted to Licensor for inclusion in the Work by the copyright owner
      or by an individual or Legal Entity authorized to submit on behalf of
      the copyright owner. For the purposes of this definition, "submitted"
      means any form of electronic, verbal, or written communication sent
      to the Licensor or its representatives, including but not limited to
      communication on electronic mailing lists, source code control systems,
      and issue tracking systems that are managed by, or on behalf of, the
      Licensor for the purpose of discussing and improving the Work, but
      excluding communication that is conspicuously marked or otherwise
      designated in writing by the copyright owner as "Not a Contribution."

      "Contributor" shall mean Licensor and any individual or Legal Entity
      on behalf of whom a Contribution has been received by Licensor and
      subsequently incorporated within the Work.

   2. Grant of Copyright License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      copyright license to reproduce, prepare Derivative Works of,
      publicly display, publicly perform, sublicense, and distribute the
      Work and such Derivative Works in Source or Object form.

   3. Grant of Patent License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      (except as stated in this section) patent license to make, have made,
      use, offer to sell, sell, import, and otherwise transfer the Work,
      where such license applies only to those patent claims licensable
      by such Contributor that are necessarily infringed by their
      Contribution(s) alone or by combination of their Contribution(s)
      with the Work to which such Contribution(s) was submitted. If You
      institute patent litigation against any entity (including a
      cross-claim or counterclaim in a lawsuit) alleging that the Work
      or a Contribution incorporated within the Work constitutes direct
      or contributory patent infringement, then any patent licenses
      granted to You under this License for that Work shall terminate
      as of the date such litigation is filed.

   4. Redistribution. You may reproduce and distribute copies of the
      Work or Derivative Works thereof in any medium, with or without
      modifications, and in Source or Object form, provided that You
      meet the following conditions:

      (a) You must give any other recipients of the Work or
          Derivative Works a copy of this License; and

      (b) You must cause any modified files to carry prominent notices
          stating that You changed the files; and

      (c) You must retain, in the Source form of any Derivative Works
          that You distribute, all copyright, patent, trademark, and
          attribution notices from the Source form of the Work,
          excluding those notices that do not pertain to any part of
          the Derivative Works; and

      (d) If the Work includes a "NOTICE" text file as part of its
          distribution, then any Derivative Works that You distribute must
          include a readable copy of the attribution notices contained
          within such NOTICE file, excluding those notices that do not
          pertain to any part of the Derivative Works, in at least one
          of the following places: within a NOTICE text file distributed
          as part of the Derivative Works; within the Source form or
          documentation, if provided along with the Derivative Works; or,
          within a display generated by the Derivative Works, if and
          wherever such third-party notices normally appear. The contents
          of the NOTICE file are for informational purposes only and
          do not modify the License. You may add Your own attribution
          notices within Derivative Works that You distribute, alongside
          or as an addendum to the NOTICE text from the Work, provided
          that such additional attribution notices cannot be construed
          as modifying the License.

      You may add Your own copyright statement to Your modifications and
      may provide additional or different license terms and conditions
      for use, reproduction, or distribution of Your modifications, or
      for any such Derivative Works as a whole, provided Your use,
      reproduction, and distribution of the Work otherwise complies with
      the conditions stated in this License.

   5. Submission of Contributions. Unless You explicitly state otherwise,
      any Contribution intentionally submitted for inclusion in the Work
      by You to the Licensor shall be under the terms and conditions of
      this License, without any additional terms or conditions.
      Notwithstanding the above, nothing herein shall supersede or modify
      the terms of any separate license agreement you may have executed
      with Licensor regarding such Contributions.

   6. Trademarks. This License does not grant permission to use the trade
      names, trademarks, service marks, or product names of the Licensor,
      except as required for reasonable and customary use in describing the
      origin of the Work and reproducing the content of the NOTICE file.

   7. Disclaimer of Warranty. Unless required by applicable law or
      agreed to in writing, Licensor provides the Work (and each
      Contributor provides its Contributions) on an "AS IS" BASIS,
      WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or
      implied, including, without limitation, any warranties or conditions
      of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A
      PARTICULAR PURPOSE. You are solely responsible for determining the
      appropriateness of using or redistributing the Work and assume any
      risks associated with Your exercise of permissions under this License.

   8. Limitation of Liability. In no event and under no legal theory,
      whether in tort (including negligence), contract, or otherwise,
      unless required by applicable law (such as deliberate and grossly
      negligent acts) or agreed to in writing, shall any Contributor be
      liable to You for damages, including any direct, indirect, special,
      incidental, or consequential damages of any character arising as a
      result of this License or out of the use or inability to use the
      Work (including but not limited to damages for loss of goodwill,
      work stoppage, computer failure or malfunction, or any and all
      other commercial damages or losses), even if such Contributor
      has been advised of the possibility of such damages.

   9. Accepting Warranty or Additional Liability. While redistributing
      the Work or Derivative Works thereof, You may choose to offer,
      and charge a fee for, acceptance of support, warranty, indemnity,
      or other liability obligations and/or rights consistent with this
      License. However, in accepting such obligations, You may act only
      on Your own behalf and on Your sole responsibility, not on behalf
      of any other Contributor, and only if You agree to indemnify,
      defend, and hold each Contributor harmless for any liability
      incurred by, or claims asserted against, such Contributor by reason
      of your accepting any such warranty or additional liability.

   END OF TERMS AND CONDITIONS

   APPENDIX: How to apply the Apache License to your work.

      To apply the Apache License to your work, attach the following
      boilerplate notice, with the fields enclosed by brackets "[]"
      replaced with your own identifying information. (Don't include
      the brackets!)  The text should be enclosed in the appropriate
      comment syntax for the file format. We also recommend that a
      file or class name and description of purpose be included on the
      same "printed page" as the copyright notice for easier
      identification within third-party archives.

   Copyright [yyyy] [name of copyright owner]

   Licensed under the Apache License, Version 2.0 (the "License");
   you may not use this file except in compliance with the License.
   You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.

==============================================================
This product also include the following software:
==============================================================

 QRCode for JavaScript

 Copyright (c) 2009 Kazuhiko Arase

 URL: http://www.d-project.com/

 Licensed under the MIT license:
   http://www.opensource.org/licenses/mit-license.php

 The word "QR Code" is registered trademark of 
 DENSO WAVE INCORPORATED
   http://www.denso-wave.com/qrcode/faqpatent-e.html

Located in ./vendor/QRCode
- project has been modified to work in Node and some refactoring was done for code cleanup

  */
  function acLocalQR(value) {
    const modules = {
"./QR8bitByte": function(module,exports,require){
var QRMode = require('./QRMode');

function QR8bitByte(data) {
	this.mode = QRMode.MODE_8BIT_BYTE;
	this.data = data;
}

QR8bitByte.prototype = {

	getLength : function() {
		return this.data.length;
	},
	
	write : function(buffer) {
		for (var i = 0; i < this.data.length; i++) {
			// not JIS ...
			buffer.put(this.data.charCodeAt(i), 8);
		}
	}
};

module.exports = QR8bitByte;

},
"./QRBitBuffer": function(module,exports,require){
function QRBitBuffer() {
	this.buffer = [];
	this.length = 0;
}

QRBitBuffer.prototype = {

	get : function(index) {
		var bufIndex = Math.floor(index / 8);
		return ( (this.buffer[bufIndex] >>> (7 - index % 8) ) & 1) == 1;
	},
	
	put : function(num, length) {
		for (var i = 0; i < length; i++) {
			this.putBit( ( (num >>> (length - i - 1) ) & 1) == 1);
		}
	},
	
	getLengthInBits : function() {
		return this.length;
	},
	
	putBit : function(bit) {
	
		var bufIndex = Math.floor(this.length / 8);
		if (this.buffer.length <= bufIndex) {
			this.buffer.push(0);
		}
	
		if (bit) {
			this.buffer[bufIndex] |= (0x80 >>> (this.length % 8) );
		}
	
		this.length++;
	}
};

module.exports = QRBitBuffer;

},
"./QRErrorCorrectLevel": function(module,exports,require){
module.exports = {
	L : 1,
	M : 0,
	Q : 3,
	H : 2
};


},
"./QRMaskPattern": function(module,exports,require){
module.exports = {
	PATTERN000 : 0,
	PATTERN001 : 1,
	PATTERN010 : 2,
	PATTERN011 : 3,
	PATTERN100 : 4,
	PATTERN101 : 5,
	PATTERN110 : 6,
	PATTERN111 : 7
};

},
"./QRMath": function(module,exports,require){
var QRMath = {

	glog : function(n) {
	
		if (n < 1) {
			throw new Error("glog(" + n + ")");
		}
		
		return QRMath.LOG_TABLE[n];
	},
	
	gexp : function(n) {
	
		while (n < 0) {
			n += 255;
		}
	
		while (n >= 256) {
			n -= 255;
		}
	
		return QRMath.EXP_TABLE[n];
	},
	
	EXP_TABLE : new Array(256),
	
	LOG_TABLE : new Array(256)

};
	
for (var i = 0; i < 8; i++) {
	QRMath.EXP_TABLE[i] = 1 << i;
}
for (var i = 8; i < 256; i++) {
	QRMath.EXP_TABLE[i] = QRMath.EXP_TABLE[i - 4]
		^ QRMath.EXP_TABLE[i - 5]
		^ QRMath.EXP_TABLE[i - 6]
		^ QRMath.EXP_TABLE[i - 8];
}
for (var i = 0; i < 255; i++) {
	QRMath.LOG_TABLE[QRMath.EXP_TABLE[i] ] = i;
}

module.exports = QRMath;

},
"./QRMode": function(module,exports,require){
module.exports = {
    MODE_NUMBER :       1 << 0,
    MODE_ALPHA_NUM :    1 << 1,
    MODE_8BIT_BYTE :    1 << 2,
    MODE_KANJI :        1 << 3
};

},
"./QRPolynomial": function(module,exports,require){
var QRMath = require('./QRMath');

function QRPolynomial(num, shift) {
	if (num.length === undefined) {
		throw new Error(num.length + "/" + shift);
	}

	var offset = 0;

	while (offset < num.length && num[offset] === 0) {
		offset++;
	}

	this.num = new Array(num.length - offset + shift);
	for (var i = 0; i < num.length - offset; i++) {
		this.num[i] = num[i + offset];
	}
}

QRPolynomial.prototype = {

	get : function(index) {
		return this.num[index];
	},
	
	getLength : function() {
		return this.num.length;
	},
	
	multiply : function(e) {
	
		var num = new Array(this.getLength() + e.getLength() - 1);
	
		for (var i = 0; i < this.getLength(); i++) {
			for (var j = 0; j < e.getLength(); j++) {
				num[i + j] ^= QRMath.gexp(QRMath.glog(this.get(i) ) + QRMath.glog(e.get(j) ) );
			}
		}
	
		return new QRPolynomial(num, 0);
	},
	
	mod : function(e) {
	
		if (this.getLength() - e.getLength() < 0) {
			return this;
		}
	
		var ratio = QRMath.glog(this.get(0) ) - QRMath.glog(e.get(0) );
	
		var num = new Array(this.getLength() );
		
		for (var i = 0; i < this.getLength(); i++) {
			num[i] = this.get(i);
		}
		
		for (var x = 0; x < e.getLength(); x++) {
			num[x] ^= QRMath.gexp(QRMath.glog(e.get(x) ) + ratio);
		}
	
		// recursive call
		return new QRPolynomial(num, 0).mod(e);
	}
};

module.exports = QRPolynomial;

},
"./QRRSBlock": function(module,exports,require){
var QRErrorCorrectLevel = require('./QRErrorCorrectLevel');

function QRRSBlock(totalCount, dataCount) {
	this.totalCount = totalCount;
	this.dataCount  = dataCount;
}

QRRSBlock.RS_BLOCK_TABLE = [

	// L
	// M
	// Q
	// H

	// 1
	[1, 26, 19],
	[1, 26, 16],
	[1, 26, 13],
	[1, 26, 9],
	
	// 2
	[1, 44, 34],
	[1, 44, 28],
	[1, 44, 22],
	[1, 44, 16],

	// 3
	[1, 70, 55],
	[1, 70, 44],
	[2, 35, 17],
	[2, 35, 13],

	// 4		
	[1, 100, 80],
	[2, 50, 32],
	[2, 50, 24],
	[4, 25, 9],
	
	// 5
	[1, 134, 108],
	[2, 67, 43],
	[2, 33, 15, 2, 34, 16],
	[2, 33, 11, 2, 34, 12],
	
	// 6
	[2, 86, 68],
	[4, 43, 27],
	[4, 43, 19],
	[4, 43, 15],
	
	// 7		
	[2, 98, 78],
	[4, 49, 31],
	[2, 32, 14, 4, 33, 15],
	[4, 39, 13, 1, 40, 14],
	
	// 8
	[2, 121, 97],
	[2, 60, 38, 2, 61, 39],
	[4, 40, 18, 2, 41, 19],
	[4, 40, 14, 2, 41, 15],
	
	// 9
	[2, 146, 116],
	[3, 58, 36, 2, 59, 37],
	[4, 36, 16, 4, 37, 17],
	[4, 36, 12, 4, 37, 13],
	
	// 10		
	[2, 86, 68, 2, 87, 69],
	[4, 69, 43, 1, 70, 44],
	[6, 43, 19, 2, 44, 20],
	[6, 43, 15, 2, 44, 16],

	// 11
	[4, 101, 81],
	[1, 80, 50, 4, 81, 51],
	[4, 50, 22, 4, 51, 23],
	[3, 36, 12, 8, 37, 13],

	// 12
	[2, 116, 92, 2, 117, 93],
	[6, 58, 36, 2, 59, 37],
	[4, 46, 20, 6, 47, 21],
	[7, 42, 14, 4, 43, 15],

	// 13
	[4, 133, 107],
	[8, 59, 37, 1, 60, 38],
	[8, 44, 20, 4, 45, 21],
	[12, 33, 11, 4, 34, 12],

	// 14
	[3, 145, 115, 1, 146, 116],
	[4, 64, 40, 5, 65, 41],
	[11, 36, 16, 5, 37, 17],
	[11, 36, 12, 5, 37, 13],

	// 15
	[5, 109, 87, 1, 110, 88],
	[5, 65, 41, 5, 66, 42],
	[5, 54, 24, 7, 55, 25],
	[11, 36, 12],

	// 16
	[5, 122, 98, 1, 123, 99],
	[7, 73, 45, 3, 74, 46],
	[15, 43, 19, 2, 44, 20],
	[3, 45, 15, 13, 46, 16],

	// 17
	[1, 135, 107, 5, 136, 108],
	[10, 74, 46, 1, 75, 47],
	[1, 50, 22, 15, 51, 23],
	[2, 42, 14, 17, 43, 15],

	// 18
	[5, 150, 120, 1, 151, 121],
	[9, 69, 43, 4, 70, 44],
	[17, 50, 22, 1, 51, 23],
	[2, 42, 14, 19, 43, 15],

	// 19
	[3, 141, 113, 4, 142, 114],
	[3, 70, 44, 11, 71, 45],
	[17, 47, 21, 4, 48, 22],
	[9, 39, 13, 16, 40, 14],

	// 20
	[3, 135, 107, 5, 136, 108],
	[3, 67, 41, 13, 68, 42],
	[15, 54, 24, 5, 55, 25],
	[15, 43, 15, 10, 44, 16],

	// 21
	[4, 144, 116, 4, 145, 117],
	[17, 68, 42],
	[17, 50, 22, 6, 51, 23],
	[19, 46, 16, 6, 47, 17],

	// 22
	[2, 139, 111, 7, 140, 112],
	[17, 74, 46],
	[7, 54, 24, 16, 55, 25],
	[34, 37, 13],

	// 23
	[4, 151, 121, 5, 152, 122],
	[4, 75, 47, 14, 76, 48],
	[11, 54, 24, 14, 55, 25],
	[16, 45, 15, 14, 46, 16],

	// 24
	[6, 147, 117, 4, 148, 118],
	[6, 73, 45, 14, 74, 46],
	[11, 54, 24, 16, 55, 25],
	[30, 46, 16, 2, 47, 17],

	// 25
	[8, 132, 106, 4, 133, 107],
	[8, 75, 47, 13, 76, 48],
	[7, 54, 24, 22, 55, 25],
	[22, 45, 15, 13, 46, 16],

	// 26
	[10, 142, 114, 2, 143, 115],
	[19, 74, 46, 4, 75, 47],
	[28, 50, 22, 6, 51, 23],
	[33, 46, 16, 4, 47, 17],

	// 27
	[8, 152, 122, 4, 153, 123],
	[22, 73, 45, 3, 74, 46],
	[8, 53, 23, 26, 54, 24],
	[12, 45, 15, 28, 46, 16],

	// 28
	[3, 147, 117, 10, 148, 118],
	[3, 73, 45, 23, 74, 46],
	[4, 54, 24, 31, 55, 25],
	[11, 45, 15, 31, 46, 16],

	// 29
	[7, 146, 116, 7, 147, 117],
	[21, 73, 45, 7, 74, 46],
	[1, 53, 23, 37, 54, 24],
	[19, 45, 15, 26, 46, 16],

	// 30
	[5, 145, 115, 10, 146, 116],
	[19, 75, 47, 10, 76, 48],
	[15, 54, 24, 25, 55, 25],
	[23, 45, 15, 25, 46, 16],

	// 31
	[13, 145, 115, 3, 146, 116],
	[2, 74, 46, 29, 75, 47],
	[42, 54, 24, 1, 55, 25],
	[23, 45, 15, 28, 46, 16],

	// 32
	[17, 145, 115],
	[10, 74, 46, 23, 75, 47],
	[10, 54, 24, 35, 55, 25],
	[19, 45, 15, 35, 46, 16],

	// 33
	[17, 145, 115, 1, 146, 116],
	[14, 74, 46, 21, 75, 47],
	[29, 54, 24, 19, 55, 25],
	[11, 45, 15, 46, 46, 16],

	// 34
	[13, 145, 115, 6, 146, 116],
	[14, 74, 46, 23, 75, 47],
	[44, 54, 24, 7, 55, 25],
	[59, 46, 16, 1, 47, 17],

	// 35
	[12, 151, 121, 7, 152, 122],
	[12, 75, 47, 26, 76, 48],
	[39, 54, 24, 14, 55, 25],
	[22, 45, 15, 41, 46, 16],

	// 36
	[6, 151, 121, 14, 152, 122],
	[6, 75, 47, 34, 76, 48],
	[46, 54, 24, 10, 55, 25],
	[2, 45, 15, 64, 46, 16],

	// 37
	[17, 152, 122, 4, 153, 123],
	[29, 74, 46, 14, 75, 47],
	[49, 54, 24, 10, 55, 25],
	[24, 45, 15, 46, 46, 16],

	// 38
	[4, 152, 122, 18, 153, 123],
	[13, 74, 46, 32, 75, 47],
	[48, 54, 24, 14, 55, 25],
	[42, 45, 15, 32, 46, 16],

	// 39
	[20, 147, 117, 4, 148, 118],
	[40, 75, 47, 7, 76, 48],
	[43, 54, 24, 22, 55, 25],
	[10, 45, 15, 67, 46, 16],

	// 40
	[19, 148, 118, 6, 149, 119],
	[18, 75, 47, 31, 76, 48],
	[34, 54, 24, 34, 55, 25],
	[20, 45, 15, 61, 46, 16]
];

QRRSBlock.getRSBlocks = function(typeNumber, errorCorrectLevel) {
	
	var rsBlock = QRRSBlock.getRsBlockTable(typeNumber, errorCorrectLevel);
	
	if (rsBlock === undefined) {
		throw new Error("bad rs block @ typeNumber:" + typeNumber + "/errorCorrectLevel:" + errorCorrectLevel);
	}

	var length = rsBlock.length / 3;
	
	var list = [];
	
	for (var i = 0; i < length; i++) {

		var count = rsBlock[i * 3 + 0];
		var totalCount = rsBlock[i * 3 + 1];
		var dataCount  = rsBlock[i * 3 + 2];

		for (var j = 0; j < count; j++) {
			list.push(new QRRSBlock(totalCount, dataCount) );	
		}
	}
	
	return list;
};

QRRSBlock.getRsBlockTable = function(typeNumber, errorCorrectLevel) {

	switch(errorCorrectLevel) {
	case QRErrorCorrectLevel.L :
		return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 0];
	case QRErrorCorrectLevel.M :
		return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 1];
	case QRErrorCorrectLevel.Q :
		return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 2];
	case QRErrorCorrectLevel.H :
		return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 3];
	default :
		return undefined;
	}
};

module.exports = QRRSBlock;

},
"./QRUtil": function(module,exports,require){
var QRMode = require('./QRMode');
var QRPolynomial = require('./QRPolynomial');
var QRMath = require('./QRMath');
var QRMaskPattern = require('./QRMaskPattern');

var QRUtil = {

    PATTERN_POSITION_TABLE : [
        [],
        [6, 18],
        [6, 22],
        [6, 26],
        [6, 30],
        [6, 34],
        [6, 22, 38],
        [6, 24, 42],
        [6, 26, 46],
        [6, 28, 50],
        [6, 30, 54],        
        [6, 32, 58],
        [6, 34, 62],
        [6, 26, 46, 66],
        [6, 26, 48, 70],
        [6, 26, 50, 74],
        [6, 30, 54, 78],
        [6, 30, 56, 82],
        [6, 30, 58, 86],
        [6, 34, 62, 90],
        [6, 28, 50, 72, 94],
        [6, 26, 50, 74, 98],
        [6, 30, 54, 78, 102],
        [6, 28, 54, 80, 106],
        [6, 32, 58, 84, 110],
        [6, 30, 58, 86, 114],
        [6, 34, 62, 90, 118],
        [6, 26, 50, 74, 98, 122],
        [6, 30, 54, 78, 102, 126],
        [6, 26, 52, 78, 104, 130],
        [6, 30, 56, 82, 108, 134],
        [6, 34, 60, 86, 112, 138],
        [6, 30, 58, 86, 114, 142],
        [6, 34, 62, 90, 118, 146],
        [6, 30, 54, 78, 102, 126, 150],
        [6, 24, 50, 76, 102, 128, 154],
        [6, 28, 54, 80, 106, 132, 158],
        [6, 32, 58, 84, 110, 136, 162],
        [6, 26, 54, 82, 110, 138, 166],
        [6, 30, 58, 86, 114, 142, 170]
    ],

    G15 : (1 << 10) | (1 << 8) | (1 << 5) | (1 << 4) | (1 << 2) | (1 << 1) | (1 << 0),
    G18 : (1 << 12) | (1 << 11) | (1 << 10) | (1 << 9) | (1 << 8) | (1 << 5) | (1 << 2) | (1 << 0),
    G15_MASK : (1 << 14) | (1 << 12) | (1 << 10)    | (1 << 4) | (1 << 1),

    getBCHTypeInfo : function(data) {
        var d = data << 10;
        while (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G15) >= 0) {
            d ^= (QRUtil.G15 << (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G15) ) );    
        }
        return ( (data << 10) | d) ^ QRUtil.G15_MASK;
    },

    getBCHTypeNumber : function(data) {
        var d = data << 12;
        while (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G18) >= 0) {
            d ^= (QRUtil.G18 << (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G18) ) );    
        }
        return (data << 12) | d;
    },

    getBCHDigit : function(data) {

        var digit = 0;

        while (data !== 0) {
            digit++;
            data >>>= 1;
        }

        return digit;
    },

    getPatternPosition : function(typeNumber) {
        return QRUtil.PATTERN_POSITION_TABLE[typeNumber - 1];
    },

    getMask : function(maskPattern, i, j) {
        
        switch (maskPattern) {
            
        case QRMaskPattern.PATTERN000 : return (i + j) % 2 === 0;
        case QRMaskPattern.PATTERN001 : return i % 2 === 0;
        case QRMaskPattern.PATTERN010 : return j % 3 === 0;
        case QRMaskPattern.PATTERN011 : return (i + j) % 3 === 0;
        case QRMaskPattern.PATTERN100 : return (Math.floor(i / 2) + Math.floor(j / 3) ) % 2 === 0;
        case QRMaskPattern.PATTERN101 : return (i * j) % 2 + (i * j) % 3 === 0;
        case QRMaskPattern.PATTERN110 : return ( (i * j) % 2 + (i * j) % 3) % 2 === 0;
        case QRMaskPattern.PATTERN111 : return ( (i * j) % 3 + (i + j) % 2) % 2 === 0;

        default :
            throw new Error("bad maskPattern:" + maskPattern);
        }
    },

    getErrorCorrectPolynomial : function(errorCorrectLength) {

        var a = new QRPolynomial([1], 0);

        for (var i = 0; i < errorCorrectLength; i++) {
            a = a.multiply(new QRPolynomial([1, QRMath.gexp(i)], 0) );
        }

        return a;
    },

    getLengthInBits : function(mode, type) {

        if (1 <= type && type < 10) {

            // 1 - 9

            switch(mode) {
            case QRMode.MODE_NUMBER     : return 10;
            case QRMode.MODE_ALPHA_NUM  : return 9;
            case QRMode.MODE_8BIT_BYTE  : return 8;
            case QRMode.MODE_KANJI      : return 8;
            default :
                throw new Error("mode:" + mode);
            }

        } else if (type < 27) {

            // 10 - 26

            switch(mode) {
            case QRMode.MODE_NUMBER     : return 12;
            case QRMode.MODE_ALPHA_NUM  : return 11;
            case QRMode.MODE_8BIT_BYTE  : return 16;
            case QRMode.MODE_KANJI      : return 10;
            default :
                throw new Error("mode:" + mode);
            }

        } else if (type < 41) {

            // 27 - 40

            switch(mode) {
            case QRMode.MODE_NUMBER     : return 14;
            case QRMode.MODE_ALPHA_NUM  : return 13;
            case QRMode.MODE_8BIT_BYTE  : return 16;
            case QRMode.MODE_KANJI      : return 12;
            default :
                throw new Error("mode:" + mode);
            }

        } else {
            throw new Error("type:" + type);
        }
    },

    getLostPoint : function(qrCode) {
        
        var moduleCount = qrCode.getModuleCount();
        var lostPoint = 0;
        var row = 0; 
        var col = 0;

        
        // LEVEL1
        
        for (row = 0; row < moduleCount; row++) {

            for (col = 0; col < moduleCount; col++) {

                var sameCount = 0;
                var dark = qrCode.isDark(row, col);

                for (var r = -1; r <= 1; r++) {

                    if (row + r < 0 || moduleCount <= row + r) {
                        continue;
                    }

                    for (var c = -1; c <= 1; c++) {

                        if (col + c < 0 || moduleCount <= col + c) {
                            continue;
                        }

                        if (r === 0 && c === 0) {
                            continue;
                        }

                        if (dark === qrCode.isDark(row + r, col + c) ) {
                            sameCount++;
                        }
                    }
                }

                if (sameCount > 5) {
                    lostPoint += (3 + sameCount - 5);
                }
            }
        }

        // LEVEL2

        for (row = 0; row < moduleCount - 1; row++) {
            for (col = 0; col < moduleCount - 1; col++) {
                var count = 0;
                if (qrCode.isDark(row,     col    ) ) count++;
                if (qrCode.isDark(row + 1, col    ) ) count++;
                if (qrCode.isDark(row,     col + 1) ) count++;
                if (qrCode.isDark(row + 1, col + 1) ) count++;
                if (count === 0 || count === 4) {
                    lostPoint += 3;
                }
            }
        }

        // LEVEL3

        for (row = 0; row < moduleCount; row++) {
            for (col = 0; col < moduleCount - 6; col++) {
                if (qrCode.isDark(row, col) && 
                        !qrCode.isDark(row, col + 1) && 
                         qrCode.isDark(row, col + 2) && 
                         qrCode.isDark(row, col + 3) && 
                         qrCode.isDark(row, col + 4) && 
                        !qrCode.isDark(row, col + 5) && 
                         qrCode.isDark(row, col + 6) ) {
                    lostPoint += 40;
                }
            }
        }

        for (col = 0; col < moduleCount; col++) {
            for (row = 0; row < moduleCount - 6; row++) {
                if (qrCode.isDark(row, col) &&
                        !qrCode.isDark(row + 1, col) &&
                         qrCode.isDark(row + 2, col) &&
                         qrCode.isDark(row + 3, col) &&
                         qrCode.isDark(row + 4, col) &&
                        !qrCode.isDark(row + 5, col) &&
                         qrCode.isDark(row + 6, col) ) {
                    lostPoint += 40;
                }
            }
        }

        // LEVEL4
        
        var darkCount = 0;

        for (col = 0; col < moduleCount; col++) {
            for (row = 0; row < moduleCount; row++) {
                if (qrCode.isDark(row, col) ) {
                    darkCount++;
                }
            }
        }
        
        var ratio = Math.abs(100 * darkCount / moduleCount / moduleCount - 50) / 5;
        lostPoint += ratio * 10;

        return lostPoint;       
    }

};

module.exports = QRUtil;

},
"./index": function(module,exports,require){
//---------------------------------------------------------------------
// QRCode for JavaScript
//
// Copyright (c) 2009 Kazuhiko Arase
//
// URL: http://www.d-project.com/
//
// Licensed under the MIT license:
//   http://www.opensource.org/licenses/mit-license.php
//
// The word "QR Code" is registered trademark of 
// DENSO WAVE INCORPORATED
//   http://www.denso-wave.com/qrcode/faqpatent-e.html
//
//---------------------------------------------------------------------
// Modified to work in node for this project (and some refactoring)
//---------------------------------------------------------------------

var QR8bitByte = require('./QR8bitByte');
var QRUtil = require('./QRUtil');
var QRPolynomial = require('./QRPolynomial');
var QRRSBlock = require('./QRRSBlock');
var QRBitBuffer = require('./QRBitBuffer');

function QRCode(typeNumber, errorCorrectLevel) {
	this.typeNumber = typeNumber;
	this.errorCorrectLevel = errorCorrectLevel;
	this.modules = null;
	this.moduleCount = 0;
	this.dataCache = null;
	this.dataList = [];
}

QRCode.prototype = {
	
	addData : function(data) {
		var newData = new QR8bitByte(data);
		this.dataList.push(newData);
		this.dataCache = null;
	},
	
	isDark : function(row, col) {
		if (row < 0 || this.moduleCount <= row || col < 0 || this.moduleCount <= col) {
			throw new Error(row + "," + col);
		}
		return this.modules[row][col];
	},

	getModuleCount : function() {
		return this.moduleCount;
	},
	
	make : function() {
		// Calculate automatically typeNumber if provided is < 1
		if (this.typeNumber < 1 ){
			var typeNumber = 1;
			for (typeNumber = 1; typeNumber < 40; typeNumber++) {
				var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, this.errorCorrectLevel);

				var buffer = new QRBitBuffer();
				var totalDataCount = 0;
				for (var i = 0; i < rsBlocks.length; i++) {
					totalDataCount += rsBlocks[i].dataCount;
				}

				for (var x = 0; x < this.dataList.length; x++) {
					var data = this.dataList[x];
					buffer.put(data.mode, 4);
					buffer.put(data.getLength(), QRUtil.getLengthInBits(data.mode, typeNumber) );
					data.write(buffer);
				}
				if (buffer.getLengthInBits() <= totalDataCount * 8)
					break;
			}
			this.typeNumber = typeNumber;
		}
		this.makeImpl(false, this.getBestMaskPattern() );
	},
	
	makeImpl : function(test, maskPattern) {
		
		this.moduleCount = this.typeNumber * 4 + 17;
		this.modules = new Array(this.moduleCount);
		
		for (var row = 0; row < this.moduleCount; row++) {
			
			this.modules[row] = new Array(this.moduleCount);
			
			for (var col = 0; col < this.moduleCount; col++) {
				this.modules[row][col] = null;//(col + row) % 3;
			}
		}
	
		this.setupPositionProbePattern(0, 0);
		this.setupPositionProbePattern(this.moduleCount - 7, 0);
		this.setupPositionProbePattern(0, this.moduleCount - 7);
		this.setupPositionAdjustPattern();
		this.setupTimingPattern();
		this.setupTypeInfo(test, maskPattern);
		
		if (this.typeNumber >= 7) {
			this.setupTypeNumber(test);
		}
	
		if (this.dataCache === null) {
			this.dataCache = QRCode.createData(this.typeNumber, this.errorCorrectLevel, this.dataList);
		}
	
		this.mapData(this.dataCache, maskPattern);
	},

	setupPositionProbePattern : function(row, col)  {
		
		for (var r = -1; r <= 7; r++) {
			
			if (row + r <= -1 || this.moduleCount <= row + r) continue;
			
			for (var c = -1; c <= 7; c++) {
				
				if (col + c <= -1 || this.moduleCount <= col + c) continue;
				
				if ( (0 <= r && r <= 6 && (c === 0 || c === 6) ) || 
                     (0 <= c && c <= 6 && (r === 0 || r === 6) ) || 
                     (2 <= r && r <= 4 && 2 <= c && c <= 4) ) {
					this.modules[row + r][col + c] = true;
				} else {
					this.modules[row + r][col + c] = false;
				}
			}		
		}		
	},
	
	getBestMaskPattern : function() {
	
		var minLostPoint = 0;
		var pattern = 0;
	
		for (var i = 0; i < 8; i++) {
			
			this.makeImpl(true, i);
	
			var lostPoint = QRUtil.getLostPoint(this);
	
			if (i === 0 || minLostPoint >  lostPoint) {
				minLostPoint = lostPoint;
				pattern = i;
			}
		}
	
		return pattern;
	},
	
	createMovieClip : function(target_mc, instance_name, depth) {
	
		var qr_mc = target_mc.createEmptyMovieClip(instance_name, depth);
		var cs = 1;
	
		this.make();

		for (var row = 0; row < this.modules.length; row++) {
			
			var y = row * cs;
			
			for (var col = 0; col < this.modules[row].length; col++) {
	
				var x = col * cs;
				var dark = this.modules[row][col];
			
				if (dark) {
					qr_mc.beginFill(0, 100);
					qr_mc.moveTo(x, y);
					qr_mc.lineTo(x + cs, y);
					qr_mc.lineTo(x + cs, y + cs);
					qr_mc.lineTo(x, y + cs);
					qr_mc.endFill();
				}
			}
		}
		
		return qr_mc;
	},

	setupTimingPattern : function() {
		
		for (var r = 8; r < this.moduleCount - 8; r++) {
			if (this.modules[r][6] !== null) {
				continue;
			}
			this.modules[r][6] = (r % 2 === 0);
		}
	
		for (var c = 8; c < this.moduleCount - 8; c++) {
			if (this.modules[6][c] !== null) {
				continue;
			}
			this.modules[6][c] = (c % 2 === 0);
		}
	},
	
	setupPositionAdjustPattern : function() {
	
		var pos = QRUtil.getPatternPosition(this.typeNumber);
		
		for (var i = 0; i < pos.length; i++) {
		
			for (var j = 0; j < pos.length; j++) {
			
				var row = pos[i];
				var col = pos[j];
				
				if (this.modules[row][col] !== null) {
					continue;
				}
				
				for (var r = -2; r <= 2; r++) {
				
					for (var c = -2; c <= 2; c++) {
					
						if (Math.abs(r) === 2 || 
                            Math.abs(c) === 2 ||
                            (r === 0 && c === 0) ) {
							this.modules[row + r][col + c] = true;
						} else {
							this.modules[row + r][col + c] = false;
						}
					}
				}
			}
		}
	},
	
	setupTypeNumber : function(test) {
	
		var bits = QRUtil.getBCHTypeNumber(this.typeNumber);
        var mod;
	
		for (var i = 0; i < 18; i++) {
			mod = (!test && ( (bits >> i) & 1) === 1);
			this.modules[Math.floor(i / 3)][i % 3 + this.moduleCount - 8 - 3] = mod;
		}
	
		for (var x = 0; x < 18; x++) {
			mod = (!test && ( (bits >> x) & 1) === 1);
			this.modules[x % 3 + this.moduleCount - 8 - 3][Math.floor(x / 3)] = mod;
		}
	},
	
	setupTypeInfo : function(test, maskPattern) {
	
		var data = (this.errorCorrectLevel << 3) | maskPattern;
		var bits = QRUtil.getBCHTypeInfo(data);
        var mod;
	
		// vertical		
		for (var v = 0; v < 15; v++) {
	
			mod = (!test && ( (bits >> v) & 1) === 1);
	
			if (v < 6) {
				this.modules[v][8] = mod;
			} else if (v < 8) {
				this.modules[v + 1][8] = mod;
			} else {
				this.modules[this.moduleCount - 15 + v][8] = mod;
			}
		}
	
		// horizontal
		for (var h = 0; h < 15; h++) {
	
			mod = (!test && ( (bits >> h) & 1) === 1);
			
			if (h < 8) {
				this.modules[8][this.moduleCount - h - 1] = mod;
			} else if (h < 9) {
				this.modules[8][15 - h - 1 + 1] = mod;
			} else {
				this.modules[8][15 - h - 1] = mod;
			}
		}
	
		// fixed module
		this.modules[this.moduleCount - 8][8] = (!test);
	
	},
	
	mapData : function(data, maskPattern) {
		
		var inc = -1;
		var row = this.moduleCount - 1;
		var bitIndex = 7;
		var byteIndex = 0;
		
		for (var col = this.moduleCount - 1; col > 0; col -= 2) {
	
			if (col === 6) col--;
	
			while (true) {
	
				for (var c = 0; c < 2; c++) {
					
					if (this.modules[row][col - c] === null) {
						
						var dark = false;
	
						if (byteIndex < data.length) {
							dark = ( ( (data[byteIndex] >>> bitIndex) & 1) === 1);
						}
	
						var mask = QRUtil.getMask(maskPattern, row, col - c);
	
						if (mask) {
							dark = !dark;
						}
						
						this.modules[row][col - c] = dark;
						bitIndex--;
	
						if (bitIndex === -1) {
							byteIndex++;
							bitIndex = 7;
						}
					}
				}
								
				row += inc;
	
				if (row < 0 || this.moduleCount <= row) {
					row -= inc;
					inc = -inc;
					break;
				}
			}
		}
		
	}

};

QRCode.PAD0 = 0xEC;
QRCode.PAD1 = 0x11;

QRCode.createData = function(typeNumber, errorCorrectLevel, dataList) {
	
	var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, errorCorrectLevel);
	
	var buffer = new QRBitBuffer();
	
	for (var i = 0; i < dataList.length; i++) {
		var data = dataList[i];
		buffer.put(data.mode, 4);
		buffer.put(data.getLength(), QRUtil.getLengthInBits(data.mode, typeNumber) );
		data.write(buffer);
	}

	// calc num max data.
	var totalDataCount = 0;
	for (var x = 0; x < rsBlocks.length; x++) {
		totalDataCount += rsBlocks[x].dataCount;
	}

	if (buffer.getLengthInBits() > totalDataCount * 8) {
		throw new Error("code length overflow. (" + 
            buffer.getLengthInBits() + 
            ">" +  
            totalDataCount * 8 + 
            ")");
	}

	// end code
	if (buffer.getLengthInBits() + 4 <= totalDataCount * 8) {
		buffer.put(0, 4);
	}

	// padding
	while (buffer.getLengthInBits() % 8 !== 0) {
		buffer.putBit(false);
	}

	// padding
	while (true) {
		
		if (buffer.getLengthInBits() >= totalDataCount * 8) {
			break;
		}
		buffer.put(QRCode.PAD0, 8);
		
		if (buffer.getLengthInBits() >= totalDataCount * 8) {
			break;
		}
		buffer.put(QRCode.PAD1, 8);
	}

	return QRCode.createBytes(buffer, rsBlocks);
};

QRCode.createBytes = function(buffer, rsBlocks) {

	var offset = 0;
	
	var maxDcCount = 0;
	var maxEcCount = 0;
	
	var dcdata = new Array(rsBlocks.length);
	var ecdata = new Array(rsBlocks.length);
	
	for (var r = 0; r < rsBlocks.length; r++) {

		var dcCount = rsBlocks[r].dataCount;
		var ecCount = rsBlocks[r].totalCount - dcCount;

		maxDcCount = Math.max(maxDcCount, dcCount);
		maxEcCount = Math.max(maxEcCount, ecCount);
		
		dcdata[r] = new Array(dcCount);
		
		for (var i = 0; i < dcdata[r].length; i++) {
			dcdata[r][i] = 0xff & buffer.buffer[i + offset];
		}
		offset += dcCount;
		
		var rsPoly = QRUtil.getErrorCorrectPolynomial(ecCount);
		var rawPoly = new QRPolynomial(dcdata[r], rsPoly.getLength() - 1);

		var modPoly = rawPoly.mod(rsPoly);
		ecdata[r] = new Array(rsPoly.getLength() - 1);
		for (var x = 0; x < ecdata[r].length; x++) {
            var modIndex = x + modPoly.getLength() - ecdata[r].length;
			ecdata[r][x] = (modIndex >= 0)? modPoly.get(modIndex) : 0;
		}

	}
	
	var totalCodeCount = 0;
	for (var y = 0; y < rsBlocks.length; y++) {
		totalCodeCount += rsBlocks[y].totalCount;
	}

	var data = new Array(totalCodeCount);
	var index = 0;

	for (var z = 0; z < maxDcCount; z++) {
		for (var s = 0; s < rsBlocks.length; s++) {
			if (z < dcdata[s].length) {
				data[index++] = dcdata[s][z];
			}
		}
	}

	for (var xx = 0; xx < maxEcCount; xx++) {
		for (var t = 0; t < rsBlocks.length; t++) {
			if (xx < ecdata[t].length) {
				data[index++] = ecdata[t][xx];
			}
		}
	}

	return data;

};

module.exports = QRCode;

},
};
    const cache = Object.create(null);
    function require(id){if(!cache[id]){const m={exports:{}};cache[id]=m;modules[id](m,m.exports,require);}return cache[id].exports;}
    const QR=require('./index'), qr=new QR(-1,require('./QRErrorCorrectLevel').L);
    const bytes=new TextEncoder().encode(value);
    qr.addData(Array.from(bytes,b=>String.fromCharCode(b)).join(''));qr.make();return qr;
  }

  function bindSearchSwitcher() {
    if (!document.body || document.getElementById('ac-search-switcher')) return;
    const groups = ["综合搜索", "论坛社区", "内容搜索", "AI 搜索", "快捷工具"];
    const engines = [
      {"group":0,"id":"google","label":"Google","mark":"G","color":"#4285f4","url":"https://www.google.com/search","param":"q"},
      {"group":0,"id":"bing","label":"必应","mark":"b","color":"#087e8b","url":"https://www.bing.com/search","param":"q"},
      {"group":0,"id":"baidu","label":"百度","mark":"百","color":"#315efb","url":"https://www.baidu.com/s","param":"wd"},
      {"group":0,"id":"duck","label":"DuckDuckGo","mark":"D","color":"#c84927","url":"https://duckduckgo.com/","param":"q"},
      {"group":0,"id":"yandex","label":"Yandex","mark":"Y","color":"#d62d20","url":"https://yandex.com/search/","param":"text"},
      {"group":0,"id":"brave","label":"Brave","mark":"B","color":"#e75b26","url":"https://search.brave.com/search","param":"q"},
      {"group":0,"id":"yahoo","label":"Yahoo","mark":"Y!","color":"#6001d2","url":"https://search.yahoo.com/search","param":"p"},
      {"group":1,"id":"zhihu","label":"知乎","mark":"知","color":"#056de8","url":"https://www.zhihu.com/search?type=content","param":"q"},
      {"group":1,"id":"tieba","label":"贴吧","mark":"贴","color":"#315efb","url":"https://tieba.baidu.com/f/search/res?ie=utf-8","param":"qw"},
      {"group":1,"id":"reddit","label":"Reddit","mark":"R","color":"#e34512","url":"https://www.reddit.com/search/","param":"q"},
      {"group":1,"id":"v2ex","label":"V2EX","mark":"V2","color":"#475569","url":"https://www.google.com/search","param":"q","prefix":"site:v2ex.com/t/ "},
      {"group":1,"id":"52pojie","label":"吾爱破解","mark":"52","color":"#2166a6","url":"https://www.google.com/search","param":"q","prefix":"site:52pojie.cn "},
      {"group":1,"id":"enshan","label":"恩山论坛","mark":"恩","color":"#267349","url":"https://www.google.com/search","param":"q","prefix":"site:right.com.cn/forum/ "},
      {"group":1,"id":"linuxdo","label":"LINUX DO","mark":"LD","color":"#344155","url":"https://linux.do/search","param":"q"},
      {"group":1,"id":"github","label":"GitHub","mark":"GH","color":"#24292f","url":"https://github.com/search?type=repositories","param":"q"},
      {"group":2,"id":"xhs","label":"小红书","mark":"红","color":"#e32645","url":"https://www.xiaohongshu.com/search_result?source=web_search_source_normal","param":"keyword"},
      {"group":2,"id":"bili","label":"哔哩哔哩","mark":"B站","color":"#1686b5","url":"https://search.bilibili.com/all","param":"keyword"},
      {"group":2,"id":"youtube","label":"YouTube","mark":"YT","color":"#cc0000","url":"https://www.youtube.com/results","param":"search_query"},
      {"group":2,"id":"x","label":"X","mark":"X","color":"#171717","url":"https://x.com/search?src=typed_query","param":"q"},
      {"group":3,"id":"doubao","label":"豆包","mark":"豆","color":"#4568e8","url":"https://www.doubao.com/chat/","param":"q","section":"中国 AI"},
      {"group":3,"id":"qianwen","label":"千问","mark":"千","color":"#6954d9","url":"https://www.qianwen.com/","param":"q"},
      {"group":3,"id":"deepseek","label":"DeepSeek","mark":"DS","color":"#4d6bfe","url":"https://chat.deepseek.com/","param":"q"},
      {"group":3,"id":"kimi","label":"Kimi","mark":"K","color":"#1677ff","url":"https://www.kimi.com/","param":"q"},
      {"group":3,"id":"glm","label":"GLM","mark":"GLM","color":"#3867d6","url":"https://chatglm.cn/","param":"q"},
      {"group":3,"id":"hunyuan","label":"混元","mark":"混","color":"#2468d8","url":"https://hunyuan.tencent.com/","param":"q"},
      {"group":3,"id":"chatgpt","label":"ChatGPT","mark":"AI","color":"#16806d","url":"https://chatgpt.com/?hints=search","param":"q","section":"海外 AI","dividerBefore":true},
      {"group":3,"id":"gemini","label":"Gemini","mark":"G","color":"#4285f4","url":"https://gemini.google.com/app","param":"q"},
      {"group":3,"id":"muse","label":"Muse","mark":"M","color":"#5b5bd6","url":"https://muse.ai/","param":"q"},
      {"group":3,"id":"claude","label":"Claude","mark":"C","color":"#bd7955","url":"https://claude.ai/new","param":"q"}
    ];
    // Static, self-contained service artwork. No remote favicon or image resource.
    const serviceIconSVG = {
      "google": '<path fill="#4285F4" d="M22.6 12.2c0-.8-.1-1.5-.2-2.2H12v4.2h6a5.2 5.2 0 0 1-2.2 3.3v2.7h3.6c2.1-2 3.2-4.7 3.2-8z"/><path fill="#34A853" d="M12 23c3 0 5.6-1 7.4-2.8l-3.6-2.7c-1 .7-2.3 1.1-3.8 1.1-2.9 0-5.3-2-6.2-4.5H2.1v2.8A11 11 0 0 0 12 23z"/><path fill="#FBBC05" d="M5.8 14.1a6.6 6.6 0 0 1 0-4.2V7.1H2.1a11 11 0 0 0 0 9.8z"/><path fill="#EA4335" d="M12 5.4c1.7 0 3.1.6 4.3 1.7l3.2-3.2A10.7 10.7 0 0 0 12 1a11 11 0 0 0-9.9 6.1l3.7 2.8A6.5 6.5 0 0 1 12 5.4z"/>',
      "bing": '<path fill="#008373" d="M5 1 10 3v13l6-3-3-2-2-5 9 4v7L10 23l-5-3z"/><path fill="#00B7A8" d="M10 16l6-3 4-3v7l-10 6z"/>',
      "baidu": '<g fill="#315efb"><ellipse cx="5" cy="8" rx="3" ry="4"/><ellipse cx="10" cy="5" rx="2.6" ry="4"/><ellipse cx="16" cy="5.5" rx="2.6" ry="4"/><ellipse cx="20" cy="10" rx="2.8" ry="3.7"/><path d="M6 14c2-2 3-4 6-4s4 2 6 4c5 5 0 9-4 7-1-.5-3-.5-4 0-5 2-9-3-4-7z"/></g><text x="12" y="17.5" font-size="6.6" text-anchor="middle" fill="#fff" font-weight="bold">du</text>',
      "duck": '<circle cx="12" cy="12" r="11" fill="#DE5833"/><path fill="#fff" d="M9 22c-1-5-3-8-3-12a6.7 6.7 0 0 1 13-2l-2 3-4 2 3 9z"/><circle cx="14" cy="8" r="1.2" fill="#222"/><path fill="#f6b544" d="M14 10c4-2 6-1 8 1-1 3-5 3-8 2z"/><path fill="#65b94e" d="m7 18 5 2-5 2zm10 0-5 2 5 2z"/>',
      "yandex": '<circle cx="12" cy="12" r="11" fill="#FC3F1D"/><path d="M16 5h-3.4C9 5 7 7 7 10c0 2 1.1 3.4 3.2 4.5L6.5 19h3.3l4.3-6.1h-1.5c-2 0-3-1.1-3-2.9s1.1-2.8 3.1-2.8h.8V19H16z" fill="#fff"/>',
      "brave": '<path fill="#FB542B" d="m3 3 5 1 4-2 4 2 5-1 2 6-3 9-8 5-8-5-3-9z"/><path fill="#fff" d="m6 8 3-2h6l3 2 1 4-3 3-1 4-3 2-3-2-1-4-3-3z"/><path fill="#FB542B" d="m7 10 3 1-1 2-2-1zm10 0-3 1 1 2 2-1zm-5 4 3 2-3 3-3-3z"/>',
      "yahoo": '<rect x="1" y="1" width="22" height="22" rx="5" fill="#6001d2"/><text x="12" y="12" dy=".35em" fill="#fff" font-family="Arial, sans-serif" font-size="15" font-weight="700" text-anchor="middle">Y!</text>',
      "zhihu": '<rect x="1" y="1" width="22" height="22" rx="5" fill="#056de8"/><text x="12" y="12" dy=".35em" fill="#fff" font-family="Arial, sans-serif" font-size="17" font-weight="700" text-anchor="middle">知</text>',
      "tieba": '<rect x="1" y="1" width="22" height="22" rx="5" fill="#315efb"/><text x="12" y="12" dy=".35em" fill="#fff" font-family="Arial, sans-serif" font-size="17" font-weight="700" text-anchor="middle">贴</text>',
      "reddit": '<circle cx="12" cy="12" r="11" fill="#FF4500"/><path d="m12 8 1.5-4.7 4.2 1" fill="none" stroke="#fff" stroke-width="1.4"/><circle cx="19" cy="4.6" r="1.7" fill="#fff"/><circle cx="4.5" cy="11.5" r="2" fill="#fff"/><circle cx="19.5" cy="11.5" r="2" fill="#fff"/><ellipse cx="12" cy="13.2" rx="7.5" ry="5.3" fill="#fff"/><g fill="#FF4500"><circle cx="9" cy="12.6" r="1.3"/><circle cx="15" cy="12.6" r="1.3"/></g><path d="M9 15.5q3 2.2 6 0" fill="none" stroke="#FF4500" stroke-width="1.2" stroke-linecap="round"/>',
      "v2ex": '<rect x="1" y="1" width="22" height="22" rx="5" fill="#475569"/><text x="12" y="12" dy=".35em" fill="#fff" font-family="Arial, sans-serif" font-size="12" font-weight="700" text-anchor="middle">V2</text>',
      "52pojie": '<rect x="1" y="1" width="22" height="22" rx="5" fill="#2166a6"/><text x="12" y="12" dy=".35em" fill="#fff" font-family="Arial, sans-serif" font-size="14" font-weight="700" text-anchor="middle">52</text>',
      "enshan": '<rect x="1" y="1" width="22" height="22" rx="5" fill="#267349"/><text x="12" y="12" dy=".35em" fill="#fff" font-family="Arial, sans-serif" font-size="17" font-weight="700" text-anchor="middle">恩</text>',
      "linuxdo": '<circle cx="12" cy="12" r="11" fill="#f2c54b"/><path d="M2 12h20v4H3z" fill="#f5f5f5"/><path d="M3 16h18a11 11 0 0 1-18 0z" fill="#222"/>',
      "github": '<circle cx="12" cy="12" r="11" fill="#24292f"/><path fill="#fff" d="M12 4a7 7 0 0 0-2.2 13.6c.3.1.5-.1.5-.4v-1.4c-2 .4-2.5-.8-2.7-1.3-.1-.4-.6-1.1-1-1.3-.3-.2-.7-.5 0-.5.7 0 1.2.7 1.4 1 .8 1.3 2 1 2.4.8.1-.5.3-.9.6-1.1-1.6-.2-3.4-.8-3.4-3.5 0-.8.3-1.5.8-2-.1-.2-.4-1 .1-2.1 0 0 .7-.2 2.2.8a7.7 7.7 0 0 1 4 0c1.5-1 2.2-.8 2.2-.8.5 1.1.2 1.9.1 2.1.5.5.8 1.2.8 2 0 2.7-1.8 3.3-3.4 3.5.3.2.6.7.6 1.4v2.4c0 .3.2.5.5.4A7 7 0 0 0 12 4z"/>',
      "xhs": '<rect x="1" y="1" width="22" height="22" rx="5" fill="#ff2442"/><text x="12" y="12" dy=".35em" fill="#fff" font-family="Arial, sans-serif" font-size="7.5" font-weight="700" text-anchor="middle">小红书</text>',
      "bili": '<rect x="2" y="6" width="20" height="16" rx="5" fill="#00a1d6"/><path d="m8 2 4 4 4-4" fill="none" stroke="#00a1d6" stroke-width="2" stroke-linecap="round"/><path d="m6.5 13 3-1m5 0 3 1m-7 4 1.5 1 1.5-1" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>',
      "youtube": '<rect x="1" y="4" width="22" height="16" rx="5" fill="#FF0033"/><path fill="#fff" d="m10 8 7 4-7 4z"/>',
      "x": '<rect x="1" y="1" width="22" height="22" rx="5" fill="#111"/><path fill="#fff" d="M5 5h4.2l3.7 5 4.3-5h2l-5.4 6.3 5.7 7.7h-4.2l-4-5.4-4.6 5.4h-2l5.7-6.7L5 5zm3 1.5 8.1 11h1L9 6.5z"/>',
      "doubao": '<rect x="1" y="1" width="22" height="22" rx="6" fill="#e8edff"/><path d="M4 10a8 8 0 0 1 16 0v4a8 8 0 0 1-16 0z" fill="#26202b"/><ellipse cx="12" cy="13" rx="6.4" ry="6" fill="#ffe1c4"/><path d="M6 8q5 2 6-2 1 4 6 2v3H6z" fill="#26202b"/><circle cx="9.5" cy="13" r="1" fill="#39272a"/><circle cx="14.5" cy="13" r="1" fill="#39272a"/><path d="M10 16q2 2 4 0" fill="none" stroke="#c16c64" stroke-width="1.2"/>',
      "qianwen": '<rect x="1" y="1" width="22" height="22" rx="6" fill="#6655E9"/><path d="M12 3.5 20 8l-1.8 9.2L12 21 4 16l1.8-9.2zM12 7l-5 3v5l5 3 5-3v-5z" fill="#fff" fill-rule="evenodd"/><path d="m12 7 5 3-5 3-5-3zm0 6v5" fill="none" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/>',
      "deepseek": '<path fill="#4d6bfe" d="M2 8c5 1 6 5 11 4 3-.5 4-4 5-7 1 2 3 3 5 3-1 3-3 4-5 4-1 6-5 9-10 8-4-1-6-5-6-12z"/><path d="M3 12c4 5 9 5 13 1" fill="none" stroke="#fff" stroke-width="1.1"/><circle cx="7.5" cy="12" r="1" fill="#fff"/>',
      "kimi": '<rect x="1" y="1" width="22" height="22" rx="6" fill="#171b27"/><path fill="#fff" d="M6 5h3v7l6-7h4l-6.4 7 6.6 7h-4L9 12v7H6z"/><path fill="#57a3ff" d="m15 5 4 0-3 3z"/>',
      "glm": '<rect x="1" y="1" width="22" height="22" rx="5" fill="#3867d6"/><text x="12" y="12" dy=".35em" fill="#fff" font-family="Arial, sans-serif" font-size="9" font-weight="700" text-anchor="middle">GLM</text>',
      "hunyuan": '<rect x="1" y="1" width="22" height="22" rx="6" fill="#2468d8"/><path d="M12 18C7 22 2 13 6 8c2-3 5-1 6 1 1-2 5-4 7-1 4 5-1 14-7 10zm0-9c-5 8-5 10 0 9 5 1 5-1 0-9z" fill="none" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/>',
      "chatgpt": '<rect x="1" y="1" width="22" height="22" rx="6" fill="#16806d"/><g fill="none" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"><path transform="rotate(0 12 12)" d="M12 5.6c3-1.8 6.5.5 6.5 3.8v4.1L12 17.2l-3.3-1.9v-4l6.5-3.7"/><path transform="rotate(60 12 12)" d="M12 5.6c3-1.8 6.5.5 6.5 3.8v4.1L12 17.2l-3.3-1.9v-4l6.5-3.7"/><path transform="rotate(120 12 12)" d="M12 5.6c3-1.8 6.5.5 6.5 3.8v4.1L12 17.2l-3.3-1.9v-4l6.5-3.7"/><path transform="rotate(180 12 12)" d="M12 5.6c3-1.8 6.5.5 6.5 3.8v4.1L12 17.2l-3.3-1.9v-4l6.5-3.7"/><path transform="rotate(240 12 12)" d="M12 5.6c3-1.8 6.5.5 6.5 3.8v4.1L12 17.2l-3.3-1.9v-4l6.5-3.7"/><path transform="rotate(300 12 12)" d="M12 5.6c3-1.8 6.5.5 6.5 3.8v4.1L12 17.2l-3.3-1.9v-4l6.5-3.7"/></g>',
      "gemini": '<path fill="#4285f4" d="M12 1c1.5 6.3 4.7 9.5 11 11-6.3 1.5-9.5 4.7-11 11C10.5 16.7 7.3 13.5 1 12 7.3 10.5 10.5 7.3 12 1z"/><path fill="#8e68df" d="M12 1c1 5 3 8 7 10-4 1-6 2-7 4-1-5-4-7-7-8 3-2 5-3 7-6z"/>',
      "muse": '<rect x="1" y="1" width="22" height="22" rx="5" fill="#5b5bd6"/><text x="12" y="12" dy=".35em" fill="#fff" font-family="Arial, sans-serif" font-size="15" font-weight="700" text-anchor="middle">M</text>',
      "claude": '<rect x="1" y="1" width="22" height="22" rx="6" fill="#D97757"/><g stroke="#fff" stroke-width="1.8" stroke-linecap="round"><path transform="rotate(0 12 12)" d="M12 5v4.4"/><path transform="rotate(30 12 12)" d="M12 5v4.4"/><path transform="rotate(60 12 12)" d="M12 5v4.4"/><path transform="rotate(90 12 12)" d="M12 5v4.4"/><path transform="rotate(120 12 12)" d="M12 5v4.4"/><path transform="rotate(150 12 12)" d="M12 5v4.4"/><path transform="rotate(180 12 12)" d="M12 5v4.4"/><path transform="rotate(210 12 12)" d="M12 5v4.4"/><path transform="rotate(240 12 12)" d="M12 5v4.4"/><path transform="rotate(270 12 12)" d="M12 5v4.4"/><path transform="rotate(300 12 12)" d="M12 5v4.4"/><path transform="rotate(330 12 12)" d="M12 5v4.4"/></g><circle cx="12" cy="12" r="3.7" fill="#fff"/>',
    };
    function makeServiceIcon(engine){
      const wrap=document.createElement('span');wrap.className='service-icon-wrap';wrap.setAttribute('aria-hidden','true');
      const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('class','service-icon');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('focusable','false');
      const artwork=serviceIconSVG[engine.id];
      if(artwork){svg.innerHTML=artwork;wrap.append(svg);}else{
        const mark=document.createElement('span');mark.className='mark';mark.textContent=engine.mark;mark.style.backgroundColor=engine.color;if(engine.mark.length>1)mark.dataset.small='';wrap.append(mark);
      }
      return wrap;
    }
    const actionIconPaths = {
      search:'<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/>',
      forum:'<path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H6l-3 2v-5.5A7.5 7.5 0 1 1 20 11.5Z"/><path d="M8 10h8M8 14h5"/>',
      video:'<rect x="3" y="5" width="13" height="14" rx="2"/><path d="m16 10 5-3v10l-5-3z"/>',
      sparkles:'<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/><path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z"/>',
      tools:'<path d="M14.7 6.3a5 5 0 0 0-6.4 6.4L3 18l3 3 5.3-5.3a5 5 0 0 0 6.4-6.4L14 13l-3-3 3.7-3.7Z"/>',
      qr:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v2M14 20h2M18 18h3v3"/>',
      save:'<path d="M12 3v12m-5-5 5 5 5-5"/><path d="M5 17v4h14v-4"/>',
      refresh:'<path d="M20 7v5h-5"/><path d="M4.8 9A8 8 0 0 1 18 5l2 2M4 17v-5h5"/><path d="M19.2 15A8 8 0 0 1 6 19l-2-2"/>',
      play:'<path d="m8 5 11 7-11 7V5Z"/>',
      stop:'<rect x="5" y="5" width="14" height="14" rx="2"/>',
      copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
      capture:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M8 4 9 2h6l1 2"/>',
      image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
      scroll:'<path d="M12 3v18m-7-7 7 7 7-7"/>'
    };
    function makeActionIcon(name){
      const wrap=document.createElement('span');wrap.className='ui-icon';wrap.setAttribute('aria-hidden','true');
      const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('fill','none');svg.setAttribute('stroke','currentColor');svg.setAttribute('stroke-width','1.8');svg.setAttribute('stroke-linecap','round');svg.setAttribute('stroke-linejoin','round');svg.innerHTML=actionIconPaths[name]||actionIconPaths.search;wrap.append(svg);return wrap;
    }
    const host = document.createElement('div'); host.id='ac-search-switcher'; host.hidden=true;
    const root=host.attachShadow({mode:'open'});
    root.innerHTML=`<style>
      :host{all:initial!important;position:fixed!important;left:max(10px,env(safe-area-inset-left,0px))!important;top:48%!important;transform:translateY(-50%)!important;z-index:2147483000!important;font:13px/1.4 -apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif!important;color:#182334!important;--bg:#fff;--line:#dfe5ee;--muted:#677385;--hover:#f1f5fb;--accent:#2563eb;max-width:calc(100vw - 24px)!important;isolation:isolate!important}
      :host([hidden]){display:none!important}
      :host([data-dark]){color:#e6ebf4!important;--bg:#20242c;--line:#414854;--muted:#aab3c2;--hover:#303744;--accent:#93b9ff}
      *,*::before,*::after{box-sizing:border-box}button,a{font:inherit;color:inherit;-webkit-tap-highlight-color:transparent;touch-action:manipulation}button{cursor:pointer}button:focus-visible,a:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
      .toggle{width:44px;height:44px;border-radius:14px;border:1px solid var(--line);background:var(--bg);display:grid;place-items:center;box-shadow:0 3px 12px #0f172a14;padding:0}
      .toggle svg{width:23px;height:23px;fill:none;stroke:var(--accent);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
      .panel{width:180px;max-width:calc(100vw - 24px);max-height:calc(100vh - 30px);overflow:auto;overscroll-behavior:contain;background:var(--bg);border:1px solid var(--line);border-radius:15px;padding:7px;box-shadow:0 5px 22px #0f172a18}
      [hidden]{display:none!important}.head{display:flex;align-items:center;gap:6px;justify-content:space-between;padding:3px 4px 7px}.head strong{font-size:12px;color:var(--muted);font-weight:600}.close{background:none;border:0;color:var(--muted);font-size:22px;width:30px;height:30px;border-radius:8px;line-height:1;padding:0}.close:hover{background:var(--hover)}
      .query{font-size:11px;color:var(--muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:0 5px 8px;border-bottom:1px solid var(--line);margin:0 0 4px}
      .categories{display:grid;grid-template-columns:1fr 1fr;gap:4px;margin:5px 0 8px}.category{display:flex;align-items:center;justify-content:center;gap:5px;border:1px solid var(--line);background:var(--bg);border-radius:7px;min-height:34px;padding:5px 2px;color:var(--muted);font-size:11px}.category[aria-pressed=true]{color:var(--accent);border-color:var(--accent);background:var(--hover);font-weight:700}.category:hover{background:var(--hover)}nav{display:grid;gap:3px}.hint{font-size:10px;color:var(--muted);padding:6px 4px 2px;line-height:1.5;margin:0}.label{overflow:hidden;text-overflow:ellipsis}.ui-icon{display:inline-grid;place-items:center;width:17px;height:17px;flex:0 0 17px;color:var(--muted)}.ui-icon svg{display:block;width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.category .ui-icon{width:15px;height:15px;flex-basis:15px}.category .ui-icon svg{width:15px;height:15px}.engine-section{grid-column:1/-1;padding:8px 6px 4px;color:var(--muted);font-size:10px;font-weight:700;letter-spacing:.04em}.engine-section[data-divider]{border-top:1px solid var(--line);margin-top:5px;padding-top:10px}a{display:flex;align-items:center;gap:8px;min-height:39px;border-radius:9px;padding:5px 6px;text-decoration:none!important;white-space:nowrap;cursor:pointer;border:1px solid transparent}a:hover,a:focus-visible{background:var(--hover)}a[aria-current=page]{background:var(--hover);border-color:var(--line);cursor:default;color:var(--accent)}.mark{display:grid;place-items:center;width:26px;height:26px;flex:0 0 26px;color:#fff;border-radius:7px;font-weight:700;font-size:14px}.mark[data-small]{font-size:10px}.service-icon-wrap{position:relative;display:grid;place-items:center;width:28px;height:28px;flex:0 0 28px;border-radius:7px;overflow:hidden;background:var(--hover)}.service-icon{display:block;width:22px;height:22px;flex:none;overflow:hidden}.service-icon-wrap .mark{width:26px;height:26px}.label{font-size:12px;font-weight:500}.current{margin-left:auto;font-size:10px;color:var(--accent)}
      :host([data-compact]){left:max(5px,env(safe-area-inset-left,0px))!important;top:auto!important;bottom:calc(105px + env(safe-area-inset-bottom,0px))!important;transform:none!important}.panel{max-height:calc(100dvh - 140px)}:host([data-compact]) .panel{width:192px}:host([data-compact]) .category{min-height:44px}:host([data-compact]) a{min-height:44px}:host([data-compact]) .close{width:44px;height:44px}
      .copy-query{width:100%;min-height:36px;border:1px solid var(--line);border-radius:8px;background:var(--hover);color:var(--accent);font-size:12px;margin-top:6px;padding:6px;}:host([data-compact]) .copy-query{min-height:44px}
      .category[data-group="4"]{grid-column:1/-1}.tools{display:grid;gap:6px}.tools button,.tools select{font:inherit;color:inherit;background:var(--bg);border:1px solid var(--line);border-radius:8px;min-height:40px;padding:6px;width:100%}.tools button{display:flex;align-items:center;gap:8px;text-align:left}.tools button .ui-icon,.tools a[data-tool="savecapture"] .ui-icon{color:var(--accent)}.tools button:hover{background:var(--hover)}.tools button:disabled{opacity:.5;cursor:default}.tools .tool-detail{border:1px solid var(--line);border-radius:8px;padding:6px;display:grid;gap:6px}.tools canvas{display:block;width:100%;height:auto;image-rendering:pixelated;background:white}.tools label,.tools output{font-size:11px;color:var(--muted)}.tools textarea{width:100%;min-height:78px;resize:vertical;font:11px/1.4 sans-serif;background:var(--bg);color:inherit;border:1px solid var(--line);border-radius:5px}.tools [hidden]{display:none!important}.image-list{display:grid;gap:8px;max-height:280px;overflow:auto}.image-list img{width:100%;max-height:100px;object-fit:contain}.image-list a{white-space:normal;overflow-wrap:anywhere;display:block;font-size:11px}.tools input[type=range]{width:100%}
      @media(prefers-reduced-motion:reduce){*{transition:none!important}}
    </style><button class="toggle" type="button" aria-label="切换搜索引擎" aria-expanded="false" title="切换搜索引擎"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="5.5"/><path d="m14 14 4 4M16 5h5m-2-2 2 2-2 2M3 20h5m-3-2-2 2 2 2"/></svg></button><section class="panel" aria-label="搜索引擎快捷切换" hidden><div class="head"><strong>切换搜索引擎</strong><button type="button" class="close" aria-label="收起搜索引擎">×</button></div><p class="query"></p><div class="categories" role="group" aria-label="搜索分类"></div><nav aria-label="搜索引擎列表"></nav><button class="copy-query" type="button" hidden>复制当前关键词</button><div class="tools" hidden><button type="button" data-tool="qr" data-icon="qr">网页生成二维码</button><div class="tool-detail" data-detail="qr" hidden><canvas aria-label="当前网页二维码"></canvas><button type="button" data-tool="saveqr" data-icon="save">保存二维码 PNG</button></div><button type="button" data-tool="refresh" data-icon="refresh">网页自动刷新</button><div class="tool-detail" data-detail="refresh" hidden><label>刷新间隔 <select aria-label="刷新间隔"><option value="15">15 秒</option><option value="30">30 秒</option><option value="60" selected>1 分钟</option><option value="300">5 分钟</option><option value="600">10 分钟</option></select></label><button type="button" data-tool="start" data-icon="play">开启自动刷新</button><button type="button" data-tool="stop" data-icon="stop" disabled>停止自动刷新</button><output aria-live="off">未开启</output></div><button type="button" data-tool="copy" data-icon="copy">复制标题及链接</button><textarea aria-label="手动复制标题及链接" readonly hidden></textarea><button type="button" data-tool="capture" data-icon="capture">网页长截图</button><div class="tool-detail" data-detail="capture" hidden><label>本地长图（已加载内容；部分跨域图片可能缺失）</label><button type="button" data-tool="makecapture" data-icon="image">生成长图 PNG</button><a data-tool="savecapture" data-icon="save" hidden>保存长图 PNG</a></div><button type="button" data-tool="images" data-icon="image">网页图片提取</button><div class="tool-detail" data-detail="images" hidden><button type="button" data-tool="scanimages" data-icon="refresh">重新提取</button><button type="button" data-tool="copyimages" data-icon="copy">复制图片链接</button><label class="image-count"></label><div class="image-list"></div></div><button type="button" data-tool="scroll" data-icon="scroll">页面自动滚动</button><div class="tool-detail" data-detail="scroll" hidden><label>速度（像素/秒）<input type="range" min="20" max="300" step="10" value="80" aria-label="滚动速度"></label><output class="scroll-speed">80 px/s</output><button type="button" data-tool="scrollstart" data-icon="play">开始滚动</button><button type="button" data-tool="scrollstop" data-icon="stop" disabled>停止滚动</button></div><p class="hint tool-status" aria-live="polite"></p></div><p class="hint" aria-live="polite">点击后使用当前关键词搜索</p></section>`;
    const toggle=root.querySelector('.toggle'), panel=root.querySelector('.panel'), query=root.querySelector('.query'), nav=root.querySelector('nav');
    const links=new Map(), categoryButtons=[];
    const copyQuery=root.querySelector('.copy-query');
    const hint=root.querySelector('section > p.hint:last-child');
    copyQuery.prepend(makeActionIcon('copy'));
    const aiHint='携带关键词跳转；若未自动填入，请先复制再粘贴。可能需要登录。';
    let activeGroup=0;
    const tools=root.querySelector('.tools'), status=tools.querySelector('.tool-status');
    tools.querySelectorAll('[data-icon]').forEach(node=>node.prepend(makeActionIcon(node.dataset.icon)));
    const findTool=id=>tools.querySelector('[data-tool="'+id+'"]');
    const detail=id=>tools.querySelector('[data-detail="'+id+'"]');
    const canvas=tools.querySelector('canvas'), manual=tools.querySelector('textarea'), interval=tools.querySelector('select'), output=tools.querySelector('output');
    const refreshKey='ACSearchQuickRefreshV1';
    let refreshState=null, refreshTimer=null, qrURL='';
    function storeRefresh(value){try{if(value)sessionStorage.setItem(refreshKey,JSON.stringify(value));else sessionStorage.removeItem(refreshKey);return true;}catch{return false;}}
    function stopRefresh(){refreshState=null;if(refreshTimer!==null)clearInterval(refreshTimer);refreshTimer=null;storeRefresh(null);syncRefresh();}
    function syncRefresh(){
      if(refreshState&&refreshState.url!==location.href){stopRefresh();return;}
      const running=!!refreshState;findTool('start').disabled=running;findTool('stop').disabled=!running;interval.disabled=running;
      output.textContent=running?'距下次刷新 '+Math.max(0,Math.ceil((refreshState.due-Date.now())/1000))+' 秒':'未开启';
    }
    function tickRefresh(){if(!refreshState)return;syncRefresh();if(!refreshState)return;if(Date.now()>=refreshState.due){if(document.hidden)return;refreshState.due=Date.now()+refreshState.seconds*1000;if(!storeRefresh(refreshState)){stopRefresh();status.textContent='无法保存刷新状态，已停止。';return;}location.reload();}}
    function armRefresh(state){refreshState=state;interval.value=String(state.seconds);detail('refresh').hidden=false;if(refreshTimer!==null)clearInterval(refreshTimer);refreshTimer=setInterval(tickRefresh,500);syncRefresh();}
    try{const state=JSON.parse(sessionStorage.getItem(refreshKey)||'null');if(state&&state.url===location.href&&[15,30,60,300,600].includes(state.seconds)){state.due=Date.now()+state.seconds*1000;armRefresh(state);}else storeRefresh(null);}catch{}
    findTool('refresh').addEventListener('click',()=>{detail('refresh').hidden=!detail('refresh').hidden;syncRefresh();});
    findTool('start').addEventListener('click',()=>{const seconds=Number(interval.value);if(![15,30,60,300,600].includes(seconds))return;const state={url:location.href,seconds,due:Date.now()+seconds*1000};if(!storeRefresh(state)){status.textContent='浏览器不允许会话存储，无法开启。';return;}armRefresh(state);status.textContent='已开启；切换网址或停止按钮可关闭。后台标签页暂停刷新。';});
    findTool('stop').addEventListener('click',()=>{stopRefresh();status.textContent='已停止自动刷新。';});
    function renderQR(){const url=location.href;const qr=acLocalQR(url), n=qr.getModuleCount(), scale=Math.max(3,Math.ceil(320/(n+8)));canvas.width=canvas.height=(n+8)*scale;const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.fillStyle='#000';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(qr.isDark(y,x))ctx.fillRect((x+4)*scale,(y+4)*scale,scale,scale);qrURL=url;}
    findTool('qr').addEventListener('click',()=>{if(!detail('qr').hidden){detail('qr').hidden=true;return;}try{renderQR();detail('qr').hidden=false;status.textContent='二维码已在本地生成，未上传网址。';}catch{detail('qr').hidden=true;status.textContent='二维码生成失败，网址可能过长。';}});
    findTool('saveqr').addEventListener('click',()=>{try{if(qrURL!==location.href)renderQR();const a=document.createElement('a');a.href=canvas.toDataURL('image/png');a.download='webpage-qr.png';a.click();}catch{status.textContent='保存失败，可尝试截图。';}});
    findTool('copy').addEventListener('click',async()=>{const value=document.title+'\n'+location.href;let copied=false;manual.hidden=true;try{await navigator.clipboard.writeText(value);copied=true;}catch{}if(!copied){manual.value=value;manual.hidden=false;manual.focus();manual.select();try{copied=document.execCommand('copy');}catch{}if(copied)manual.hidden=true;}status.textContent=copied?'已复制页面标题及链接。':'请手动复制下方内容。';});
    window.addEventListener('pagehide',()=>{if(refreshTimer!==null)clearInterval(refreshTimer);refreshTimer=null;});
    window.addEventListener('pageshow',()=>{if(refreshState&&refreshTimer===null){refreshState.due=Date.now()+refreshState.seconds*1000;armRefresh(refreshState);}});


    // V2.4.3: local-only page utilities. No extra host permissions.
    let toolPageURL=location.href, captureURL='', imageURLs=[], scrollFrame=0, scrollRunning=false, scrollLast=0, scrollFraction=0;
    const captureLink=findTool('savecapture'), speed=tools.querySelector('input[type=range]');
    function stopScroll(){scrollRunning=false;cancelAnimationFrame(scrollFrame);scrollFrame=0;findTool('scrollstart').disabled=false;findTool('scrollstop').disabled=true;}
    function scrollTick(now){if(!scrollRunning)return;if(document.hidden){stopScroll();return;}const el=document.scrollingElement||document.documentElement;if(el.scrollTop+el.clientHeight>=el.scrollHeight-2){stopScroll();status.textContent='已到页面底部。';return;}if(scrollLast){scrollFraction+=Math.min(100,now-scrollLast)*Number(speed.value)/1000;const step=Math.floor(scrollFraction);if(step){el.scrollTop+=step;scrollFraction-=step;}}scrollLast=now;scrollFrame=requestAnimationFrame(scrollTick);}
    speed.addEventListener('input',()=>{tools.querySelector('.scroll-speed').textContent=speed.value+' px/s';});
    findTool('scroll').addEventListener('click',()=>{detail('scroll').hidden=!detail('scroll').hidden;});
    findTool('scrollstart').addEventListener('click',()=>{if(scrollRunning)return;scrollRunning=true;scrollLast=0;scrollFraction=0;findTool('scrollstart').disabled=true;findTool('scrollstop').disabled=false;scrollFrame=requestAnimationFrame(scrollTick);status.textContent='自动滚动已开启；手动滚动、切换标签或 Esc 可停止。';});
    findTool('scrollstop').addEventListener('click',()=>{stopScroll();status.textContent='已停止自动滚动。';});
    document.addEventListener('visibilitychange',()=>{if(document.hidden)stopScroll();});
    for(const event of ['wheel','touchstart'])document.addEventListener(event,e=>{if(scrollRunning&&!e.composedPath().includes(host))stopScroll();},{passive:true});
    document.addEventListener('keydown',e=>{if(e.key==='Escape')stopScroll();});
    function collectImages(){const urls=new Set();function add(value){try{const u=new URL(value,location.href);if(['http:','https:','data:','blob:'].includes(u.protocol)&&value)urls.add(u.href);}catch{}}
      for(const img of document.images){if(img.closest('#ac-search-switcher'))continue;const r=img.getBoundingClientRect();if(r.width<16||r.height<16||getComputedStyle(img).visibility==='hidden'||!img.getClientRects().length)continue;add(img.currentSrc||img.src);}
      for(const el of Array.from(document.querySelectorAll('body *')).slice(0,12000)){if(!el.getClientRects().length)continue;const r=el.getBoundingClientRect();if(r.width<32||r.height<32)continue;const bg=getComputedStyle(el).backgroundImage;for(const m of bg.matchAll(/url\(["']?(.*?)["']?\)/g))add(m[1]);}
      imageURLs=Array.from(urls);const list=tools.querySelector('.image-list');list.replaceChildren();for(const url of imageURLs.slice(0,200)){const item=document.createElement('div'), a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.referrerPolicy='no-referrer';a.textContent='打开原图';const img=document.createElement('img');img.loading='lazy';img.referrerPolicy='no-referrer';img.src=url;img.alt='图片预览';item.append(img,a);list.append(item);}tools.querySelector('.image-count').textContent='共 '+imageURLs.length+' 张，预览最多 200 张';status.textContent='已提取当前已加载的图片链接。';}
    findTool('images').addEventListener('click',()=>{detail('images').hidden=!detail('images').hidden;if(!detail('images').hidden)collectImages();});
    findTool('scanimages').addEventListener('click',collectImages);
    findTool('copyimages').addEventListener('click',async()=>{if(!imageURLs.length){status.textContent='未找到图片。';return;}const text=imageURLs.join('\n');try{await navigator.clipboard.writeText(text);status.textContent='已复制图片链接。';}catch{manual.value=text;manual.hidden=false;manual.focus();manual.select();status.textContent='请手动复制图片链接。';}});
    function embeddedImage(img){try{if(!img.complete||!img.naturalWidth)return '';const c=document.createElement('canvas'), scale=Math.min(1,1600/Math.max(img.naturalWidth,img.naturalHeight));c.width=Math.max(1,Math.round(img.naturalWidth*scale));c.height=Math.max(1,Math.round(img.naturalHeight*scale));c.getContext('2d').drawImage(img,0,0,c.width,c.height);return c.toDataURL('image/png');}catch{return '';}}
    async function makeLongCapture(){const button=findTool('makecapture');button.disabled=true;captureLink.hidden=true;status.textContent='正在本地生成长图…';if(captureURL){URL.revokeObjectURL(captureURL);captureURL='';}try{
      const el=document.scrollingElement||document.documentElement,w=Math.max(1,document.documentElement.clientWidth),h=Math.max(1,el.scrollHeight);const scale=Math.min(1,8192/w,16384/h,Math.sqrt(24000000/(w*h)));if(scale<0.2)throw Error('页面过长，请使用浏览器原生整页截图。');let count=0,missing=0;
      function clone(node){if(node.nodeType===3)return document.createTextNode(node.nodeValue);if(node.nodeType!==1)return null;if(++count>12000)throw Error('页面节点过多，请使用浏览器原生整页截图。');if(node===host||node.matches('script,style,link,iframe,object,embed,noscript,video,audio,canvas,svg'))return null;const cs=getComputedStyle(node);if(cs.display==='none'||cs.visibility==='hidden'||cs.position==='fixed'||cs.position==='sticky')return null;
        const out=document.createElementNS('http://www.w3.org/1999/xhtml',node.tagName.toLowerCase());for(const prop of cs){let value=cs.getPropertyValue(prop);if(/url\(/i.test(value))value='none';try{out.style.setProperty(prop,value);}catch{}}out.style.setProperty('animation','none');out.style.setProperty('transition','none');out.style.setProperty('content-visibility','visible');if(node.tagName==='IMG'){const data=embeddedImage(node);if(data)out.setAttribute('src',data);else{missing++;out.setAttribute('alt',node.alt||'图片不可嵌入');}}else if(node.tagName==='INPUT'||node.tagName==='TEXTAREA'){out.textContent=node.value||'';}else for(const child of node.childNodes){const c=clone(child);if(c)out.append(c);}return out;}
      const body=clone(document.body);if(!body)throw Error('无法读取页面');body.style.setProperty('margin','0');body.style.setProperty('width',w+'px');body.style.setProperty('height','auto');body.style.setProperty('overflow','visible');const xml=new XMLSerializer().serializeToString(body);const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'"><foreignObject width="100%" height="100%">'+xml+'</foreignObject></svg>';const img=new Image();await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('渲染超时')),15000);img.onload=()=>{clearTimeout(timer);resolve();};img.onerror=()=>{clearTimeout(timer);reject(Error('浏览器不支持本地页面渲染'));};img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);});const c=document.createElement('canvas');c.width=Math.max(1,Math.floor(w*scale));c.height=Math.max(1,Math.floor(h*scale));const ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(img,0,0,c.width,c.height);const blob=await new Promise((resolve,reject)=>{try{c.toBlob(b=>b?resolve(b):reject(Error('PNG 编码失败')),'image/png');}catch(e){reject(e);}});captureURL=URL.createObjectURL(blob);captureLink.href=captureURL;captureLink.download='webpage-long.png';captureLink.hidden=false;status.textContent='已生成 '+c.width+' × '+c.height+' 长图'+(missing?'；'+missing+' 张图片无法嵌入':'')+'。部分网页样式可能有差异。';
      }catch(e){status.textContent='长图生成失败：'+(e.message||e)+'。可使用 Edge 网页捕获或浏览器整页截图。';}finally{button.disabled=false;}}
    findTool('capture').addEventListener('click',()=>{detail('capture').hidden=!detail('capture').hidden;});findTool('makecapture').addEventListener('click',makeLongCapture);
    window.addEventListener('pagehide',()=>{stopScroll();if(captureURL)URL.revokeObjectURL(captureURL);captureURL='';captureLink.hidden=true;});

    const categories=root.querySelector('.categories');
    function selectGroup(index){
      activeGroup=index;
      for(const [i,b] of categoryButtons.entries())b.setAttribute('aria-pressed',String(i===index));
      for(const engine of engines){const a=links.get(engine.id);if(a)a.hidden=engine.group!==index;}
      for(const section of nav.querySelectorAll('.engine-section'))section.hidden=index!==Number(section.dataset.group);
      copyQuery.hidden=index!==3;
      tools.hidden=index!==4;
      if(index===4) syncRefresh();
      hint.textContent=index===1?'V2EX、吾爱、恩山使用 Google 站点限定搜索':index===3?aiHint:index===4?'仅操作当前网页，不上传链接':'点击后使用当前关键词搜索';
    }
    const categoryIcons=['search','forum','video','sparkles','tools'];
    for(const [i,name] of groups.entries()){
      const b=document.createElement('button');b.type='button';b.className='category';b.dataset.group=String(i);b.append(makeActionIcon(categoryIcons[i]),document.createTextNode(name));b.setAttribute('aria-pressed',String(i===0));b.addEventListener('click',()=>selectGroup(i));categories.append(b);categoryButtons.push(b);
    }
    for(const engine of engines){
      if(engine.section){const section=document.createElement('div');section.className='engine-section';section.dataset.group=String(engine.group);if(engine.dividerBefore)section.dataset.divider='';section.textContent=engine.section;nav.append(section);}
      const a=document.createElement('a');a.dataset.engine=engine.id;a.referrerPolicy='no-referrer';if(engine.prefix)a.title=engine.label+' · Google 站点限定搜索';
      const iconWrap=makeServiceIcon(engine);
      const label=document.createElement('span');label.className='label';label.textContent=engine.label;
      const current=document.createElement('span');current.className='current';current.textContent='当前';current.hidden=true;
      a.append(iconWrap,label,current);nav.append(a);links.set(engine.id,a);
      a.addEventListener('click',e=>{const value=readQuery();if(!value||engine.id===CONST.options.siteName){e.preventDefault();return;}a.href=destination(engine,value);setOpen(false);});
    }
    copyQuery.addEventListener('click',async()=>{
      const value=readQuery();if(!value)return;
      let copied=false;
      try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(value);copied=true;}}catch(e){}
      if(!copied){
        const field=document.createElement('textarea');field.value=value;
        field.style.cssText='position:fixed;left:0;top:0;opacity:0;pointer-events:none;';
        field.setAttribute('readonly','');document.body.append(field);
        try{field.select();field.setSelectionRange(0,value.length);copied=document.execCommand('copy');}catch(e){}finally{field.remove();}
      }
      if(activeGroup===3)hint.textContent=copied?'已复制关键词，打开 AI 后可直接粘贴。':'复制失败，请手动复制搜索框里的关键词。';
    });
    selectGroup(activeGroup);
    function readQuery(){
      const p=new URLSearchParams(location.search), path=location.pathname, site=CONST.options.siteName;
      let keys=[];
      if(site==='baidu' && baiduSearchPath(path))keys=['wd','word','q'];
      else if(site==='google'&&path==='/search')keys=['q'];
      else if(site==='bing'&&path==='/search')keys=['q'];
      else if(site==='duck'&&/^\/(?:html\/?|lite\/?)?$/.test(path))keys=['q'];
      else if(site==='brave'&&path==='/search')keys=['q'];
      else if(site==='yahoo'&&path==='/search')keys=['p'];
      else if(site==='haosou'&&/^\/s\/?$/.test(path))keys=['q'];
      else if(site==='google_scholar'&&path==='/scholar')keys=['q'];
      else if(site==='baidu_xueshu'&&/^\/s\/?$/.test(path))keys=['wd','word','q'];
      for(const k of keys){const value=p.get(k);if(value&&value.trim())return value.trim();}
      return '';
    }
    function destination(engine,value){const u=new URL(engine.url);u.searchParams.set(engine.param,(engine.prefix||'')+value);return u.href;}
    function setOpen(open){panel.hidden=!open;toggle.hidden=open;toggle.setAttribute('aria-expanded',String(open));}
    let lastSignature='', userToggled=false;
    const wide=matchMedia('(min-width: 1240px)');
    function compact(){return acMobile||!wide.matches||!['baidu','google','bing','duck','brave','yahoo'].includes(CONST.options.siteName)||Number(CONST.curConfig.adsStyleMode)!==2||!CONST.curConfig.adsStyleEnable;}
    function update(){
      if(toolPageURL!==location.href){stopScroll();toolPageURL=location.href;if(captureURL)URL.revokeObjectURL(captureURL);captureURL='';captureLink.hidden=true;imageURLs=[];tools.querySelector('.image-list').replaceChildren();detail('images').hidden=true;}
      syncRefresh();if(qrURL&&qrURL!==location.href){detail('qr').hidden=true;qrURL='';} 
      const value=readQuery(), site=CONST.options.siteName, small=compact(), dark=!!CONST.curConfig.isDarkModeEnable;
      const enabled=CONST.curConfig.searchSwitcherEnable!==false;
      const signature=JSON.stringify([value,site,small,dark,enabled,location.href]);
      if(signature===lastSignature)return;lastSignature=signature;
      host.hidden=!enabled||!value;host.toggleAttribute('data-compact',small);host.toggleAttribute('data-dark',dark);
      if(!value||!enabled){stopScroll();if(refreshState)stopRefresh();setOpen(false);return;}
      query.textContent=value;query.title=value;
      for(const engine of engines){const a=links.get(engine.id), active=engine.id===site;a.querySelector('.current').hidden=!active;if(active){a.removeAttribute('href');a.setAttribute('aria-current','page');a.setAttribute('aria-disabled','true');a.tabIndex=-1;}else{a.href=destination(engine,value);a.removeAttribute('aria-current');a.removeAttribute('aria-disabled');a.removeAttribute('tabindex');}}
      if(!userToggled)setOpen(!small);
    }
    toggle.addEventListener('click',()=>{userToggled=true;update();setOpen(true);root.querySelector('a[href]:not([hidden])')?.focus({preventScroll:true});});
    root.querySelector('.close').addEventListener('click',()=>{userToggled=true;setOpen(false);toggle.focus({preventScroll:true});});
    document.addEventListener('click',e=>{if(compact()&&!panel.hidden&&!e.composedPath().includes(host)){userToggled=true;setOpen(false);}});
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){userToggled=true;setOpen(false);if(e.composedPath().includes(host))toggle.focus({preventScroll:true});}});
    const onResize=()=>{userToggled=false;update();setOpen(!compact()&&!host.hidden);};
    if(wide.addEventListener)wide.addEventListener('change',onResize);else wide.addListener?.(onResize);
    window.addEventListener('popstate',update);window.addEventListener('pageshow',update);window.addEventListener('hashchange',update);
    // SPA search results can replace the page body or update the URL without a full navigation.
    let lastURL=location.href, pending=false;
    const observer=new MutationObserver(()=>{if(lastURL===location.href&&host.isConnected)return;if(pending)return;pending=true;requestAnimationFrame(()=>{pending=false;lastURL=location.href;if(!host.isConnected&&document.body)document.body.append(host);update();});});
    document.body.append(host);observer.observe(document.documentElement,{childList:true,subtree:true});
    watch(CONST.curConfig,update);update();
  }

  MyApi.safeWaitFunc('body', () => { try { bindSearchSwitcher(); } catch(e) { console.warn('[搜索净化] 快捷栏初始化失败', e); } },20,true);
  if (acMobile && mobileProfiles[CONST.options.siteName]) { startMobile(); return; }

  await (async function () {
    /***Google双列修复***/
    CONST.addIntervalTrigger('google', 'now', (counter) => {
      function findAndMarkP2Line() {

        function markFatherChild(child, father) {
          const child_checkedAttr = child.getAttribute('two-checked') || 0
          const father_checkedAttr = father.getAttribute('two-checked') || 0

          const trueChild = child.querySelector('.A6K0A')
          if(trueChild) {
            trueChild.setAttribute('two-child', 1)
            trueChild.setAttribute('two-checked', +child_checkedAttr + 1)
            father.setAttribute('two-father', 1)
            father.setAttribute('two-checked', +father_checkedAttr + 1)
            return father
          } else {
            return null
          }
        }

        // 检查的事preNode 和 curNode
        // 但是需要先判断curNode和fatherNode有没有
        function getTrueFatherChild(preNode, curNode, fatherNode) {
          const minItemHeight = 60
          const father_curPossible = curNode.offsetHeight > minItemHeight && fatherNode.offsetHeight / curNode.offsetHeight > 1.5
          const father_anotherPossible = [...fatherNode.children].some(one => {
            return one !== curNode && one.offsetHeight > minItemHeight && fatherNode.offsetHeight / one.offsetHeight > 5;
          })
          const fatherNotMain = fatherNode.id === "cnt";

          // 先检查当前父节点是否符合要求
          if (!fatherNotMain && father_curPossible && father_anotherPossible) {
            return markFatherChild(curNode, fatherNode)
          } else {
            const now_curPossible = preNode.offsetHeight > minItemHeight && curNode.offsetHeight / preNode.offsetHeight > 1.5
            const now_anotherPossible = [...curNode.children].some(one => {
              return one !== preNode && one.offsetHeight > minItemHeight && curNode.offsetHeight / one.offsetHeight > 5;
            })
            // 父节点不行的话，那么检查子节点是否符合要求
            if (now_curPossible && now_anotherPossible) {
              return markFatherChild(preNode, curNode)
            }
            return null
          }
        }

        // 标记自身
        function MarkMine(curItem) {
          let maxHeight = 9, curHeight = 1
          let preNode = curItem
          while (curHeight < maxHeight) {
            const fatherNode = curItem.parentNode
            let attrV = curItem.getAttribute('two-checked') || 0
            if (!curItem.hasAttribute('two-checked') || +attrV < 8) {
              const node = getTrueFatherChild(preNode, curItem, fatherNode)
              if (node) {
                return node
              }
            }
            curItem.setAttribute('two-checked', +attrV + 1)
            preNode = curItem
            curItem = fatherNode
            curHeight++
          }
          return null
        }

        const gList = document.querySelectorAll(".g:not([two-checked*='8']), .cUnQKe:not([two-checked*='8']), .Ww4FFb:not([two-checked*='8'])")

        return [...gList].filter(one => MarkMine(one))
      }

      const valid = location.href.search(/(&|\?)(q|kw)=/) >= 0 ||
        document.querySelector(".g, div[two-father]")

      if (counter % 4 === 0) {
        if (CONST.curConfig.useBaiduLogo) {
          PageFunc.GoogleInBaiduMode()
        }
        if (CONST.curConfig.isAdsEnable) {
          PageFunc.removeAds.removeGoogleAd()
        }
      }

      if (!valid) {
        CONST.curConfig.enableCSS = false
        return
      }
      findAndMarkP2Line()

    }, 150, 10000000)
    /***Baidu***/
    CONST.addIntervalTrigger('baidu', 'body', () => {
      // 没有(百度搜索结果的标志-[存在]百度的内容) return;
      const valid = location.href.search(/(&|\?)(wd|word)=/) >= 0 ||
        document.querySelector("#content_left") || (document.querySelector('.s_form')?.offsetHeight ?? Infinity) < 100
      if (!valid) {
        console.mylog('无效页面，不存在搜索结构')
        CONST.curConfig.enableCSS = false
        return
      }
      if (CONST.curConfig.isAdsEnable) {
        PageFunc.removeAds.removeBaiduAd()
      }
      if (CONST.curConfig.doRemoveSug) { // 不启用移动预测[默认]
        PageFunc.acSetCookie("ORIGIN", 2, "www.baidu.com");
        PageFunc.acSetCookie("ISSW", 1);
        PageFunc.acSetCookie("ISSW", 1, "www.baidu.com");
      }
      if (location.href.includes("tn=news")) {
        if (!document.body.hasAttribute('news')) document.body.setAttribute("news", "1");
      } else {
        document.body.removeAttribute("news");
      }
    }, 300, 10000000)
    /***Haosou***/
    CONST.addIntervalTrigger('haosou', 'body', () => {
      if (CONST.curConfig.isAdsEnable) {
        PageFunc.removeAds.removeHaosouAd()
      }
    }, 300, 10000000)
    /***Bing***/
    CONST.addIntervalTrigger('bing', 'body', () => {
      if (CONST.curConfig.isAdsEnable) {
        PageFunc.removeAds.removeBingAd()
      }
      PageFunc.bingAutoScrollFix()
      PageFunc.bingFaviconPagerFix()
    }, 300, 10000000)
    /***Brave***/
    CONST.addIntervalTrigger('brave', 'body', () => {
      if (CONST.curConfig.isAdsEnable) PageFunc.removeAds.removeBraveAd();
    }, 300, 10000000)
    /***Yahoo***/
    CONST.addIntervalTrigger('yahoo', 'body', () => {
      if (CONST.curConfig.isAdsEnable) PageFunc.removeAds.removeYahooAd();
    }, 300, 10000000)
    /***DuckDuckgo***/
    CONST.addIntervalTrigger('duck', 'body', () => {
      if (CONST.curConfig.optimizeDuck && !PageFunc.duckSettingsDone && typeof DDG !== 'undefined') {
        PageFunc.duckSettingsDone = true;
        setTimeout(function () {
          MyApi.safeFunc(() => {
            DDG.settings.set("kn", 1, { // 新窗口打开页面
              saveToCloud: true,
              forceTheme: true
            });
            DDG.settings.set("kav", 1, { // 连续显示搜索结果
              saveToCloud: true,
              forceTheme: true
            });
          })
        }, 3000);
      }
    }, 300, 10000000)
    /***All***/
    CONST.addIntervalTrigger('all', 'body', () => {
      markDesktopBaiduRich();
      PageFunc.RedirectHandle()
      if (CONST.curConfig.isFaviconEnable && CONST.options.useItem.FaviconType) { // 显示favicon图标
        // 延迟2秒加载，减少可能出现的问题
        PageFunc.addFavicon([...document.querySelectorAll(CONST.options.useItem.FaviconType)].filter(node=>!isProtectedBaiduTitle(node))); // 添加Favicon显示
      } else {
        document.querySelectorAll(CONST.options.useItem.FaviconType || '#ac-no-favicon').forEach((one) => {
          one.removeAttribute("ac_faviconstatus");
        })
      }
      if (CONST.curConfig.isCounterEnable && CONST.options.useItem.CounterType) {
        PageFunc.addCounter([...document.querySelectorAll(CONST.options.useItem.CounterType)].filter(node=>!isProtectedBaiduTitle(node))); // 显示计数器
      } else {
        document.querySelectorAll(".AC-CounterT").forEach(one => {
          one.parentElement.removeAttribute('SortIndex');
          one.remove()
        })
      }

      // 双列模式下，自动禁用右侧栏
      const hideBaiduFeed = updateDesktopBaiduFeed();
      if (!CONST.curConfig.isRightDisplayEnable || CONST.curConfig.adsStyleMode >= 3 || hideBaiduFeed) {
        document.body.classList.remove("showRight")
      } else {
        if (!document.body.classList.contains('showRight')) {
          document.body.classList.add("showRight")
        }
      }

      updateDesktopCenter(hideBaiduFeed);
      PageBlockFunc.start(true);
    }, 500, 10000000)

    // CONST.enableCSS = 如果生效，那么插入样式表，否则跳过样式表插入
    // CONST.curConfig = 网站配置，同步过来的，以及动态被修改的
    // CONST.options.useItem = 网站的静态选择器  

    MyApi.safeWaitFunc('html', () => {
      acListen('SyncConfig', (key, oldVal, newVal = '{}', remote) => {
        const syncOptions = JSON.parse(newVal)
        CONST.renewConfig(syncOptions)
        if (syncOptions.refreshUrl) MyApi.refreshAfter(500)
      })
      PageFunc.dataChangeFireCallback()
      watch(CONST.curConfig, async () => {
        await CONST.loadSiteCSS()
        PageFunc.dataChangeFireCallback()
      })
      watch(CONST.cssFavionList, () => {
        const baseCSS = '*[data-favicon-t]:before{content:"";display:inline-block;width:16px;height:16px;margin-right:7px;border-radius:3px;background-size:100% 100%;vertical-align:text-top;}'
        CONST.adsCSSList.faviconStyle = Object.entries(CONST.cssFavionList.list).reduce((preCSS, cur) => {
          const [, { tagName = '', url = '' }] = cur
          let nowCSS = ''
          if (url) {
            // https://www.xtwind.com/api/index.php?url=???? 挂了。。。
            // https://statics.dnspod.cn/proxy_favicon/_/favicon?domain=sina.cn
            // www.google.com/s2/favicons?domain=764350177.lofter.com
            //如果地址不正确，那么丢弃
            const imgUrl = "https://favicon.yandex.net/favicon/v2/" + encodeURIComponent(url) + "?size=32"
            nowCSS = tagName + `[data-favicon-t='${url}']:before{background-image: url('${imgUrl}');}`
          }
          return preCSS + nowCSS
        }, baseCSS)
        if (CONST.curConfig.isFaviconEnable && CONST.curConfig.enableCSS) CONST.cssAutoInsert.add('faviconStyle', CONST.adsCSSList.faviconStyle);
      })
    }, 20, true)
    MyApi.safeWaitFunc('body', () => {
      const insertName = CONST.curConfig.enableCSS ? CONST.options.siteName : (CONST.options.siteName + '_nocss')
      if (!document.body.hasAttribute(insertName)) {
        document.body.setAttribute(insertName, '1')
        document.body.classList.add(insertName)
        // 添加 ac-ready 类，允许静默样式淡出展示
        setTimeout(() => {
          document.body.classList.add('ac-ready')
        }, 400)
      }
      markDesktopBaiduRich();
      updateDesktopCenter();
      PageFunc.InsertSettingMenu()
      if (CONST.curConfig.isAutopage) {
        setTimeout(() => {
          PageFunc.pagerBind()
        }, 2000)
      }
    }, 20, true)
  })()
})()
