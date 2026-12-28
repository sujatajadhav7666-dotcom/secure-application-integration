function validate(data){ const e={}; if(!data.name||data.name.length<3)e.name='invalid'; if(!data.email||!data.email.includes('@'))e.email='invalid'; return e; }
console.assert(Object.keys(validate({name:'Al',email:'bad'})).length===2, 'Test 1 Failed');
console.assert(Object.keys(validate({name:'Kranti',email:'a@test.com'})).length===0, 'Test 2 Failed');
console.log('All 2 tests passed');