import test from'node:test';import assert from'node:assert/strict';import{diagnose,simulate,validateUrl}from'../src/diagnose.ts';
test('auth failure and rate limit guidance',()=>{assert.match(diagnose(401,100)[0],/token expiry/);assert.match(diagnose(429,100)[0],/Retry-After/)});
test('slow server response provides latency hint',()=>assert.equal(diagnose(500,2100).length,2));
test('simulated rate limit includes Retry-After',()=>assert.equal(simulate(429).headers['retry-after'],'30'));
test('URL validation blocks insecure or credential URLs',()=>{assert.throws(()=>validateUrl('http://example.com'));assert.throws(()=>validateUrl('https://a:b@example.com'));assert.throws(()=>validateUrl('https://example.com:8443'));assert.equal(validateUrl('https://example.com').hostname,'example.com')});
test('network failure distinguishes no HTTP response',()=>assert.match(diagnose(0,100)[0],/No HTTP response/));
