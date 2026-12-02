// Kiểm tra quy tắc giá bán lẻ trong gia-ban-le.html: node test-gia-buon.cjs
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const html=fs.readFileSync(__dirname+'/gia-ban-le.html','utf8');
const code=html.match(/<script>([\s\S]*?)<\/script>/)[1];
const m={exports:{}};vm.runInNewContext(code,{module:m,console});
const {retailAdd,retailPrice,parseMoney}=m.exports;
assert.equal(retailPrice(9990000),10490000);
assert.equal(retailPrice(10000000),11000000);
assert.equal(retailPrice(12010000),13010000);
assert.equal(retailPrice(30000000),31000000);
assert.equal(retailPrice(30000001),32000001);
assert.equal(retailPrice(45500000),47500000);
assert.equal(retailAdd(0),null);assert.equal(retailPrice(null),null);
assert.equal(parseMoney('11.510.000'),11510000);assert.equal(parseMoney('11,510,000'),11510000);
assert.equal(parseMoney('12010000 đ'),12010000);assert.equal(parseMoney(''),null);
const hash="'sha256-"+crypto.createHash('sha256').update(code).digest('base64')+"'";
assert.ok(html.includes("script-src "+hash+";"),'CSP chưa có mã băm đúng của script');
console.log('gia-ban-le: 12/12 kiểm tra đạt');
