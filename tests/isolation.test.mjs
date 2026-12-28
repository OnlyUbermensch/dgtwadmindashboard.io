import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {runInNewContext} from "node:vm";

const code=readFileSync(new URL("../app.js",import.meta.url),"utf8");
const gate=readFileSync(new URL("../profit.js",import.meta.url),"utf8");
const prod="https://dgtwcsbot-admindashboard.pages.dev";
const preview="https://phase2a-preview.dgtwcsbot-admindashboard.pages.dev";
const live="https://dgtwcsbot.definitegenuinetw.workers.dev";
const stage="https://dgtwcsbot-staging.definitegenuinetw.workers.dev";
const local="http://localhost:9000";
function routing(origin,override="",saved=""){
  const cache=new Map([["dgtwcsbot_admin_api_base",saved]]);
  const location=new URL(origin);
  location.search=new URLSearchParams({api:override});
  const sessionStorage={getItem:k=>cache.get(k),setItem:(k,v)=>cache.set(k,v),removeItem:k=>cache.delete(k)};
  return runInNewContext(code.slice(code.indexOf("const SESSION_KEY"),code.indexOf("const PERMISSIONS"))+
    code.slice(code.indexOf("function sanitizeApiBase"),code.indexOf("function showToast"))+
    "({base:resolveApiBase(),sanitizeApiBase})",{location,sessionStorage,URL,URLSearchParams});
}

test("production and preview never exchange API destinations",()=>{
  for(const [site,expected] of [[prod,live],[preview,stage],["https://other.invalid",stage]]){
    for(const next of [stage,live,local,"https://other.invalid",live+"/extra",live+":8080","http://localhost"]){
      assert.equal(routing(site,next).base,expected);
      assert.equal(routing(site,"",next).base,expected);
      assert.equal(routing(site).sanitizeApiBase(next),next===expected?expected:"");
    }
  }
});

test("loopback development accepts local mocks and staging only",()=>{
  assert.equal(routing(local).base,stage);
  assert.equal(routing(local,local).base,local);
  assert.equal(routing(local,live).base,stage);
  assert.equal(routing(local,"http://localhost.invalid").base,stage);
  assert.equal(routing(local,"https://other.invalid").base,stage);
});

test("login cannot follow redirects or restore a session with unknown destination",()=>{
  assert.match(code,/redirect:\s*"error"/);
  assert.match(code,/if \(sessionApi !== state.apiBase\) clearSession\(\)/);
});

test("business links exist only on the production Dashboard",()=>{
  for(const origin of [prod,preview,local]){
    const links=[];
    const document={createElement(tag){
      const n={append(){},remove(){}};
      if(tag==="a")links.push(n);
      return n;
    }};
    const window={};
    runInNewContext(gate,{window,document,location:new URL(origin)});
    window.createProfitView({replaceChildren(){}});
    assert.equal(links.length,origin===prod?2:0);
    for(const a of links){
      assert.equal(new URL(a.href).origin,"https://admin.shopify.com");
      assert.equal(a.referrerPolicy,"no-referrer");
      assert.equal(a.rel,"noopener noreferrer");
    }
  }
});
