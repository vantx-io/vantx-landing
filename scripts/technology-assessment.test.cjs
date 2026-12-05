const test=require("node:test");const assert=require("node:assert/strict");const {prioritize}=require("../landing/js/technology-assessment.js");
test("separates gaps, unknown evidence, partial and established",()=>assert.deepEqual(prioritize(["0","unknown","1","2","0","unknown"]),{gap:[0,4],partial:[2],unknown:[1,5],established:[3]}));
test("all established remains self-report only",()=>assert.deepEqual(prioritize(Array(6).fill("2")),{gap:[],partial:[],unknown:[],established:[0,1,2,3,4,5]}));
test("rejects invalid or incomplete answers",()=>{assert.throws(()=>prioritize(["0"]));assert.throws(()=>prioritize(["0","1","2","unknown","3","2"]));});
