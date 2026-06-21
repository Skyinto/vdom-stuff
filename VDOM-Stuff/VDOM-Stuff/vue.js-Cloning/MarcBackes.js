console.clear();
function h(tag, props, children) {



    return {
        tag,
        props,
        children
    }
}
const attrs = [
    "accept", "accept-charset", "accesskey", "action", "align", "alt", "async",
    "autocomplete", "autofocus", "autoplay", "bgcolor", "border", "buffered",
    "challenge", "charset", "checked", "cite", "class", "code", "codebase",
    "color", "cols", "colspan", "content", "contenteditable", "contextmenu",
    "controls", "coords", "crossorigin", "data", "data-*", "datetime", "default",
    "defer", "dir", "dirname", "disabled", "download", "draggable", "dropzone",
    "enctype", "for", "form", "formaction", "headers", "height", "hidden",
    "high", "href", "hreflang", "http-equiv", "icon", "id", "ismap", "itemprop",
    "keytype", "kind", "label", "lang", "language", "list", "loop", "low", "manifest",
    "max", "maxlength", "media", "method", "min", "minlength", "multiple", "muted",
    "name", "novalidate", "open", "optimum", "pattern", "ping", "placeholder",
    "poster", "preload", "radiogroup", "readonly", "rel", "required", "reversed",
    "rows", "rowspan", "sandbox", "scope", "scoped", "seamless", "selected",
    "shape", "size", "sizes", "span", "spellcheck", "src", "srcdoc", "srclang",
    "srcset", "start", "step", "style", "summary", "tabindex", "target", "title",
    "type", "usemap", "value", "width", "wrap"
];
let ce = 0;
function mount(vnode, container, customEvt = new Set()) {
    const el = (vnode.el = document.createElement(vnode.tag));
    let evt = [];
    for (let props in vnode.props) {
        const attr = vnode.props[props];

        if (props.startsWith("on")) {
            el.addEventListener(props.slice(2, props.length).toLowerCase(), attr);
        }
        else if (props[0] == "_" && customEvt.has(props.slice(1, props.length))) {
            el.addEventListener(props.slice(1, props.length), attr);

            const evtfind = evt.find(e => e.type == props.slice(1, props.length));
            el.dispatchEvent(evtfind);


        }
        else if (attrs.includes(props)) {
            el.setAttribute(props, attr);
        }
        else {
            evt.push(new CustomEvent(props, attr));
            customEvt.add(evt[evt.length - 1].type);
        }
        ce++;
    }
    if (typeof vnode.children === "string") {
        el.textContent = vnode.children;
    }
    else {
        vnode.children.forEach(x => mount(x, el, customEvt));
    }
    container.appendChild(el);
}

function unmount(nodev) {
    nodev.el.parentNode.removeChild(nodev.el);
}

function patch(n1, n2) {
    const el = (n2.el = n1.el);
    if (n1.tag !== n2.tag) {
        mount(n2, el.parentNode);
        unmount(n1);
    }
    else {
        if (typeof n2.children === "string") {
            if (n1.children !== n2.children) {
                el.textContent = n2.children;
            }
        }
        else {
            if (typeof n1.children === "string") {
                el.textContent = '';
                n2.children.forEach(x => mount(x, el))
            }
            else {
                const c1 = n1.children || [];
                const c2 = n2.children || [];

                const min = Math.min(c1.length, c2.length);
                for (let i = 0; i < min; i++) {
                    patch(c1[i], c2[i]);
                }
                if (c1.length > c2.length) {
                    c1.slice(c2.length).forEach(x => unmount(x));
                }
                else if (c1.length < c2.length) {

                    c2.slice(c1.length).forEach(x => mount(x, el))

                }

            }
        }
    }
}

function render(message) {

}

// const node1 = h('div', { class: 'container' }, [
//     h('h1', null, 'Hello World 🌍'),
//     h('p', null, 'Thanks for reading the marc.dev blog 😊'),
//     h('div', { style: "background-color:brown" }, [h('h3', null, 'grapher'), h('strike', null, "BOOOLDED")]),
//     h('button', { style: "background:green" }, "clickes")
// ])
// const node2 = h('div', { class: 'container' }, [
//     h('h1', null, 'Worldie'),
//     h('div', { style: "background-color:green" }, [h('h3', null, 'jiadsfsfdfd')])
// ])
// const node3 = h('div', { class: 'container' }, [
//     h('h1', null, 'Birds'),
//     h('div', { style: "background-color:red", onClick: () => alert(true), derby: { detail: { a: "xertie" } }, derby: (e) => console.warn(e.detail.a) }, [h('h3', null, 'grrrrrrrrrrrrr')])
// ])
// const node4 = h('div', { class: 'container' }, "eee")

const node3 = h('div', { style: "background-color:red", derby: { detail: { a: "xertie" } }, x: { detail: { b: 1234567890 } }, _derby: (e) => console.log(e.detail.a), _x: (e) => console.log(e.detail.b), onClick: () => alert(true), }, "t");
function watchEffect(fn) {
    activeEffect = fn;
    fn();
    activeEffect = null;
}

class Dep {
    constructor() {
        this.name = name;
        this.sub = new Set();
    }
    notify() {
        if (activeEffect) this.sub.add(activeEffect);
    }
    subscribe() {
        this.sub.forEach(x => x());
    }
    set value(newName) {
        if (this.name == newName) return;
        this.name = newName;
        this.subscribe();
    }
    get value() {
        // this.notify();
        return this.name;

    }
}
// Mount the node to the DOM
// mount(node1, document.getElementById('app'))
// mount(node2, document.getElementById('app'))
console.time('start-----')
mount(node3, document.getElementById('app'))
console.timeEnd('start-----')

const c = new Dep(1);

watchEffect(() => {
    console.log(`Count: ${c.value}`)
})
watchEffect(() => {
    console.log(`Count: ${c.value * c.value}`)
})
c.value++;
c.value++;
c.value++;
// c.value++;
// c.value++;
// c.value++;
setTimeout(() => {
    // patch(node1, node2)
    // patch(node4,node3)
}, 1000)
// mount(node1, document.getElementById('app'))