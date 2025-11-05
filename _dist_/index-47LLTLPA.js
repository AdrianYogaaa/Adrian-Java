"use strict";var c=Object.create;var n=Object.defineProperty;var d=Object.getOwnPropertyDescriptor;var p=Object.getOwnPropertyNames;var b=Object.getPrototypeOf,g=Object.prototype.hasOwnProperty;var l=(t,e)=>n(t,"name",{value:e,configurable:!0});var u=(t,e)=>()=>(e||t((e={exports:{}}).exports,e),e.exports);var f=(t,e,i,s)=>{if(e&&typeof e=="object"||typeof e=="function")for(let a of p(e))!g.call(t,a)&&a!==i&&n(t,a,{get:()=>e[a],enumerable:!(s=d(e,a))||s.enumerable});return t};var o=(t,e,i)=>(i=t!=null?c(b(t)):{},f(e||!t||!t.__esModule?n(i,"default",{value:t,enumerable:!0}):i,t));var r=u((v,h)=>{h.exports={}});var m=u(()=>{"use strict";var y=["Mauris ultricies sed sapien eget malesuada. Suspendisse et aliquet odio, id ultrices erat. Praesent vehicula erat nulla. Aliquam a lorem urna. Donec.","Duis at tellus et ex bibendum pellentesque sed in nibh. Sed aliquet, diam id mollis facilisis, massa metus accumsan elit, at mattis magna.","Sed non nibh quam. Pellentesque eget ultrices diam. Aliquam diam justo, consectetur ac dui lobortis, vestibulum bibendum lorem. Sed porta pulvinar."];function q(t){let e=0;
          let __loopIt_0_81144 = 0;
          for (let i of t) {
            if (__loopIt_0_81144++ > 1500) {
              global.infiniteLoopError = new RangeError(
                'Potential infinite loop: exceeded ' + 1500 + ' iterations. You can disable Loop Protection on the Run popup.'
              );
              console.warn(global.infiniteLoopError)
              throw global.infiniteLoopError;
            }
        let s=i.trim().split(/\s+/);s.length>e&&(e=s.length)}return e}l(q,"result");console.log(q(y))});setTimeout(()=>Promise.resolve().then(()=>o(r())),0);setTimeout(()=>Promise.resolve().then(()=>o(m())),0);
