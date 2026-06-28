const attrs = [
  "accept", "accept-charset", "accesskey", "action", "align", "alt", 
  "async", "autocomplete", "autofocus", "autoplay", "bgcolor", "border", 
  "checked", "cite", "class", "color", "cols", "colspan", "content", 
  "contenteditable", "controls", "coords", "data-*", "datetime", "default", 
  "defer", "dir", "disabled", "download", "draggable", "enctype", "for", 
  "form", "formaction", "headers", "height", "hidden", "href", "hreflang", 
  "id", "ismap", "itemprop", "kind", "label", "lang", "list", "loop", 
  "max", "maxlength", "media", "method", "min", "multiple", "name", 
  "novalidate", "open", "pattern", "placeholder", "poster", "preload", 
  "readonly", "rel", "required", "reversed", "rows", "rowspan", "sandbox", 
  "scope", "selected", "shape", "size", "sizes", "span", "spellcheck", 
  "src", "srcdoc", "srclang", "srcset", "start", "step", "style", 
  "tabindex", "target", "title", "type", "usemap", "value", "width", 
  "wrap", "onClick", "onDoubleClick", "onMouseDown", "onMouseUp", 
  "onMouseEnter", "onMouseLeave", "onMouseMove", "onMouseOut", 
  "onMouseOver", "onKeyDown", "onKeyPress", "onKeyUp", "onFocus", 
  "onBlur", "onChange", "onSubmit", "onInput", "onLoad", "onError"
];

function h(tag,props,children){
    return {tag,props,children}
}

function mount(vnode,container, customEvt = {}){
    let tag = (vnode.el = document.createElement(vnode.tag));
    for(let prop in vnode.props){
        let attr;
        let val = vnode.props[prop];
            console.log(prop, );

        if(prop[0] == "_" && customEvt.hasOwnProperty(prop.slice(1, prop.length))){
            tag.addEventListener(prop.slice(1, prop.length),val);
            tag.dispatchEvent(customEvt[prop.slice(1, prop.length)])
        }
        else if(prop.startsWith("on")){
            tag.addEventListener(prop.slice(2,prop.length).toLowerCase(),val)
        }
        else if(prop === "style"){
            Object.keys(vnode.props[prop]).forEach(x=>{
            tag.style[x] = vnode.props[prop][x];
            })
        }
        else{
            if(!attrs.includes(prop)){
                if(customEvt.hasOwnProperty(prop)) return;
                customEvt[prop] = new CustomEvent(prop, val);
            }
            tag.setAttribute(prop,val);
        }
    }
    if(typeof vnode.children == "string"){
        tag.innerText = vnode.children;
    }
    else{
        vnode.children.forEach(x=>mount(x,tag,customEvt))
    }
    
    container.appendChild(tag);
}

function unmount(nodev){
    nodev.el.parentElement.removeChild(nodev.el);
}

function patch(n1,n2){
    let el = (n2.el = n1.el);
    if(n1.tag !== n2.tag){
        mount(n2,el.parentElement);
        unmount(n1);
    }
    else{
        if(typeof n2.children == "string"){
            if(typeof n1.children == "string"){
            n2.el.children.textContent = "";
    mount(n2,el.parentElement)
    unmount(n1);
        }
        else{
            n2.el.textContent = n2.children;
        }
            
        }
        
        else{
            const c1 = n1.children;
            const c2 = n2.children;
            
            
            for(let i = 0; i < Math.min(c1.length,c2.length); i++){
                patch(c1[i],c2[i]);
            }
            if(c2.length>c1.length){
                n2.children.splice(c1.length>-c2.length).forEach(x=>mount(x,el));
            }
            else if(c1.length>c2.length){
                n2.children.splice(c2.length-c1.length).forEach(x=>unmount(x));
            }
        }
    }
}
let activeEffect = null;

class Dep {
    constructor(){
        this.set = new Set();
    }
    notify(){
        this.set.forEach(x=>x());
    }

    sub(){
        if(activeEffect) this.set.add(activeEffect);
    }

}
function watchEffect(fn){
    activeEffect = fn;
    fn();
    activeEffect = null;
}
function reactive(obj){
    Object.keys(obj).forEach(x=>{
      let dep = new Dep();
      let value = obj[x];
      Object.defineProperty(obj,x,{
        get (){
            dep.sub();

            return value;
        },
        set(newV){
            
            value = newV;
            dep.notify();
                      
        }
      })  
    })
    return obj;
}
// let x = h("div",{style:"color:red"}, [h("h3", null, "xerb"),h("input", null, ""),h("p",{style:"color:green"},"eefwwd")]);
// let y = h("div",{style:"background:green"}, [h("h1", null, "xeelah"),h("h4", {g:{detail:{b:2}},_g:(e)=>console.log(e.detail.b*e.detail.b)}, "baba"),h("h4", null, "goooo"),h("textarea", {value:"ejfheewdfshunuwedcn", onClick:()=>alert(12)}, "")]);
let n = h("div",{style:{color:"red",fontSize:"100px",fontFamily:"sans-serif"},g:{detail:{b:2}},_g:(e)=>console.warn(e.detail.b*e.detail.b)},"beee");
mount(n,document.getElementById("app"))
// unmount(x)
let b = reactive({count:0, bool:false});
watchEffect(()=>{
    console.log(b.count,b.bool)
})
b.count++;
b.count++;
b.count++;
b.count++;
b.count++;
b.bool = true;
// patch(x,y)