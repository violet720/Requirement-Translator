(function(root){
'use strict';
const cases=[
{label:'NPI 備料與供應商稽核',text:'客戶希望一月底前試產100套新規格產品。RD 尚未確認 BOM 版本，新供應商稽核約需4–6週，供應商沒有現貨，採購尚未確認交期。'},
{label:'缺料與替代料',text:'RD 需要100套料件進行打板，原料缺貨，供應商須重新排產。希望盡快改用替代料，但規格、驗證與批准尚未確認。'},
{label:'交期異動與通知',text:'供應商交期延後，希望系統自動通知 RD、物控及 PM，但尚未定義通知觸發條件、接收人與時限。'},
{label:'跨部門資料授權',text:'跨分公司查閱資料需要主管核准，希望流程更方便，但尚未定義授權範圍、有效期限與撤銷條件。'}];
const checks=[
['PM／需求提出者','需求與期限','確認目標、數量、需求日期及驗收條件。'],
['RD','規格與工程可行性','確認 BOM 版本、單套用量、打板套數、技術限制與替代料驗證。'],
['PJE／物控','物料供需','確認可用庫存、已配置量、需求日前可用到貨及淨缺料。'],
['採購／供應商（Vendor）','採購與供應','確認樣品、PO、排產、承諾交期及成本限制。'],
['品質／供應商管理','資格與合規','確認供應商稽核、建檔、材料合規及必要放行證據。'],
['PM／PJE','時程與風險','確認備料期限、依賴關係、延誤影響及風險回報。'],
['RD／製造／驗證單位','製造與驗證','確認製造資源、測試安排、驗收條件及負責人。']];
function analyze(text,force=false){
 const s=String(text||'').trim();
 if(!s)return {manufacturing:false,checks:[],flags:[]};
 const manufacturing=force||/NPI|BOM|MRP|試產|打板|物料|備料|缺料|缺貨|替代料|供應商|採購|稽核|排產|交期|vendor|supplier|material/i.test(s);
 const flags=[];
 if(manufacturing&&/稽核|新供應商/i.test(s))flags.push('供應商資格與建檔可能影響時程；未核准不得跳過必要程序。');
 if(manufacturing&&/缺料|缺貨|無庫存|沒有現貨|重新排產|替代料/i.test(s))flags.push('供應異常：確認實際可用量、承諾交期與已核准替代方案。');
 if(manufacturing&&/月底|交期|延後|期限|盡快/i.test(s))flags.push('時程風險：確認確切日期與各工作依賴。');
 const list=manufacturing?checks:[['需求提出者／PM','需求與驗收','確認使用者、目的、範圍及驗收條件。'],['SA／工程師','技術與資源','確認技術限制、資料來源、權限、成本與時間。'],['權責人員','人工確認','確認未解決事項、驗證方式與批准證據。']];
 return {manufacturing,checks:list.map(([owner,label,question])=>({owner,label,question})),flags};
}
function assessment(rows){const open=rows.filter(r=>r.status!=='confirmed'||!String(r.evidence||'').trim()).length;return {ready:rows.length>0&&open===0,open,total:rows.length};}
const api={cases,analyze,assessment};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.RequirementFeasibility=api;
})(typeof globalThis!=='undefined'?globalThis:this);
