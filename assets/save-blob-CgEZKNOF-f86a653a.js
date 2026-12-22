function c(t,n){const o=URL.createObjectURL(t),e=document.createElement("a");e.href=o,e.download=n,e.rel="noopener",e.click(),window.setTimeout(()=>URL.revokeObjectURL(o),6e4)}export{c as s};
