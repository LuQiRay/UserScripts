// ==UserScript==
// @name         每日签到集合 · 陆柒
// @namespace    Luqi.DailyCheckin
// @version      1.4.8
// @description  WorkBuddy、V2EX、WPS 灵犀、恩山论坛、吾爱破解、网易云音乐、卡饭论坛、通信人家园、看雪论坛自动签到与每日登录集合，统一登录诊断与通知
// @author       陆柒（集合整合）；WorkBuddy 原作者 kfcsiko；WPS 灵犀原作者 tfsn20 (MIT)
// @crontab      * 8-23 once * *
// @grant        GM_xmlhttpRequest
// @grant        GM_notification
// @grant        GM_log
// @grant        GM_getValue
// @grant        GM_setValue
// @connect      www.workbuddy.cn
// @connect      qyapi.weixin.qq.com
// @connect      api.chuckfang.com
// @connect      open.feishu.cn
// @connect      www.v2ex.com
// @connect      v2ex.com
// @connect      lingxi.kdocs.cn
// @connect      account.kdocs.cn
// @connect      www.right.com.cn
// @connect      right.com.cn
// @connect      www.52pojie.cn
// @connect      52pojie.cn
// @connect      music.163.com
// @connect      bbs.kafan.cn
// @connect      www.txrjy.com
// @connect      bbs.kanxue.com
// ==/UserScript==

/* ==UserConfig==
Config:
    RunMode:
        title: 运行模式
        description: 登录诊断仅查询状态，不领取奖励；单站模式仅执行指定站点；测试完成后请切回正常签到。
        type: select
        default: 正常签到
        values: [正常签到, 仅检测登录状态, 仅执行 WorkBuddy, 仅执行 V2EX, 仅执行 WPS 灵犀, 仅执行恩山论坛, 仅执行吾爱破解, 仅执行网易云音乐, 仅执行卡饭论坛, 仅执行通信人家园, 仅执行看雪论坛, 仅测试通知]
    WorkBuddy:
        title: WorkBuddy 签到
        type: select
        default: 开启
        values: [开启, 关闭]
    V2EX:
        title: V2EX 签到
        type: select
        default: 开启
        values: [开启, 关闭]
    V2EXHost:
        title: V2EX 登录域名
        description: 选择与当前已登录的网站一致的域名；不同域名的会话可能不同。
        type: select
        default: www.v2ex.com
        values: [www.v2ex.com, v2ex.com]
    WPS:
        title: WPS 灵犀签到
        type: select
        default: 开启
        values: [开启, 关闭]
    Enshan:
        title: 恩山论坛签到
        description: 使用当前浏览器已登录的恩山论坛会话；若站点要求人机验证，请先在网页中完成，不尝试绕过验证。
        type: select
        default: 开启
        values: [开启, 关闭]
    EnshanHost:
        title: 恩山论坛域名
        description: 选择与当前网页登录时一致的域名；建议优先使用 www.right.com.cn。
        type: select
        default: www.right.com.cn
        values: [www.right.com.cn, right.com.cn]
    Wuaipojie:
        title: 吾爱破解签到
        description: 复用当前浏览器已登录会话；若论坛触发 JavaScript/WAF 验证，脚本会停止并报告受限，不调用第三方签名服务。
        type: select
        default: 开启
        values: [开启, 关闭]
    Netease:
        title: 网易云音乐签到
        description: 使用当前浏览器已登录的网易云音乐会话；分别执行网页端与移动端签到，不读取或保存 Cookie。
        type: select
        default: 开启
        values: [开启, 关闭]
    Kafan:
        title: 卡饭论坛签到
        description: 复用当前浏览器已登录的卡饭论坛会话；只在签到图标显示未签到时提交。
        type: select
        default: 开启
        values: [开启, 关闭]
    Txrjy:
        title: 通信人家园每日登录
        description: 使用当前浏览器已登录的论坛会话，每日访问论坛首页并核验登录状态；不保存账号密码，不领取未经核实的奖励。
        type: select
        default: 开启
        values: [开启, 关闭]
    Kanxue:
        title: 看雪论坛签到
        description: 使用浏览器已有登录会话，读取签到所需参数；遇到访问验证即停止。
        type: select
        default: 开启
        values: [开启, 关闭]
    KanxueTaskUrl:
        title: 看雪个人任务页（可选）
        description: 若主页无法获取签到参数，可填自己的 https://bbs.kanxue.com/user-tasks-数字-1.htm 链接；留空先尝试主页。
        type: text
        default: ""
    Notice:
        title: 浏览器通知
        type: select
        default: 总是
        values: [总是, 仅失败时, 关闭]
    PushCondition:
        title: 推送条件
        type: select
        default: 总是
        values: [总是, 仅失败时, 关闭]
    meow_id:
        title: meow用户ID
        description: 在 https://api.chuckfang.com/ 中使用的用户ID，填写后自动启用喵推送
        type: text
        password: true
        default: ""
    wework_key:
        title: 企业微信机器人Key
        description: 群机器人的 webhook key，填写后自动启用企业微信推送
        type: text
        password: true
        default: ""
    feishu_webhook:
        title: 飞书机器人 Webhook
        description: 填写飞书群自定义机器人完整 Webhook 地址，留空不推送
        type: text
        password: true
        default: ""
    FeishuStyle:
        title: 飞书消息样式
        description: 卡片为紧凑单列布局，成功在上、失败在下；纯文本也使用同一简洁格式。
        type: select
        default: 卡片
        values: [卡片, 纯文本]
    feishu_secret:
        title: 飞书机器人签名密钥
        description: 若机器人开启签名校验，填写密钥；未开启则留空
        type: text
        password: true
        default: ""
==/UserConfig== */

var ORIGIN = "https://www.workbuddy.cn";


var STATUS_PATHS = [
  "/v2/billing/meter/checkin-activity-status",
  "/billing/meter/checkin-activity-status",
  "/v2/billing/meter/checkin-status",
  "/billing/meter/checkin-status",
];

var CLAIM_PATHS = [
  "/v2/billing/meter/daily-checkin",
  "/billing/meter/daily-checkin",
];

function log(msg, level) {
  var text = "[每日签到集合] " + msg;
  try { GM_log(text, level || "info"); } catch (e) { console.log(text); }
}

function getConfig(key, defaultValue, validValues = null) {
  let val;
  try { val = GM_getValue(`Config.${key}`, defaultValue); }
  catch (e) {
    log("读取配置失败: " + key + "，使用默认值", "warn");
    return defaultValue;
  }
  if (Array.isArray(val)) val = val.length ? val[0] : defaultValue;
  if (val === undefined || val === null) val = defaultValue;
  val = String(val).trim();
  if (validValues && !validValues.includes(val)) {
    log("配置项 " + key + " 无效，使用默认值", "warn");
    val = defaultValue;
  }
  return val;
}

function pushToMeow(title, content) {
  return new Promise((resolve) => {
    const meowId = getConfig("meow_id", "");
    if (!meowId) {
      resolve(false);
      return;
    }
    const apiUrl = `https://api.chuckfang.com/${encodeURIComponent(meowId)}`;
    GM_xmlhttpRequest({
      method: 'POST',
      anonymous: true,
      url: apiUrl,
      headers: { 'Content-Type': 'application/json' },
      data: JSON.stringify({ title, msg: content }),
      timeout: 15000,
      onload: function(resp) {
        try {
          const json = JSON.parse(resp.responseText);
          if (resp.status >= 200 && resp.status < 300 && json.status === 200) {
            GM_log(`喵推送成功: ${title}`);
            resolve(true);
          } else {
            log(`喵推送失败: HTTP ${resp.status}`, "warn");
            resolve(false);
          }
        } catch (e) {
          GM_log(`喵推送解析错误: ${e}`);
          resolve(false);
        }
      },
      onerror: (err) => { log("喵推送网络错误", "warn"); resolve(false); },
      ontimeout: () => { GM_log(`喵推送超时`); resolve(false); },
      onabort: () => resolve(false)
    });
  });
}

function pushToWeWork(title, content) {
  return new Promise((resolve) => {
    const key = getConfig("wework_key", "");
    if (!key) {
      resolve(false);
      return;
    }
    const url = `https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=${key}`;
    GM_xmlhttpRequest({
      method: 'POST',
      anonymous: true,
      url: url,
      headers: { 'Content-Type': 'application/json' },
      data: JSON.stringify({ msgtype: "text", text: { content: `${title}\n${content}`.trim() } }),
      timeout: 15000,
      onload: function(resp) {
        try {
          const json = JSON.parse(resp.responseText);
          if (json.errcode === 0) {
            GM_log(`企业微信推送成功: ${title}`);
            resolve(true);
          } else {
            log("企业微信推送失败: HTTP " + resp.status, "warn");
            resolve(false);
          }
        } catch (e) {
          GM_log(`企业微信响应解析错误: ${e}`);
          resolve(false);
        }
      },
      onerror: (err) => { log("企业微信网络错误", "warn"); resolve(false); },
      ontimeout: () => { GM_log(`企业微信超时`); resolve(false); },
      onabort: () => resolve(false)
    });
  });
}

// 卡片使用飞书经典卡片结构；动态文本使用 plain_text，避免解释为 Markdown 或 @ 指令。
function beijingTime() {
  return new Date(Date.now()+8*3600000).toISOString().slice(0,19).replace("T"," ") + "（北京时间）";
}
// 飞书仅压缩展示，不修改签到结果、历史记录或其他通知渠道。
const FEISHU_STATE = {success:"✅",already:"☑️",ready:"🟢",login:"🔑",blocked:"⚠️",failed:"❌",disabled:"⏸",skipped:"—"};
const FEISHU_STATUS = {already:"已签到",ready:"登录有效",login:"需登录",blocked:"受限",failed:"失败",disabled:"已关闭",skipped:"未选择"};
function feishuRow(row, test = false) {
  const state = row.state;
  const redundant = {
    success:/^(?:签到成功|领取成功|领取已确认|签到成功，已通过论坛主页状态复查确认|已通过签到页面复查确认完成|网站返回签到成功标记|网页端与移动端签到流程已执行)$/,
    already:/^(?:今日已签到|今日已领取|服务端提示已领取|服务端提示今日已签到|今日已完成签到|登录有效；今日已签到)$/,
    ready:/^(?:登录有效|登录状态有效)$/,
    login:/^(?:请重新登录|登录未通过)$/,
    disabled:/^未执行$/,skipped:/^本轮未选择$/
  };
  const parts = String(row.message || "").split(/\r?\n/).map(line=>{
    let value=line.replace(/\s+/g," ").trim();
    if(test)value=value.replace(/（模拟）/g,"");
    return value;
  }).filter(Boolean).filter(line=>!redundant[state]?.test(line)).map(line=>line
    .replace(/^本次奖励：(?=\+|\d)/,"")
    .replace(/^本次奖励：/,"奖励：")
    .replace(/^连续签到：/,"连签 ")
    .replace(/^剩余积分：/,"余额 ")
    .replace(/^(?:领取后余额|当前余额)：/,"余额 ")
    .replace(/^当前算力余额：/,"算力余额 ")
    .replace(/^当前经验：/,"当前经验 ")
    .replace(/^吾爱破解主页触发 JavaScript\/WAF 验证或访问限制，请在正常浏览器完成验证后重试。$/,"WAF 验证，请在网页完成后重试")
    .replace(/^恩山签到页访问受限（HTTP (\d+)），请在正常浏览器打开签到页并完成网站要求的验证，再运行脚本。若仍受限，请直接在网页签到。$/,"HTTP $1，网页验证；仍受限请手动签到")
    .replace(/(\d+(?:\.\d+)?) 金币 · (\d+(?:\.\d+)?) 银币 · (\d+(?:\.\d+)?) 铜币/g,"$1金 $2银 $3铜")
    .replace(/^(网页端|移动端)：签到成功，经验 \+(\d+(?:\.\d+)?)$/,"$1 +$2经验")
    .replace(/^(网页端|移动端)：今日已签到$/,"$1已签")
  );
  // 站点响应可能包含未知内容：保留原文，不截断奖励、余额或失败原因。
  const detail=[FEISHU_STATUS[state],...parts].filter(Boolean).join(" · ");
  return (FEISHU_STATE[state] || "•")+" "+row.name+(detail?"｜"+detail:state==="success"?"｜成功":"");
}
function feishuCompact(content, meta) {
  const time = (meta?.time || beijingTime()).replace("（北京时间）","")+" 北京时间";
  if (!Array.isArray(meta?.rows) || !meta.rows.length) return String(content || "").trim();
  // 仅调整展示顺序，不改变任务执行顺序、状态记录或奖励。
  const completed=[], inactive=[], problems=[];
  for(const row of meta.rows){
    if(["success","already","ready"].includes(row.state))completed.push(row);
    else if(["disabled","skipped"].includes(row.state))inactive.push(row);
    else problems.push(row);
  }
  const blocks=[completed,inactive,problems].filter(group=>group.length)
    .map(group=>group.map(row=>feishuRow(row,meta.test===true)).join("\n"));
  return [meta.summary||"",blocks.join("\n\n"),time].filter(Boolean).join("\n");
}
function feishuCard(title, content, meta) {
  const elements=[{tag:"div",text:{tag:"plain_text",content:feishuCompact(content,meta)}}];
  const template=meta?.test||meta?.diagnostic?"blue":meta?.failed?"orange":"green";
  return {msg_type:"interactive",card:{config:{wide_screen_mode:true},header:{template,title:{tag:"plain_text",content:title}},elements}};
}

// 飞书自定义机器人：签名为 HMAC-SHA256(key=timestamp + "\n" + secret, message=空字节)，再 Base64。
async function pushToFeishu(title, content, meta) {
  try {
    const webhook = getConfig("feishu_webhook", "").trim();
    if (!webhook) { log("飞书：未填写 Webhook，跳过", "warn"); return false; }
    // 限制目的地为飞书官方机器人接口，防止凭据误发到其他网站。
    if (!/^https:\/\/open\.feishu\.cn\/open-apis\/bot\/v2\/hook\/[A-Za-z0-9_-]+$/.test(webhook)) {
      log("飞书 Webhook 格式错误，请填写完整的官方机器人地址", "warn");
      return false;
    }
    const plain = {msg_type:"text",content:{text:`${title}\n${feishuCompact(content,meta)}`.trim()}};
    const useCard = getConfig("FeishuStyle","卡片",["卡片","纯文本"]) === "卡片";
    const payload = useCard ? feishuCard(title, content, meta) : plain;
    const secret = getConfig("feishu_secret", "").trim();
    if (secret) {
      if (typeof crypto === "undefined" || !crypto.subtle) {
        log("当前脚本环境不支持 Web Crypto，无法生成飞书签名", "warn");
        return false;
      }
      const timestamp = String(Math.floor(Date.now() / 1000));
      const key = await crypto.subtle.importKey(
        "raw", new TextEncoder().encode(`${timestamp}\n${secret}`),
        { name: "HMAC", hash: "SHA-256" }, false, ["sign"]
      );
      const digest = await crypto.subtle.sign("HMAC", key, new Uint8Array(0));
      payload.timestamp = timestamp;
      payload.sign = btoa(String.fromCharCode(...new Uint8Array(digest)));
    }
    const send = message => new Promise(resolve => {
      const signed = {...message};
      if (payload.timestamp) {signed.timestamp=payload.timestamp; signed.sign=payload.sign;}
      try { GM_xmlhttpRequest({
        method:"POST",url:webhook,headers:{"Content-Type":"application/json; charset=utf-8"},
        data:JSON.stringify(signed),anonymous:true,timeout:15000,
        onload:resp=>{
          let code=null;
          try {const j=JSON.parse(resp.responseText);code=j.code ?? j.StatusCode ?? null;} catch (_) {}
          const ok=resp.status>=200&&resp.status<300&&[0,"0"].includes(code);
          log(ok?"飞书推送成功: "+title:`飞书推送失败: HTTP ${resp.status} code=${typeof code==="number" || /^\d+$/.test(String(code))?code:"未知"}`,ok?"info":"warn");
          resolve({ok,code});
        },
        onerror:()=>{log("飞书推送网络错误","warn");resolve({ok:false});},
        ontimeout:()=>{log("飞书推送超时","warn");resolve({ok:false});},
        onabort:()=>resolve({ok:false})
      }); }catch(_){resolve({ok:false});}
    });
    const first=await send(payload);
    // 仅在服务端明确拒绝消息格式时降级；网络超时可能已投递，不重复推送。
    if(useCard&&!first.ok&&[9499,"9499"].includes(first.code)) {
      log("飞书卡片格式被拒绝，尝试纯文本","warn");
      return (await send(plain)).ok;
    }
    return first.ok;
  } catch (e) {
    // 不记录 Webhook 或密钥，且推送异常不影响签到结果。
    log("飞书推送异常，请检查机器人配置与脚本环境", "warn");
    return false;
  }
}

function browserNotice(title, text) {
  try {
    GM_notification({ title: title, text: text, timeout: 10000 });
    log("浏览器通知：已调用 GM_notification（不代表系统已显示）");
    return true;
  } catch (e) {
    log("浏览器通知调用失败，请检查脚本猫通知权限", "error");
    return false;
  }
}

async function notifyWithPush(title, text, isError = false, test = false, meta = null) {
  const notice = getConfig("Notice", "总是", ["总是", "仅失败时", "关闭"]);
  const pushCondition = getConfig("PushCondition", "总是", ["总是", "仅失败时", "关闭"]);
  const show = test || notice === "总是" || (notice === "仅失败时" && isError);
  const push = test || pushCondition === "总是" || (pushCondition === "仅失败时" && isError);
  log("通知判定：浏览器=" + notice + "，推送=" + pushCondition + "，失败=" + isError + "，测试=" + test);
  if (show) browserNotice(title, text);
  else log("浏览器通知：按配置跳过");
  if (!push) { log("机器人推送：按配置跳过"); return; }
  const jobs = [];
  if (getConfig("feishu_webhook", "")) jobs.push(["飞书", () => pushToFeishu(title, text, meta)]);
  else log("飞书：未填写 Webhook，跳过", "warn");
  if (!test) {
    if (getConfig("meow_id", "")) jobs.push(["喵推送", () => pushToMeow(title, text)]);
    if (getConfig("wework_key", "")) jobs.push(["企业微信", () => pushToWeWork(title, text)]);
  }
  const results = await Promise.all(jobs.map(async ([name, run]) => {
    try { return [name, await run() === true]; }
    catch (e) { log(name + " 推送调用异常", "warn"); return [name, false]; }
  }));
  log("推送结果：" + results.map(([name, ok]) => name + "=" + (ok ? "成功" : "未成功")).join("，"));
  return results;
}

async function notify(title, text, isError, meta) {
  // 通知故障不应影响签到结果。
  try { return await notifyWithPush(title, text, !!isError, false, meta); }
  catch (e) { log("通知流程异常，请检查脚本猫运行环境", "warn"); }
}

function post(path, timeout, extraHeaders = {}) {
  return new Promise(function (resolve) {
    GM_xmlhttpRequest({
      method: "POST",
      url: ORIGIN + path,
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        ...extraHeaders,
      },
      data: "{}",
      timeout: timeout || 20000,
      anonymous: false,
      onload: function (res) {
        var body = null;
        try { body = JSON.parse(res.responseText); } catch (e) { body = null; }
        resolve({
          path: path,
          status: res.status,
          body: body,
          raw: (res.responseText || "").slice(0, 240),
        });
      },
      ontimeout: function () { resolve({ path: path, status: 0, error: "timeout" }); },
      onerror: function (err) { resolve({ path: path, status: 0, error: String(err || "network error") }); },
      onabort: function () { resolve({ path: path, status: 0, error: "aborted" }); },
    });
  });
}

function pick(o, keys) {
  for (var i = 0; i < keys.length; i++) {
    if (o && o[keys[i]] !== undefined && o[keys[i]] !== null) return o[keys[i]];
  }
  return undefined;
}

function num(v) { return (typeof v === "number" && isFinite(v)) ? v : 0; }

function readStatus(req) {
  var b = req.body || {};
  var d = (b.data && typeof b.data === "object") ? b.data : {};
  var src = Object.keys(d).length ? d : b;
  return {
    code: b.code,
    msg: b.msg || "",
    active: pick(src, ["active"]),
    todayCheckedIn: [true, 1, "1", "true"].includes(pick(src, ["today_checked_in", "todayCheckedIn"])),
    streakDays: num(pick(src, ["streak_days", "streakDays"])),
    dailyCredit: num(pick(src, ["daily_credit", "dailyCredit"])),
    todayCredit: num(pick(src, ["today_credit", "todayCredit"])),
    nextStreakDay: num(pick(src, ["next_streak_day", "nextStreakDay"])),
    streakBonusDays: num(pick(src, ["streak_bonus_days", "streakBonusDays"])),
    streakBonusCredit: num(pick(src, ["streak_bonus_credit", "streakBonusCredit"])),
    periodTag: pick(src, ["period_tag", "periodTag"]) || "",
  };
}

function readClaim(req) {
  var b = req.body || {};
  var d = (b.data && typeof b.data === "object") ? b.data : {};
  var src = Object.keys(d).length ? d : b;
  return {
    code: b.code,
    msg: b.msg || "",
    credit: num(pick(src, ["credit"])),
    streakDays: num(pick(src, ["streak_days", "streakDays"])),
    isStreakDay: !!(pick(src, ["is_streak_day", "isStreakDay"])),
    nextStreakDay: num(pick(src, ["next_streak_day", "nextStreakDay"])),
  };
}

function isAlreadyText(s) {
  return /已签到|已经签到|已领取|重复|请明天|already/i.test(String(s || ""));
}


// ===== 站点模块：统一返回 { state, message } =====
function result(state, message) { return { state, message }; }
// 账户总剩余积分与活动累计积分是不同口径，仅使用余额接口的 TotalCredits。
const WORKBUDDY_BALANCE_PATH = "/billing/meter/get-user-resource-summary";
function formatBalance(value) {
  if (typeof value !== "number" && typeof value !== "string") return null;
  const str = String(value).trim();
  if (!/^\d+(?:\.\d+)?$/.test(str)) return null;
  // 服务端可能返回长小数字符串；按两位小数四舍五入，避免二进制浮点误差。
  const [whole, fraction = ""] = str.split(".");
  if (whole.length > 40 || fraction.length > 100) return null;
  let cents = BigInt(whole) * 100n + BigInt((fraction + "00").slice(0, 2));
  if (Number(fraction[2] || 0) >= 5) cents += 1n;
  const integer = (cents / 100n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  const decimals = (cents % 100n).toString().padStart(2, "0").replace(/0+$/, "");
  return integer + (decimals ? "." + decimals : "");
}
async function workBuddyBalance() {
  try {
    const r = await post(WORKBUDDY_BALANCE_PATH, 12000, {"X-Client-Platform":"web"});
    log(`WorkBuddy 余额查询：HTTP ${r.status}`);
    if (r.status < 200 || r.status >= 300 || !r.body || (r.body.code != null && ![0,"0"].includes(r.body.code))) return null;
    return formatBalance(r.body.data?.TotalCredits);
  } catch (_) { log("WorkBuddy 余额查询异常，签到结果不变", "warn"); return null; }
}
function workBuddyInfo(st) {
  return st.streakDays ? `\n连续签到：${st.streakDays} 天` : "";
}
async function workBuddyResult(state, message) {
  const balance = await workBuddyBalance();
  return result(state, message + "\n剩余积分：" + (balance === null ? "暂未获取" : balance + " 积分"));
}
async function checkWorkBuddy(diagnostic = false) {
  let st = null;
  for (const path of STATUS_PATHS) {
    const r = await post(path);
    log(`WorkBuddy 状态 ${path}: HTTP ${r.status}`);
    if ([401,403].includes(r.status)) return result("login", "请重新登录 www.workbuddy.cn");
    if (r.status >= 200 && r.status < 300 && r.body && r.body.code === 0) {
      const src = r.body.data && typeof r.body.data === "object" ? r.body.data : r.body;
      if (pick(src, ["today_checked_in", "todayCheckedIn"]) === undefined) continue;
      st = readStatus(r); break;
    }
  }
  if (!st) return result("failed", "状态查询失败，请查看日志");
  if (diagnostic) return workBuddyResult("ready", "登录状态有效；" + (st.todayCheckedIn ? "今日已领取" : "今日待领取") + workBuddyInfo(st));
  if (st.todayCheckedIn) return workBuddyResult("already", "今日已领取" + (st.todayCredit ? `\n今日奖励：+${st.todayCredit} 积分` : "") + workBuddyInfo(st));
  for (const path of CLAIM_PATHS) {
    const r = await post(path);
    log(`WorkBuddy 领取 ${path}: HTTP ${r.status}`);
    if ([401,403].includes(r.status)) return result("login", "领取时登录失效，请重新登录");
    if ([0,404].includes(r.status)) continue;
    const c = readClaim(r);
    if (r.status >= 200 && r.status < 300 && c.code === 0) {
      const raw = r.body.data && typeof r.body.data === "object" ? r.body.data : r.body;
      const actual = formatBalance(raw.credit);
      return workBuddyResult("success", "领取成功\n本次奖励：" + (actual === null ? "接口未返回" : `+${actual} 积分`) + workBuddyInfo(c.streakDays ? c : st) + (c.isStreakDay ? "\n连续领取奖励日" : ""));
    }
    if (isAlreadyText(c.msg)) return workBuddyResult("already", "服务端提示已领取" + workBuddyInfo(st));
    return result("failed", `领取未成功（HTTP ${r.status}，code=${typeof c.code === "number" ? c.code : "未知"}）`);
  }
  return result("failed", "领取接口不可用");
}

// 仅复用浏览器已有会话。不读取 Cookie、账号密码或登录 Token。
function safeRequest(label, options) {
  return new Promise(resolve => {
    let settled = false;
    const finish = r => { if (!settled) { settled = true; resolve(r); } };
    const fail = reason => finish({status:0, html:"", body:null, finalUrl:"", error:reason});
    try {
      GM_xmlhttpRequest({ ...options, anonymous:false, timeout:options.timeout || 20000,
        onload:r=>{let body=null; const html=typeof r.responseText==="string"?r.responseText:"";
          try{body=JSON.parse(html);}catch(_){}
          finish({status:Number(r.status)||0,html,body,finalUrl:r.finalUrl||options.url,error:""});},
        onerror:()=>fail("网络错误或站点权限不足"),ontimeout:()=>fail("请求超时"),onabort:()=>fail("请求中止")});
    } catch (_) { fail("脚本猫请求调用失败，请检查站点权限"); }
  }).then(r=>{
    let destination="未知";
    try {destination=new URL(r.finalUrl).hostname;}catch(_){}
    log(`${label}：HTTP ${r.status}，响应=${r.body!==null?"JSON":r.html?"文本/HTML":"空"}，最终域名=${destination}${r.error?"，"+r.error:""}`);
    return r;
  });
}
function isLoginPage(r) {
  let path="";try{path=new URL(r.finalUrl).pathname;}catch(_){}
  return /(?:^|\/)(?:signin|login|passport)(?:[\/]|$)/i.test(path) ||
    /你要查看的页面需要先登录|需要登录后才能|请先登录|<form[^>]+action=["'][^"']*\/signin/i.test(r.html||"");
}
function isChallenge(r) {
  return /请用一个干净安装的浏览器重试|浏览器有一些奇奇怪怪的设置|cf-chl-|Just a moment\.\.\.|Checking your browser/i.test(r.html||"");
}
function v2Origin(){return "https://"+getConfig("V2EXHost","www.v2ex.com",["www.v2ex.com","v2ex.com"]);}
function v2Daily(){return v2Origin()+"/mission/daily";}
function v2Get(url) {
  const label = url.includes("/redeem?") ? "领取" : url.endsWith("/balance") ? "账户余额" : "每日任务";
  return safeRequest("V2EX "+label,{method:"GET",url,
    headers:{Accept:"text/html,application/xhtml+xml",Referer:v2Daily()}});
}
function v2Parse(r) {
  if (isChallenge(r)) return {state:"blocked",message:"站点要求浏览器验证，请在正常网页中完成验证后重试"};
  if (r.status===401 || isLoginPage(r)) return {state:"login"};
  if (r.status===403 || r.status===429) return {state:"blocked",message:`HTTP ${r.status}，访问受限，请手动检查网页`};
  if(r.status<200||r.status>=300) return {state:"failed",message:r.error||`HTTP ${r.status}`};
  const text=r.html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi," ").replace(/<[^>]*>/g," ").replace(/&nbsp;|&#160;/gi," ").replace(/\s+/g," ");
  const streak=text.match(/(?:已)?连续(?:登录|签到)\s*(\d+)\s*天/);
  const reward=text.match(/已成功领取每日登录奖励\s*(\d+)\s*铜币/);
  const token=r.html.match(/\/mission\/daily\/redeem\?once=(\d+)/);
  const done=/每日登录奖励已(?:领取|发放)|已成功领取每日登录奖励|今天的登录奖励已经领取过了/.test(text);
  return {state:done?"already":token?"ready":"unknown",token:token&&token[1],streak:streak&&streak[1],reward:reward&&reward[1]};
}
function v2BalanceFromHTML(html) {
  const source=String(html||"");
  let values=[];
  // 首选 DOM 解析，读取 V2EX 余额页中的三个 balance_area 数值。
  try {
    if(typeof DOMParser!=="undefined") {
      const doc=new DOMParser().parseFromString(source,"text/html");
      values=Array.from(doc.querySelectorAll("div.balance_area.bigger")).map(node=>{
        const direct=Array.from(node.childNodes||[]).filter(child=>child.nodeType===3)
          .map(child=>String(child.nodeValue||"").trim()).filter(Boolean).join(" ");
        return (direct||node.textContent||"").replace(/\s+/g," ").trim();
      }).filter(Boolean);
    }
  } catch (_) { values=[]; }
  // DOMParser 不可用时回退到余额页的原始 HTML 结构。
  if(values.length<2) {
    const matches=source.matchAll(/<div\b(?=[^>]*class=["'][^"']*\bbalance_area\b[^"']*\bbigger\b[^"']*["'])[^>]*>([\s\S]*?)<\/div>/gi);
    values=Array.from(matches).map(match=>match[1].replace(/<[^>]*>/g," ")
      .replace(/&nbsp;|&#160;/gi," ").replace(/&amp;/gi,"&")
      .replace(/\s+/g," ").trim()).filter(Boolean);
  }
  values=values.map(value=>value.replace(/,/g,"").trim());
  if(values.length===2)values.unshift("0");
  if(values.length<3 || values.slice(0,3).some(value=>!/^\d+(?:\.\d+)?$/.test(value)))return null;
  return {gold:values[0],silver:values[1],copper:values[2]};
}
async function v2BalanceInfo(label="领取后余额") {
  try {
    const page=await v2Get(v2Origin()+"/balance");
    if(page.status<200||page.status>=300||isLoginPage(page)||isChallenge(page)) {
      log("V2EX 余额读取未成功，不影响签到结果", "warn");
      return `\n${label}：暂未获取`;
    }
    const balance=v2BalanceFromHTML(page.html);
    if(!balance) {
      log("V2EX 余额页未识别到金币/银币/铜币数值", "warn");
      return `\n${label}：暂未获取（余额页面结构可能已变化）`;
    }
    return `\n${label}：${balance.gold} 金币 · ${balance.silver} 银币 · ${balance.copper} 铜币`;
  } catch (_) {
    log("V2EX 余额读取异常，不影响签到结果", "warn");
    return `\n${label}：暂未获取`;
  }
}
function v2Info(p){return p.streak?`\n连续签到：${p.streak} 天`:"";}
function v2Failure(p){return result(p.state==="login"?"login":p.state==="blocked"?"blocked":"failed",(p.state==="login"?"未取得登录会话，请在当前浏览器登录并确认域名":p.message||"未识别领取入口或已签到标记，请核对网页")+"\n"+v2Daily());}
async function checkV2EX(diagnostic=false){
  const first=v2Parse(await v2Get(v2Daily()));
  if(diagnostic && ["ready","already"].includes(first.state)) {
    const balance=await v2BalanceInfo("当前余额");
    return result("ready","登录状态有效；"+(first.state==="already"?"今日已领取":"今日待领取")+v2Info(first)+balance);
  }
  if(first.state==="already")return result("already","今日已领取"+v2Info(first)+await v2BalanceInfo("当前余额"));
  if(first.state!=="ready")return v2Failure(first);
  const redeem=v2Parse(await v2Get(v2Origin()+"/mission/daily/redeem?once="+first.token));
  if(["login","blocked"].includes(redeem.state))return v2Failure(redeem);
  if(redeem.state==="already")return result("success","领取已确认\n本次奖励："+(redeem.reward?`+${redeem.reward} 铜币`:"接口未返回")+v2Info(redeem)+await v2BalanceInfo("领取后余额"));
  const verify=v2Parse(await v2Get(v2Daily()));
  if(verify.state==="already")return result("success","领取已确认（铜币数未返回）"+v2Info(verify)+await v2BalanceInfo("领取后余额"));
  return v2Failure(verify);
}

// WPS 灵犀：基于 tfsn20 提供的 v1.1.0 (MIT) 接口流程改编。
// 仅利用浏览器现有登录态，不读取或传输 Cookie 到通知渠道。
const WPS_ORIGIN = "https://lingxi.kdocs.cn";
function wpsRequest(method,url) {
  const label=url.includes("/auth/check")?"登录校验":url.includes("/claim")?"领取":"算力余额";
  return safeRequest("WPS "+label,{method,url,timeout:10000,
    headers:{"Content-Type":"application/json",Referer:WPS_ORIGIN+"/",Origin:WPS_ORIGIN}});
}
function wpsDate() {
  // WPS 每日任务按北京时间日期缓存，不受电脑所在时区影响。
  return new Date(Date.now()+8*3600000).toISOString().slice(0,10);
}
function wpsOk(r) {return r.status>=200 && r.status<300 && r.body && r.body.result==="ok";}
function wpsLoginError(r) {
  return r.status===401 || isLoginPage(r) || !!(r.body && /未登录|登录(?:已)?过期|登录失效|请先登录|not[_ ]?logged[_ ]?in|unauthorized|login[_ ]?required/i.test(String(r.body.msg || r.body.result || "")));
}
function wpsNumber(v) {return typeof v==="number" && Number.isFinite(v) || typeof v==="string" && /^\d+(?:\.\d+)?$/.test(v) ? String(v) : null;}
async function checkWPS(diagnostic=false) {
  const auth=await wpsRequest("POST","https://account.kdocs.cn/p/auth/check");
  // Independent activity-domain probe: the account-domain and activity-domain sessions can differ.
  const balanceProbe=await wpsRequest("GET",WPS_ORIGIN+"/api/public/v1/credits/balance");
  const balanceValid=wpsOk(balanceProbe)&&balanceProbe.body.data && wpsNumber(balanceProbe.body.data.total_balance)!==null;
  const authValid=wpsOk(auth);
  if(diagnostic) {
    if(authValid&&balanceValid)return result("ready","账号及灵犀活动会话均有效；余额查询正常（未签到）");
    if(balanceValid)return result("ready","灵犀余额接口授权有效；账号域校验未通过（未签到）");
    if(wpsLoginError(balanceProbe)||wpsLoginError(auth))return result("login","账号或灵犀活动会话未通过，请在当前浏览器登录\n"+WPS_ORIGIN+"/");
    if([403,429].includes(auth.status)||[403,429].includes(balanceProbe.status)||isChallenge(auth)||isChallenge(balanceProbe))return result("blocked","账号或灵犀接口访问受限，请检查网页\n"+WPS_ORIGIN+"/");
    return result("failed",`账号校验 HTTP ${auth.status}；余额 HTTP ${balanceProbe.status}，${auth.error||balanceProbe.error||"授权状态未确认"}`);
  }
  if(!authValid&&!balanceValid){
    if(wpsLoginError(auth)||wpsLoginError(balanceProbe))return result("login","请在当前浏览器重新登录\n"+WPS_ORIGIN+"/");
    if([403,429].includes(auth.status)||[403,429].includes(balanceProbe.status)||isChallenge(auth)||isChallenge(balanceProbe))return result("blocked","访问受限，请先检查 WPS 网页");
    return result("failed",`登录校验 HTTP ${auth.status}；余额 HTTP ${balanceProbe.status}，${auth.error||balanceProbe.error||"授权状态未确认"}`);
  }
  if(!authValid) log("WPS 账号域校验未通过，但活动域余额接口已确认授权；不使用账号缓存", "warn");
  const account=authValid?(auth.body.userid ?? auth.body.data?.userid):null;
  // 仅在有稳定账号标识时使用本地缓存，防止切换账号后误跳过。
  const cacheKey=account==null || account==="" ? null : "WPS.lastCheckin."+encodeURIComponent(String(account));
  const day=wpsDate();
  if(cacheKey) {try {if(GM_getValue(cacheKey,"")===day) return result("already","今日已签到（本地成功记录）"+(balanceValid?"\n当前算力余额："+wpsNumber(balanceProbe.body.data.total_balance):""));} catch(e) {log("WPS 缓存读取失败", "warn");}}
  const claim=await wpsRequest("POST",WPS_ORIGIN+"/api/public/v1/tasks/daily_check_in/claim");
  log("WPS 领取：HTTP "+claim.status);
  if(wpsLoginError(claim)) return result("login","领取时登录失效，请重新登录 WPS 网页端\n"+WPS_ORIGIN+"/");
  if([403,429].includes(claim.status)||isChallenge(claim))return result("blocked","领取接口访问受限，请检查 WPS 网页");
  const mark=()=>{if(cacheKey) {try {GM_setValue(cacheKey,day);} catch(e) {log("WPS 缓存保存失败", "warn");}}};
  if(!wpsOk(claim)) {
    const msg=String(claim.body?.msg || claim.body?.result || "");
    if(claim.status>=200 && claim.status<500 && /已签到|已领取|已经签到|已经领取|重复签到|重复领取|already[ _-]*(?:claimed|checked[ _-]*in|signed[ _-]*in)/i.test(msg)) {mark();return result("already","服务端提示今日已签到"+(balanceValid?"\n当前算力余额："+wpsNumber(balanceProbe.body.data.total_balance):""));}
    return result("failed",`领取未成功（HTTP ${claim.status}），请检查网页端签到状态`);
  }
  mark();
  const data=claim.body.data || {};
  const reward=wpsNumber(data.today_reward ?? data.reward_amount);
  const days=wpsNumber(data.consecutive_days);
  let msg="签到成功\n本次奖励："+(reward!==null?`+${reward} 算力点数`:"接口未返回")+(days!==null?`\n连续签到：${days} 天`:"");
  // 余额查询失败不应改变已成功的签到结果。
  try {
    const balance=await wpsRequest("GET",WPS_ORIGIN+"/api/public/v1/credits/balance");
    const total=wpsOk(balance)?wpsNumber(balance.body.data?.total_balance):null;
    msg+=total!==null?`\n当前算力余额：${total}`:"\n算力余额暂未获取";
  } catch(e) {msg+="\n算力余额暂未获取";}
  return result("success",msg);
}

// 恩山无线论坛（Discuz + erling_qd）：复用当前浏览器已登录会话，不收集或保存 Cookie。
// 页面：/forum/erling_qd-sign_in.html；AJAX：/forum/plugin.php?id=erling_qd:action&action=sign。
function enshanOrigin(){
  const host=getConfig("EnshanHost","www.right.com.cn",["www.right.com.cn","right.com.cn"]);
  return "https://"+host+"/forum";
}
function enshanText(html){
  return String(html||"")
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi," ")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi," ")
    .replace(/<[^>]*>/g," ")
    .replace(/&nbsp;|&#160;/gi," ").replace(/&amp;/gi,"&")
    .replace(/&quot;/gi,'"').replace(/&#39;|&apos;/gi,"'")
    .replace(/&lt;/gi,"<").replace(/&gt;/gi,">")
    .replace(/\s+/g," ").trim();
}
function enshanChallenge(r){
  const t=(r.html||"")+" "+(r.finalUrl||"");
  return /阿里云\s*ESA|滑动验证|请按住滑块|人机验证|验证您是真人|性能和安全由阿里云|Request ID[:：]/i.test(t);
}
function enshanLogin(r){
  if(r.status===401)return true;
  const url=String(r.finalUrl||"");
  const html=r.html||"", text=enshanText(html).slice(0,2200);
  if(/member\.php\?mod=logging(?:&amp;|&)action=login|login\.php/i.test(url))return true;
  if(/member\.php\?mod=logging(?:&amp;|&)action=login|action=["'][^"']*logging[^"']*login/i.test(html))return true;
  if(isLoginPage(r))return true;
  const uid=html.match(/discuz_uid\s*=\s*["']?(\d+)/i);
  const logout=/member\.php\?mod=logging(?:&amp;|&)action=logout|退出登录|退出|我的空间|个人中心|欢迎您回来/i.test(html+" "+text);
  if(uid && Number(uid[1])>0)return false;
  return !logout;
}
function enshanLoginResponse(r){
  if(r.status===401)return true;
  const url=String(r.finalUrl||"");
  return /member\.php\?mod=logging(?:&amp;|&)action=login|login\.php/i.test(url) || isLoginPage(r);
}
function enshanFormhash(html){
  const source=String(html||"");
  const patterns=[
    /name=["']formhash["'][^>]*value=["']([^"']+)["']/i,
    /value=["']([^"']+)["'][^>]*name=["']formhash["']/i,
    /(?:var\s+)?FORMHASH\s*=\s*["']([a-f0-9]+)["']/i,
    /formhash=([a-f0-9]+)/i,
    /member\.php\?mod=logging(?:&amp;|&)action=logout(?:&amp;|&)formhash=([a-f0-9]+)/i
  ];
  for(const re of patterns){const m=source.match(re);if(m&&m[1])return m[1];}
  return "";
}
function enshanAlready(text){
  return /今天已签到|今日已签到|已完成签到|已经签到|明天再来|今日签到已完成|您今天已经签到/.test(String(text||""));
}
function enshanStats(text,json){
  const t=String(text||"");
  const streak=json?.continuous_days ?? json?.continuousDays ?? json?.streak_days ?? (t.match(/连续签到\s*(\d+)\s*天/)||[])[1];
  const reward=json?.reward ?? json?.points ?? json?.today_points ?? (t.match(/(?:获得|奖励|今日积分)\s*[:：]?\s*(\d+)\s*(积分|恩山币|金币)/)||[])[1];
  const unit=(t.match(/(?:获得|奖励|今日积分)\s*[:：]?\s*\d+\s*(积分|恩山币|金币)/)||[])[1] || "积分";
  return {streak:streak==null?null:String(streak),reward:reward==null?null:String(reward),unit};
}
function enshanGet(url,label,referer){
  return safeRequest("恩山 "+label,{method:"GET",url,timeout:20000,
    headers:{Accept:"text/html,application/xhtml+xml,application/json;q=0.9,*/*;q=0.8",Referer:referer||enshanDefaultReferer()}});
}
function enshanDefaultReferer(){return enshanOrigin()+"/forum.php";}
async function checkEnshan(diagnostic=false){
  const base=enshanOrigin();
  const signPage=base+"/erling_qd-sign_in.html";
  const page=await enshanGet(signPage,"打开签到页面",base+"/forum.php");
  if(enshanChallenge(page))return result("blocked",`恩山签到页访问受限（HTTP ${page.status}），请在正常浏览器打开签到页并完成网站要求的验证，再运行脚本。若仍受限，请直接在网页签到。\n${signPage}`);
  if(page.status===403||page.status===429||page.status===521)return result("blocked",`恩山访问受限（HTTP ${page.status}），请稍后在网页端检查`);
  if(page.status<200||page.status>=300)return result("failed",`恩山签到页面请求失败：HTTP ${page.status}${page.error?"，"+page.error:""}`);
  if(enshanLogin(page))return result("login","未检测到有效的恩山论坛登录会话，请在当前浏览器登录后再运行\n"+base+"/forum.php");
  const pageText=enshanText(page.html);
  const statsBefore=enshanStats(pageText,null);
  if(diagnostic)return result("ready",(enshanAlready(pageText)?"登录有效，今日已签到":"登录有效，今日待签到")+(statsBefore.streak?"\n连续签到："+statsBefore.streak+" 天":""));
  if(enshanAlready(pageText) && !/立即签到|signin-btn|签到中/.test(pageText)){
    return result("already","今日已完成签到"+(statsBefore.streak?"\n连续签到："+statsBefore.streak+" 天":""));
  }
  const formhash=enshanFormhash(page.html);
  if(!formhash)return result("failed","已打开恩山签到页，但未找到 formhash；可能页面结构已变化或登录态不完整，请检查网页");
  const submitUrl=base+"/plugin.php?id=erling_qd:action&action=sign";
  const submitted=await safeRequest("恩山提交签到",{method:"POST",url:submitUrl,timeout:20000,
    headers:{
      "Content-Type":"application/x-www-form-urlencoded; charset=UTF-8",
      "X-Requested-With":"XMLHttpRequest",
      Accept:"application/json, text/javascript, */*; q=0.01",
      Origin:"https://"+getConfig("EnshanHost","www.right.com.cn",["www.right.com.cn","right.com.cn"]),
      Referer:signPage
    },
    data:"formhash="+encodeURIComponent(formhash)
  });
  if(enshanChallenge(submitted))return result("blocked","签到提交时触发恩山人机验证，请在正常浏览器完成验证与签到，再运行脚本查询状态。\n"+signPage);
  if(enshanLoginResponse(submitted))return result("login","提交签到时登录会话失效，请重新登录恩山论坛");
  let json=submitted.body;
  const responseText=json?.message||json?.msg||enshanText(submitted.html);
  const stat=enshanStats(responseText,json);
  const already=enshanAlready(responseText);
  const apiSuccess=json?.success===true || json?.status===1 || json?.status==="1" || json?.status==="success" || /签到成功|已签到|今日已签|今天已签/.test(responseText);
  if(submitted.status===403||submitted.status===429||submitted.status===521)return result("blocked",`恩山签到接口访问受限：HTTP ${submitted.status}`);
  if(submitted.status<200||submitted.status>=300)return result("failed",`恩山签到接口请求失败：HTTP ${submitted.status}`);
  if(already)return result("already",responseText||"今日已完成签到"+(stat.streak?"\n连续签到："+stat.streak+" 天":""));
  if(apiSuccess){
    const parts=[responseText||"签到成功"];
    if(stat.reward)parts.push("本次奖励："+stat.reward+" "+stat.unit);
    if(stat.streak)parts.push("连续签到："+stat.streak+" 天");
    return result("success",parts.join("\n"));
  }
  // 若响应内容不明确，重新读取页面，仅在服务端页面明确显示已签到时确认成功。
  const verify=await enshanGet(signPage,"复查签到状态",signPage);
  if(enshanChallenge(verify))return result("blocked","提交后复查时触发人机验证，无法确认签到结果");
  const verifyText=enshanText(verify.html);
  if(verify.status>=200&&verify.status<300&&enshanAlready(verifyText)){
    const vstat=enshanStats(verifyText,null);
    return result("success","已通过签到页面复查确认完成"+(vstat.streak?"\n连续签到："+vstat.streak+" 天":""));
  }
  return result("failed","恩山签到接口未返回明确成功标记："+(responseText||`HTTP ${submitted.status}`).slice(0,180));
}


// 吾爱破解（Discuz）：只复用脚本猫当前浏览器已有会话。
// 不读取/保存 Cookie，不调用第三方签名服务；遇到论坛 WAF/JS 验证时停止，不尝试绕过。
const WUAIPOJIE_ORIGIN = "https://www.52pojie.cn";
const WUAIPOJIE_HOME = WUAIPOJIE_ORIGIN + "/";
const WUAIPOJIE_APPLY = WUAIPOJIE_ORIGIN + "/home.php?mod=task&do=apply&id=2&referer=%2F";
function wuaipojieText(html){
  return String(html||"")
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi," ")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi," ")
    .replace(/<[^>]*>/g," ")
    .replace(/&nbsp;|&#160;/gi," ").replace(/&amp;/gi,"&")
    .replace(/&quot;/gi,'"').replace(/&#39;|&apos;/gi,"'")
    .replace(/&lt;/gi,"<").replace(/&gt;/gi,">")
    .replace(/\s+/g," ").trim();
}
function wuaipojieChallenge(r){
  const raw=String(r?.html||"")+" "+String(r?.finalUrl||"");
  return [403,429,521].includes(Number(r?.status)) ||
    /Please enable JavaScript and refresh the page|waf_zw_verify|wzws_sid|请开启JavaScript|JavaScript验证|安全验证|人机验证|滑动验证|访问验证/i.test(raw);
}
function wuaipojieLogin(r){
  if(Number(r?.status)===401 || isLoginPage(r||{}))return true;
  const raw=String(r?.html||"");
  const text=wuaipojieText(raw);
  if(/member\.php\?mod=logging(?:&amp;|&)action=login|您需要先登录才能继续本操作|你要查看的页面需要先登录|请先登录|登录信息失效|需要登录后才能/i.test(raw+" "+text))return true;
  // Discuz 登录页常见按钮标记，仅作为辅助判断。
  if(/<button\b[^>]*class=["'][^"']*\bpn\b[^"']*\bvm\b/i.test(raw))return true;
  return false;
}
function wuaipojieSignState(html){
  const tags=String(html||"").match(/<img\b[^>]*>/gi)||[];
  const relevant=tags.filter(tag=>/class=["'][^"']*\bqq_bind\b/i.test(tag));
  if(relevant.some(tag=>/wbs\.png(?:[?#&]|["'])/i.test(tag)))return "already";
  if(relevant.some(tag=>/qds\.png(?:[?#&]|["'])/i.test(tag)))return "pending";
  return "unknown";
}
function wuaipojieMessage(html){
  const source=String(html||"");
  const match=source.match(/<div\b[^>]*id=["']messagetext["'][^>]*>([\s\S]*?)<\/div>/i);
  return wuaipojieText(match?match[1]:source).slice(0,360);
}
function wuaipojieRequest(label,options){
  const {referer,...requestOptions}=options;
  return safeRequest("吾爱破解 "+label,{...requestOptions,timeout:requestOptions.timeout||25000,
    headers:{Accept:"text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
      "Cache-Control":"no-cache",Referer:referer||WUAIPOJIE_HOME,...(requestOptions.headers||{})}});
}
async function checkWuaipojie(diagnostic=false){
  const home=await wuaipojieRequest("读取主页与签到状态",{method:"GET",url:WUAIPOJIE_HOME});
  if(wuaipojieChallenge(home))return result("blocked","吾爱破解主页触发 JavaScript/WAF 验证或访问限制，请在正常浏览器完成验证后重试。\nhttps://www.52pojie.cn/");
  if(home.status<200||home.status>=300)return result("failed",`吾爱破解主页请求失败：HTTP ${home.status}${home.error?"，"+home.error:""}`);
  if(wuaipojieLogin(home))return result("login","未检测到有效的吾爱破解登录会话，请先在当前浏览器登录 https://www.52pojie.cn/");

  const before=wuaipojieSignState(home.html);
  if(before==="already")return result(diagnostic?"ready":"already","登录有效；今日已签到");
  if(before==="unknown")return result("failed","已打开吾爱破解主页，但未识别到签到状态标记（qds.png / wbs.png）；为避免重复提交，本次未执行签到。请检查论坛页面结构或登录状态");
  if(diagnostic)return result("ready","登录状态有效；今日待签到");

  // 仅尝试论坛常规 Discuz 任务申请请求；若响应落入 WAF 验证页，立即停止。
  const submitted=await wuaipojieRequest("提交每日签到",{method:"GET",url:WUAIPOJIE_APPLY,referer:WUAIPOJIE_HOME});
  if(wuaipojieChallenge(submitted))return result("blocked","吾爱破解签到提交触发 JavaScript/WAF 验证或访问限制，请在正常浏览器完成验证与签到，再运行脚本查询状态。\nhttps://www.52pojie.cn/");
  if(wuaipojieLogin(submitted))return result("login","提交签到时吾爱破解登录会话失效，请重新登录论坛");
  if(submitted.status<200||submitted.status>=300)return result("failed",`吾爱破解签到请求失败：HTTP ${submitted.status}${submitted.error?"，"+submitted.error:""}`);

  const message=wuaipojieMessage(submitted.html);
  if(/您需要先登录才能继续本操作|请先登录|登录失效/i.test(message))return result("login",message||"吾爱破解登录会话失效");
  if(/不是进行中的任务|任务已完成|今日已签到|今天已签到|已经签到|已领取|已经领取/i.test(message))return result("already",message||"今日已签到");

  // 重新读取主页签到图标作为二次核验，避免仅凭 HTTP 200 误报成功。
  const verify=await wuaipojieRequest("复查签到状态",{method:"GET",url:WUAIPOJIE_HOME});
  if(wuaipojieChallenge(verify))return result("blocked","签到提交后复查时触发吾爱破解 WAF 验证，暂时无法确认结果；请在网页端查看签到状态");
  if(wuaipojieLogin(verify))return result("login","签到后复查时登录会话失效，请重新登录论坛");
  const after=wuaipojieSignState(verify.html);
  if(after==="already")return result("success","签到成功，已通过论坛主页状态复查确认"+(message?"\n网站返回："+message:""));
  if(after==="pending")return result("failed","提交请求已返回，但主页仍显示今日待签到；未确认成功"+(message?"\n网站返回："+message:""));
  if(/恭喜|签到成功|已成功领取|成功获得/i.test(message))return result("success","网站返回签到成功标记"+(message?"\n"+message:""));
  return result("failed","未能从网站响应确认签到成功；为避免误报，本次标记为失败"+(message?"\n网站返回："+message:"\n请检查吾爱破解网页端签到状态"));
}


// 网易云音乐：使用官方网页接口，复用当前浏览器会话，不读取或保存 Cookie。
// type=1 为网页端签到，type=0 为移动端签到；code=200 成功，code=-2 表示今日已签到。
const NETEASE_ORIGIN = "https://music.163.com";
function neteaseRequest(label, url){
  return safeRequest("网易云音乐 "+label,{method:"GET",url,timeout:20000,
    headers:{Accept:"application/json, text/plain, */*",Referer:NETEASE_ORIGIN+"/", "Cache-Control":"no-cache"}});
}
function neteaseCodeState(r){
  const b=r?.body||{};
  if(r.status===401 || b.code===301 || /需要登录|请先登录|未登录|登录失效/.test(String(b.msg||b.message||"")))return "login";
  if(r.status===403||r.status===429)return "blocked";
  if(r.status<200||r.status>=300||!b||typeof b.code!=="number")return "failed";
  if(b.code===200)return "success";
  if(b.code===-2)return "already";
  return "failed";
}
async function checkNetease(diagnostic=false){
  if(diagnostic){
    const probe=await neteaseRequest("读取登录状态",NETEASE_ORIGIN+"/api/nuser/account/get");
    if(probe.status===403||probe.status===429)return result("blocked",`网易云音乐登录状态接口访问受限：HTTP ${probe.status}`);
    if(probe.status<200||probe.status>=300)return result("failed",`网易云音乐登录状态查询失败：HTTP ${probe.status}${probe.error?"，"+probe.error:""}`);
    const body=probe.body||{};
    if(body.code===301 || !body.profile?.userId)return result("login","未检测到有效的网易云音乐登录会话，请先在当前浏览器登录 https://music.163.com/");
    return result("ready","登录有效："+(body.profile.nickname||"网易云账号")+"；诊断模式未触发签到");
  }
  const endpoints=[{type:1,name:"网页端",exp:2},{type:0,name:"移动端",exp:3}];
  const outcomes=[];
  for(const item of endpoints){
    const r=await neteaseRequest(item.name+"签到",NETEASE_ORIGIN+"/api/point/dailyTask?type="+item.type);
    const state=neteaseCodeState(r), body=r.body||{};
    if(state==="login")return result("login",item.name+"签到时登录会话无效，请重新登录网易云音乐");
    if(state==="blocked")return result("blocked",item.name+"签到接口访问受限：HTTP "+r.status);
    if(state==="failed"){
      outcomes.push({name:item.name,state,message:String(body.msg||body.message||r.error||("HTTP "+r.status+"，code="+(body.code??"未知")))});
    }else{
      const point=typeof body.point==="number"?body.point:null;
      outcomes.push({name:item.name,state,message:state==="success"?"签到成功"+(point!==null?"，经验 +"+point:"，奖励以接口返回为准"):"今日已签到"});
    }
  }
  const failed=outcomes.filter(x=>x.state==="failed");
  const successes=outcomes.filter(x=>x.state==="success");
  const already=outcomes.filter(x=>x.state==="already");
  const detail=outcomes.map(x=>x.name+"："+x.message).join("\n");
  if(failed.length)return result("failed",(successes.length||already.length?"部分签到已完成，但另一端未完成":"网易云音乐签到未完成")+"\n"+detail);
  if(successes.length)return result("success","网页端与移动端签到流程已执行\n"+detail);
  return result("already","网页端与移动端今日均已签到\n"+detail);
}

// 卡饭论坛（Discuz）：#pper_a 的签到图标 wb.png 表示已签到，dk.png 表示待签到。
const KAFAN_ORIGIN = "https://bbs.kafan.cn";
function kafanRequest(label,url,referer){
  return safeRequest("卡饭论坛 "+label,{method:"GET",url,timeout:20000,
    headers:{Accept:"text/html,application/xhtml+xml,application/json;q=0.9,*/*;q=0.8",Referer:referer||KAFAN_ORIGIN+"/"}});
}
function htmlAttr(tag,name){
  const re=new RegExp("\\b"+name+"\\s*=\\s*([\\\"'])([\\s\\S]*?)\\1","i");
  const m=String(tag||"").match(re);return m?m[2].replace(/&amp;/g,"&"):"";
}
function kafanChallenge(r){
  const t=String(r?.html||"")+" "+String(r?.finalUrl||"");
  return [403,429,521].includes(Number(r?.status))||/验证码|滑动验证|安全验证|人机验证|访问验证|请完成验证|cf-chl-|Just a moment/i.test(t);
}
function kafanLogin(r){
  if(Number(r?.status)===401||isLoginPage(r||{}))return true;
  const t=wuaipojieText(r?.html||"");
  return /请先登录|登录后才能|您尚未登录|游客身份|登录信息已过期/.test(t);
}
function kafanSignInfo(html){
  const source=String(html||"");
  const open=source.match(/<a\b(?=[^>]*\bid=["']pper_a["'])[^>]*>/i);
  if(!open)return null;
  const start=source.indexOf(open[0]);
  const tail=source.slice(start+open[0].length);
  const end=tail.search(/<\/a\s*>/i);
  const inner=end>=0?tail.slice(0,end):"";
  const img=inner.match(/<img\b[^>]*>/i);
  return {tag:open[0],inner,src:img?htmlAttr(img[0],"src"):"",href:htmlAttr(open[0],"href"),onclick:htmlAttr(open[0],"onclick")};
}
function kafanAlready(html){
  const info=kafanSignInfo(html);
  return !!(info&&/wb\.png(?:[?#]|$)/i.test(info.src));
}
function kafanActionUrl(info){
  if(!info)return "";
  let candidate=info.href;
  if(!candidate||/^javascript:/i.test(candidate)||candidate==="#"){
    const js=info.onclick||"";
    const patterns=[/showWindow\s*\(\s*["'][^"']+["']\s*,\s*["']([^"']+)["']/i,/(?:window\.)?location(?:\.href)?\s*=\s*["']([^"']+)["']/i,/open\s*\(\s*["']([^"']+)["']/i];
    for(const re of patterns){const m=js.match(re);if(m){candidate=m[1];break;}}
  }
  if(!candidate||/^javascript:/i.test(candidate)||candidate==="#")return "";
  try{const u=new URL(candidate,KAFAN_ORIGIN);return u.origin===KAFAN_ORIGIN?u.href:"";}catch(_){return "";}
}
// 卡饭奖励：优先使用实际签到响应；积分页的经验变化仅在前后均成功读取时展示。
// 论坛 2018-07-15 公告曾规定每日签到 +1 经验；无法核实时标记为规则参考，不冒充接口返回。
function kafanMessage(html){
  const raw=String(html||"");
  const match=raw.match(/<(div|td|p)\b(?=[^>]*\bid=["']messagetext["'])[^>]*>([\s\S]*?)<\/\1\s*>/i);
  if(match)return wuaipojieText(match[2]).slice(0,300);
  // Discuz AJAX 通知可能以 XML/CDATA 包装 HTML。
  const xml=raw.match(/<!\[CDATA\[([\s\S]*?)\]\]>/i);
  if(xml){const txt=wuaipojieText(xml[1]);if(txt.length<=300)return txt;}
  if(!/<(?:html|head|body|title)\b/i.test(raw)){
    const txt=wuaipojieText(raw);if(txt.length<=300)return txt;
  }
  return "";
}
function kafanReward(message){
  const text=String(message||"");
  const patterns=[/(?:获得|奖励|增加|增加了|奖励了)\s*[:：]?\s*\+?\s*(\d+)\s*(经验(?:值)?|积分|卡币|金币|人气(?:值)?)/g,/(经验(?:值)?|积分|卡币|金币|人气(?:值)?)\s*(?:\+|增加)\s*(\d+)/g,/(?:获得|奖励|增加)\s*(经验(?:值)?|积分|卡币|金币|人气(?:值)?)\s*[:：]?\s*(\d+)/g];
  const rewards=new Map();
  for(let i=0;i<patterns.length;i++)for(const m of text.matchAll(patterns[i])){
    const unit=(i===0?m[2]:m[1]).replace(/值$/,'');const value=Number(i===0?m[1]:m[2]);
    if(Number.isSafeInteger(value)&&value>0)rewards.set(unit,value);
  }
  return Array.from(rewards,([unit,value])=>`+${value} ${unit}`).join(" · ");
}
function kafanExperience(html){
  const raw=String(html||"");
  // Discuz 积分列表/账户信息明确标注的经验值；不从整个论坛帖子列表猜数。
  const regions=Array.from(raw.matchAll(/<(?:li|tr|dd)\b[^>]*>([\s\S]*?)<\/(?:li|tr|dd)\s*>/gi),m=>wuaipojieText(m[1]));
  const values=[];
  for(const t of regions){const m=t.match(/^经验(?:值)?\s*[:：]?\s*([\d,]+)\s*(?:点)?$/);if(m){const v=Number(m[1].replace(/,/g,""));if(Number.isSafeInteger(v)&&v>=0)values.push(v);}}
  return values.length&&values.every(v=>v===values[0])?values[0]:null;
}
async function kafanExperienceInfo(){
  try{
    const p=await kafanRequest("查询账户经验",KAFAN_ORIGIN+"/home.php?mod=spacecp&ac=credit",KAFAN_ORIGIN+"/");
    if(p.status<200||p.status>=300||kafanChallenge(p)||kafanLogin(p))return null;
    return kafanExperience(p.html);
  }catch(_){return null;}
}
function kafanRewardLine(message,before,after,state){
  const reward=kafanReward(message);
  let line="";
  if(state==="success"){
    if(reward)line="本次奖励："+reward+"（网站返回）";
    else if(before!==null&&after!==null&&after>before)line=`签到期间经验变化：+${after-before}（账户前后对比）`;
    else line="本次奖励：未核实（论坛历史规则：每日 +1 经验）";
  }else if(state==="already")line=reward?"今日奖励："+reward+"（网站返回）":"今日奖励：未核实（论坛历史规则：每日 +1 经验）";
  return (line?"\n"+line:"")+"\n当前经验："+(after===null?"暂未获取":after.toLocaleString("zh-CN"));
}
async function checkKafan(diagnostic=false){
  const home=await kafanRequest("读取主页与签到状态",KAFAN_ORIGIN+"/");
  if(kafanChallenge(home))return result("blocked","卡饭论坛触发验证码或访问限制，请先在正常网页完成人工验证");
  if(home.status<200||home.status>=300)return result("failed",`卡饭论坛主页请求失败：HTTP ${home.status}${home.error?"，"+home.error:""}`);
  if(kafanLogin(home))return result("login","未检测到有效的卡饭论坛登录会话，请先登录 https://bbs.kafan.cn/");
  const info=kafanSignInfo(home.html);
  if(!info)return result("failed","卡饭论坛主页未找到 #pper_a 签到入口；可能页面结构已变化或当前页面没有显示签到模块");
  const already=kafanAlready(home.html);
  if(diagnostic)return result("ready","登录有效；"+(already?"今日已签到":"检测到签到入口")+kafanRewardLine("",null,await kafanExperienceInfo(),already?"already":"ready"));
  if(already)return result("already","今日已签到"+kafanRewardLine("",null,await kafanExperienceInfo(),"already"));
  if(!/dk\.png(?:[?#]|$)/i.test(info.src))return result("failed","未识别明确的待签到图标，未提交请求");
  const actionUrl=kafanActionUrl(info);
  if(!actionUrl)return result("failed","未能解析同站签到链接；未提交请求");
  const before=await kafanExperienceInfo();
  const action=await kafanRequest("提交签到",actionUrl,KAFAN_ORIGIN+"/");
  if(kafanChallenge(action))return result("blocked","卡饭论坛签到请求触发验证码或访问限制，请在网页端完成人工验证后重试");
  if(kafanLogin(action))return result("login","提交卡饭签到时登录会话失效，请重新登录");
  if(action.status<200||action.status>=300)return result("failed",`卡饭论坛签到请求失败：HTTP ${action.status}${action.error?"，"+action.error:""}`);
  const message=kafanMessage(action.html);
  if(/今天已经签到|今日已签到|您今天已经签到|已经签过/.test(message))return result("already","今日已签到"+kafanRewardLine(message,null,await kafanExperienceInfo(),"already"));
  const verify=await kafanRequest("复查签到状态",KAFAN_ORIGIN+"/",actionUrl);
  if(kafanChallenge(verify))return result("blocked","卡饭签到提交后复查时触发验证，暂时无法确认结果");
  if(kafanLogin(verify))return result("login","卡饭签到后复查时登录会话失效");
  if((verify.status>=200&&verify.status<300&&kafanAlready(verify.html))||/签到成功|打卡成功|成功获得/.test(message)){
    const after=await kafanExperienceInfo();
    return result("success","签到成功"+kafanRewardLine(message,before,after,"success"));
  }
  return result("failed","签到请求已发送，但未确认成功"+(message?"\n网站返回："+message.slice(0,180):""));
}

// 通信人家园：每日访问论坛，确认浏览器已有登录会话；不模拟密码登录或猜测签到接口。
const TXRJY_HOME = "https://www.txrjy.com/forum.php";
function txrjyPageState(r){
  const raw=String(r?.html||"");
  if([403,429,521].includes(r.status)||isChallenge(r)||/waf_zw_verify|wzws_sid|请开启JavaScript|请完成(?:人机|安全|滑动)验证|访问过于频繁/i.test(raw))return "blocked";
  if(r.status===401)return "login";
  if(r.status<200||r.status>=300)return "failed";
  let target;
  try{target=new URL(r.finalUrl);if(target.origin!==new URL(TXRJY_HOME).origin)return "unknown";}catch(_){return "unknown";}
  if(/\/member\.php$/i.test(target.pathname)&&target.searchParams.get("mod")==="logging"&&target.searchParams.get("action")==="login")return "login";
  // Discuz 已登录页面的正向标记：非零 discuz_uid 或同站退出链接。
  // 不将帖子中的用户名或普通 HTTP 200 当成已登录。
  const uid=raw.match(/\b(?:var\s+)?discuz_uid\s*=\s*["']?(\d+)["']?\s*[,;]/i);
  if(uid)return Number(uid[1])>0?"ready":"login";
  for(const tag of raw.match(/<a\b[^>]*>/gi)||[]){
    const href=htmlAttr(tag,"href");
    if(!href)continue;
    try{const link=new URL(href,TXRJY_HOME);
      if(link.origin===new URL(TXRJY_HOME).origin&&/\/member\.php$/i.test(link.pathname)&&link.searchParams.get("mod")==="logging"&&link.searchParams.get("action")==="logout")return "ready";
    }catch(_){}
  }
  const visible=wuaipojieText(raw);
  if(/请\s*登录\s*后使用快捷导航|请先登录后才能继续浏览|您尚未登录|您所在的用户组\s*[（(]游客[）)]/.test(visible))return "login";
  if((raw.match(/<a\b[^>]*>/gi)||[]).some(tag=>{
    try{const link=new URL(htmlAttr(tag,"href"),TXRJY_HOME);return link.origin===new URL(TXRJY_HOME).origin&&/\/member\.php$/i.test(link.pathname)&&link.searchParams.get("mod")==="logging"&&link.searchParams.get("action")==="login";}catch(_){return false;}
  }))return "login";
  return "unknown";
}
async function checkTxrjy(diagnostic=false){
  const r=await safeRequest("通信人家园 "+(diagnostic?"登录诊断":"每日访问"),{method:"GET",url:TXRJY_HOME,timeout:20000,
    headers:{Accept:"text/html,application/xhtml+xml",Referer:TXRJY_HOME,"Cache-Control":"no-cache"}});
  const state=txrjyPageState(r);
  if(state==="ready")return result(diagnostic?"ready":"success",diagnostic?"登录状态有效":"每日登录访问成功");
  if(state==="login")return result("login","请先在当前浏览器登录 "+TXRJY_HOME);
  if(state==="blocked")return result("blocked","通信人家园访问受限，请在正常网页完成验证后重试");
  if(state==="failed")return result("failed","通信人家园访问失败：HTTP "+r.status+(r.error?"，"+r.error:""));
  return result("failed","已访问论坛，但未识别到有效登录标记；请检查网页登录状态");
}

// 看雪论坛：依据公开签到请求（user-signin.htm，POST csrf_token）独立实现。
// https://github.com/Cat-zaizai/ZaiZaiCat-Checkin/blob/main/script/kanxue/api.py
// 仅复用浏览器会话，CSRF 参数从同站页面即时读取，不保存、不打印，不填写固定用户 UID。
const KANXUE_HOME = "https://bbs.kanxue.com/";
const KANXUE_SIGN = KANXUE_HOME+"user-signin.htm";
function kanxueTaskUrl(value){
  try{
    const u=new URL(value,KANXUE_HOME);
    if(u.origin===new URL(KANXUE_HOME).origin&&!u.username&&!u.password&&/^\/user-tasks-\d+(?:-\d+)?\.htm$/.test(u.pathname)&&!u.search&&!u.hash)return u.href;
  }catch(_){}
  return "";
}
function kanxueToken(html){
  const raw=String(html||"");
  const candidates=[];
  for(const tag of raw.match(/<(?:input|meta)\b[^>]*>/gi)||[]){
    if(/^(?:csrf_token|csrf-token)$/i.test(htmlAttr(tag,"name")||htmlAttr(tag,"id")))
      candidates.push(htmlAttr(tag,"value")||htmlAttr(tag,"content"));
  }
  for(const m of raw.matchAll(/(?:\bcsrf_token\b|["']csrf_token["'])\s*[:=]\s*["']([^"'\s<>]{8,256})["']/gi))candidates.push(m[1]);
  const valid=[...new Set(candidates.filter(s=>/^[A-Za-z0-9._~+\/=-]{8,256}$/.test(s||"")))];
  return valid.length===1?valid[0]:"";
}
function kanxuePage(r){
  const raw=String(r?.html||"");
  if([403,429,521].includes(r.status)||isChallenge(r)||/waf_zw_verify|wzws_sid|请完成(?:人机|安全|滑动)验证|Please enable JavaScript and refresh the page/i.test(raw))return {state:"blocked"};
  if(r.status===401)return {state:"login"};
  if(r.status<200||r.status>=300)return {state:"failed"};
  try{
    const u=new URL(r.finalUrl);
    if(u.origin!==new URL(KANXUE_HOME).origin)return {state:"failed"};
    if(/^\/user-login(?:-[^/]*)?\.htm$/i.test(u.pathname)||/\/login(?:\/|$)/i.test(u.pathname))return {state:"login"};
  }catch(_){return {state:"failed"};}
  const uid=raw.match(/\b(?:var|let|const)\s+(?:g_uid|uid)\s*=\s*["']?(\d+)["']?\s*[,;]/i);
  const logout=(raw.match(/<a\b[^>]*>/gi)||[]).some(tag=>{
    try{
      const link=new URL(htmlAttr(tag,"href"),KANXUE_HOME);
      return link.origin===new URL(KANXUE_HOME).origin&&/^\/user-logout(?:-[^/]*)?\.htm$/i.test(link.pathname);
    }catch(_){return false;}
  });
  if(uid&&Number(uid[1])===0&&!logout)return {state:"login"};
  const logged=logout||!!(uid&&Number(uid[1])>0);
  const token=kanxueToken(raw);
  const hasSign=/user-signin\.htm/i.test(raw);
  return {state:logged?"ready":token&&hasSign?"candidate":"unknown",token,hasSign};
}
function kanxueResponse(r){
  if([403,429,521].includes(r.status)||isChallenge(r)||/waf_zw_verify|wzws_sid/i.test(r.html||""))return result("blocked","签到接口访问受限，请在网页完成验证");
  if(r.status===401)return result("login","请重新登录");
  try{const u=new URL(r.finalUrl);if(u.origin!==new URL(KANXUE_HOME).origin)return result("failed","签到接口发生跨域跳转");
    if(/^\/user-login(?:-[^/]*)?\.htm$/i.test(u.pathname)||/\/login(?:\/|$)/i.test(u.pathname))return result("login","请重新登录");
  }catch(_){return result("failed","签到响应地址无法核实");}
  if(r.status<200||r.status>=300)return result("failed","签到请求失败：HTTP "+r.status+(r.error?"，"+r.error:""));
  const body=r.body;
  if(!body||typeof body!=="object"||Array.isArray(body))return result("failed","签到接口未返回可确认的 JSON 结果");
  const msg=typeof body.message==="string"||typeof body.message==="number"?String(body.message).trim():"";
  if(/未登录|请先登录|请登录|登录失效|登录过期|login required/i.test(msg))return result("login","请重新登录");
  if(/验证码|人机验证|安全验证|访问受限|操作频繁/.test(msg))return result("blocked","请在网页完成验证后重试");
  if(/(?:csrf|token|令牌).*(?:失效|错误|无效|不匹配|过期|失败)|非法请求/i.test(msg))return result("failed","签到参数校验未通过，请刷新网页登录后重试");
  if(/(?:今日|今天|当日).{0,8}(?:已签到|已经签到|已签过)|已经签到|重复签到|明天再来|already\s*(?:signed|checked)/i.test(msg))return result("already","今日已签到");
  if(body.code===0||body.code==="0"){
    const m=msg.match(/(?:获得|奖励|领取|增加)?\s*\+?\s*(\d+(?:\.\d+)?)\s*(?:枚|个|点)?\s*(?:雪币|kx币)/i)||msg.match(/(?:雪币|kx币)\s*(?:\+|增加|奖励[:：]?)\s*(\d+(?:\.\d+)?)/i);
    if(m)return result("success","签到成功\n本次奖励：+"+m[1]+" 雪币");
    if(/^\d+(?:\.\d+)?$/.test(msg))return result("success","签到成功\n本次奖励："+msg+"（接口未注明单位）");
    return result("success","签到成功\n本次奖励：接口未返回明确雪币数量");
  }
  const code=typeof body.code==="number"||/^-?\d+$/.test(String(body.code))?String(body.code):"未知";
  return result("failed","签到未确认：code="+code+"，请查看网页签到状态");
}
async function checkKanxue(diagnostic=false){
  const get=url=>safeRequest("看雪论坛 登录与签到参数",{method:"GET",url,timeout:20000,headers:{Accept:"text/html,application/xhtml+xml",Referer:KANXUE_HOME,"Cache-Control":"no-cache"}});
  const configured=getConfig("KanxueTaskUrl","").trim();
  const taskUrl=configured?kanxueTaskUrl(configured):"";
  if(configured&&!taskUrl)return result("failed","看雪任务页地址格式不正确");
  let page=await get(KANXUE_HOME), info=kanxuePage(page), referer=KANXUE_HOME;
  if(info.state==="blocked")return result("blocked","网页访问受限，请在正常网页完成验证");
  if(info.state==="login")return result("login","请重新登录");
  if(info.state==="failed")return result("failed","看雪主页请求未通过：HTTP "+page.status);
  // 仅在主页缺少所需参数/登录标记时，尝试用户自行配置的同站任务页。
  if(taskUrl&&(!info.token||info.state==="unknown")){
    const extra=await get(taskUrl), next=kanxuePage(extra);
    if(next.state==="blocked")return result("blocked","任务页访问受限，请在网页完成验证");
    if(next.state==="login")return result("login","请重新登录");
    if(next.token&&["ready","candidate"].includes(next.state)){page=extra;info=next;referer=taskUrl;}
  }
  if(diagnostic){
    if(info.state==="ready")return result("ready","登录有效；"+(info.token?"已获取签到参数":"签到参数未获取（请配置个人任务页）"));
    return result("failed","无法确认当前登录状态；请网页登录后重试");
  }
  if(!info.token||!["ready","candidate"].includes(info.state))return result("failed","未获取当前会话的签到参数；请先登录或配置个人任务页");
  // 一次 POST；若服务器返回已签到则正常结束，失败不重复提交。
  const response=await safeRequest("看雪论坛 提交签到",{method:"POST",url:KANXUE_SIGN,timeout:20000,
    headers:{Accept:"application/json, text/plain, */*","Content-Type":"application/x-www-form-urlencoded; charset=UTF-8","X-Requested-With":"XMLHttpRequest",Origin:new URL(KANXUE_HOME).origin,Referer:referer},
    data:"csrf_token="+encodeURIComponent(info.token)});
  return kanxueResponse(response);
}

// ===== 新增站点只需添加配置、授权域名及注册项 =====
const TASKS = [
  {id:"WorkBuddy", name:"WorkBuddy", run:checkWorkBuddy},
  {id:"V2EX", name:"V2EX", run:checkV2EX},
  {id:"WPS", name:"WPS 灵犀", run:checkWPS},
  {id:"Enshan", name:"恩山论坛", run:checkEnshan},
  {id:"Wuaipojie", name:"吾爱破解", run:checkWuaipojie},
  {id:"Netease", name:"网易云音乐", run:checkNetease},
  {id:"Kafan", name:"卡饭论坛", run:checkKafan},
  {id:"Txrjy", name:"通信人家园", run:checkTxrjy},
  {id:"Kanxue", name:"看雪论坛", run:checkKanxue},
];
const STATE_LABEL = {success:"✅ 成功",already:"☑️ 已签到",ready:"✅ 登录有效",login:"🔑 登录未通过",blocked:"⚠️ 访问受限",failed:"❌ 失败",disabled:"⏸ 已关闭",skipped:"— 未选择"};
const MODES=["正常签到","仅检测登录状态","仅执行 WorkBuddy","仅执行 V2EX","仅执行 WPS 灵犀","仅执行恩山论坛","仅执行吾爱破解","仅执行网易云音乐","仅执行卡饭论坛","仅执行通信人家园","仅执行看雪论坛","仅测试通知"];
async function main(){
  const rawMode=getConfig("RunMode","正常签到");
  const mode=MODES.includes(rawMode)?rawMode:"仅检测登录状态", diagnostic=mode==="仅检测登录状态";
  log("v1.4.8 开始执行，模式="+mode);
  if(mode==="仅测试通知"){
    const preview=[{name:"WorkBuddy",state:"success",message:"领取成功（模拟）\n本次奖励：+100 积分\n连续签到：7 天\n剩余积分：1,280.50 积分"},{name:"V2EX",state:"success",message:"领取成功（模拟）\n本次奖励：+20 铜币\n领取后余额：0 金币 · 12 银币 · 345 铜币"},{name:"WPS 灵犀",state:"login",message:"请重新登录（模拟）"},{name:"恩山论坛",state:"success",message:"签到成功（模拟）\n本次奖励：+5 积分\n连续签到：3 天"},{name:"吾爱破解",state:"success",message:"签到成功（模拟）"},{name:"网易云音乐",state:"success",message:"网页端与移动端签到流程已执行\n网页端：签到成功，经验 +2\n移动端：签到成功，经验 +3"},{name:"卡饭论坛",state:"success",message:"签到成功（模拟）\n本次奖励：+1 经验（模拟）\n当前经验：520（模拟）"},{name:"通信人家园",state:"success",message:"每日登录访问成功（模拟）"},{name:"看雪论坛",state:"success",message:"签到成功（模拟）\n本次奖励：+3 雪币（模拟）"}];
    const summary="模拟数据 · 未执行签到";
    await notifyWithPush("每日签到集合 · 通知测试",summary+"\n\n"+preview.map(r=>STATE_LABEL[r.state]+" · "+r.name+"\n"+r.message).join("\n\n"),false,true,{rows:preview,summary,time:beijingTime(),test:true});return "notification-test";
  }
  const selected={"仅执行 WorkBuddy":"WorkBuddy","仅执行 V2EX":"V2EX","仅执行 WPS 灵犀":"WPS","仅执行恩山论坛":"Enshan","仅执行吾爱破解":"Wuaipojie","仅执行网易云音乐":"Netease","仅执行卡饭论坛":"Kafan","仅执行通信人家园":"Txrjy","仅执行看雪论坛":"Kanxue"}[mode];
  const rows=[];
  for(const task of TASKS){
    let r;
    if(selected&&selected!==task.id)r=result("skipped","本轮未选择");
    else if(!selected&&getConfig(task.id,"开启",["开启","关闭"])==="关闭")r=result("disabled","未执行");
    else {try{log("开始："+task.name);r=await task.run(diagnostic);}catch(_){r=result("failed","执行异常，请查看脚本猫日志及站点权限");}}
    rows.push({name:task.name,...r});log(`${task.name}：${STATE_LABEL[r.state]} ${r.message}`);
  }
  const count=s=>rows.filter(r=>r.state===s).length;
  const failed=count("failed")+count("login")+count("blocked");
  const summary=(diagnostic?`登录有效 ${count("ready")} · 未通过 ${failed}`:`成功 ${count("success")} · 已签到 ${count("already")} · 失败 ${failed}`)+` · 未执行 ${count("disabled")+count("skipped")}`;
  const time=beijingTime();
  const text=summary+"\n\n"+rows.map(r=>`${STATE_LABEL[r.state]} · ${r.name}\n${r.message}`).join("\n\n")+"\n\n执行时间："+time+"\nLuQI · v1.4.8";
  try{
    const record={at:new Date().toISOString(),mode,rows};
    if(diagnostic){GM_setValue("collection.lastLoginDiagnostic",record);}else{
      const history=GM_getValue("collection.history",[]);GM_setValue("collection.history",[record,...(Array.isArray(history)?history:[])].slice(0,30));GM_setValue("collection.lastResult",record);}
  }catch(_){log("保存历史失败","warn");}
  await notify("每日签到集合 · "+(diagnostic?"登录诊断":mode),text,failed>0,{rows,summary,time,failed,diagnostic});
  if(failed)throw new Error(`签到集合：${failed} 项未通过，请查看日志`);
  return "done";
}
return main();
